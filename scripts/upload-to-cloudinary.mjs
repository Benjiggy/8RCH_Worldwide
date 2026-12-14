import { createHash } from 'node:crypto';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

async function loadEnvFile(filePath) {
  try {
    await access(filePath);
  } catch {
    return {};
  }

  const content = await readFile(filePath, 'utf8');
  const parsed = {};

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    parsed[key] = value;
  }

  return parsed;
}

async function loadEnv() {
  const baseEnv = await loadEnvFile(path.join(ROOT_DIR, '.env'));
  const localEnv = await loadEnvFile(path.join(ROOT_DIR, '.env.local'));
  return { ...baseEnv, ...localEnv, ...process.env };
}

async function readMediaAssets() {
  const mediaSource = await readFile(path.join(ROOT_DIR, 'src', 'config', 'media.ts'), 'utf8');
  const assetPattern =
    /(\w+)\s*:\s*\{\s*localPath:\s*['"]([^'"]+)['"]\s*,\s*publicId:\s*['"]([^'"]+)['"]/g;
  const assets = [];

  for (const match of mediaSource.matchAll(assetPattern)) {
    assets.push({
      key: match[1],
      localPath: match[2],
      publicId: match[3],
    });
  }

  if (assets.length === 0) {
    throw new Error('No media assets found in src/config/media.ts');
  }

  return assets;
}

function signParams(params, apiSecret) {
  const toSign = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== '')
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');

  return createHash('sha1').update(`${toSign}${apiSecret}`).digest('hex');
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.svg') return 'image/svg+xml';
  return 'application/octet-stream';
}

async function uploadAsset(asset, config) {
  const diskPath = path.join(ROOT_DIR, 'public', asset.localPath.replace(/^\/+/, ''));
  const fileBuffer = await readFile(diskPath);
  const blob = new Blob([fileBuffer], { type: getMimeType(diskPath) });

  const form = new FormData();
  form.append('file', blob, path.basename(diskPath));
  form.append('public_id', asset.publicId);
  if (config.folder) {
    form.append('folder', config.folder);
  }

  if (config.uploadPreset) {
    form.append('upload_preset', config.uploadPreset);
  } else {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const paramsToSign = {
      folder: config.folder || undefined,
      overwrite: 'true',
      public_id: asset.publicId,
      timestamp,
    };
    const signature = signParams(paramsToSign, config.apiSecret);
    form.append('api_key', config.apiKey);
    form.append('timestamp', timestamp);
    form.append('overwrite', 'true');
    form.append('signature', signature);
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`;
  const response = await fetch(endpoint, { method: 'POST', body: form });
  const data = await response.json();

  if (!response.ok) {
    const message = data?.error?.message || `HTTP ${response.status}`;
    throw new Error(`Failed uploading ${asset.localPath}: ${message}`);
  }

  return data;
}

async function main() {
  const env = await loadEnv();
  const cloudName = (env.VITE_CLOUDINARY_CLOUD_NAME || env.CLOUDINARY_CLOUD_NAME || '').trim();
  const folder = (env.VITE_CLOUDINARY_FOLDER || env.CLOUDINARY_FOLDER || '8arch')
    .trim()
    .replace(/^\/+|\/+$/g, '');
  const uploadPreset = (env.CLOUDINARY_UPLOAD_PRESET || '').trim();
  const apiKey = (env.CLOUDINARY_API_KEY || '').trim();
  const apiSecret = (env.CLOUDINARY_API_SECRET || '').trim();

  if (!cloudName || cloudName === 'your_cloud_name') {
    console.error(
      'Missing VITE_CLOUDINARY_CLOUD_NAME. Copy .env.example to .env and set your Cloudinary cloud name.',
    );
    process.exit(1);
  }

  if (!uploadPreset && (!apiKey || !apiSecret)) {
    console.error(
      'Missing upload credentials. Set CLOUDINARY_UPLOAD_PRESET (unsigned) or both CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET (signed) in .env.',
    );
    process.exit(1);
  }

  const assets = await readMediaAssets();
  console.log(`Uploading ${assets.length} images to Cloudinary (${cloudName}/${folder})...\n`);

  let failures = 0;
  for (const asset of assets) {
    try {
      const result = await uploadAsset(asset, {
        cloudName,
        folder,
        uploadPreset,
        apiKey,
        apiSecret,
      });
      console.log(`✓ ${asset.key.padEnd(14)} -> ${result.secure_url}`);
    } catch (err) {
      failures += 1;
      console.error(`✗ ${asset.key.padEnd(14)} -> ${err.message}`);
    }
  }

  if (failures > 0) {
    console.error(`\nFinished with ${failures} error(s).`);
    process.exit(1);
  }

  console.log('\nAll website images uploaded to Cloudinary.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
