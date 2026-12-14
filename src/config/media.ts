export interface MediaAsset {
  localPath: string;
  publicId: string;
  /** Optional explicit Cloudinary URL override if an asset uses a custom URL or version. */
  cloudinaryUrl?: string;
}

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim() ?? '';
const CLOUDINARY_FOLDER = (import.meta.env.VITE_CLOUDINARY_FOLDER?.trim() ?? '8arch').replace(
  /^\/+|\/+$/g,
  '',
);
const DEFAULT_TRANSFORMS = 'f_auto,q_auto';

export const MEDIA_ASSETS = {
  logo: { localPath: '/8arch-logo-clean.png', publicId: '8arch-logo-clean' },
  hero1: { localPath: '/images/hero-1.png', publicId: 'hero-1' },
  hero2: { localPath: '/images/hero-2.png', publicId: 'hero-2' },
  hero3: { localPath: '/images/hero-3.png', publicId: 'hero-3' },
  service1: { localPath: '/images/service-1.png', publicId: 'service-1' },
  service2: { localPath: '/images/service-2.png', publicId: 'service-2' },
  service3: { localPath: '/images/service-3.png', publicId: 'service-3' },
  service4: { localPath: '/images/service-4.png', publicId: 'service-4' },
  service5: { localPath: '/images/service-5.png', publicId: 'service-5' },
  service6: { localPath: '/images/service-6.png', publicId: 'service-6' },
  work1: { localPath: '/images/work-1.png', publicId: 'work-1' },
  work2: { localPath: '/images/work-2.png', publicId: 'work-2' },
  work3: { localPath: '/images/work-3.png', publicId: 'work-3' },
  work4: { localPath: '/images/work-4.png', publicId: 'work-4' },
  work5: { localPath: '/images/work-5.png', publicId: 'work-5' },
  work6: { localPath: '/images/work-6.png', publicId: 'work-6' },
  team1: { localPath: '/images/team-1.png', publicId: 'team-1' },
  team2: { localPath: '/images/team-2.png', publicId: 'team-2' },
  team3: { localPath: '/images/team-3.png', publicId: 'team-3' },
  team4: { localPath: '/images/team-4.png', publicId: 'team-4' },
  studioFeature: { localPath: '/images/studio-feature.png', publicId: 'studio-feature' },
  blogCover: { localPath: '/images/blog-cover.png', publicId: 'blog-cover' },
} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof MEDIA_ASSETS;

/**
 * Resolves a website image key to a Cloudinary delivery URL when configured,
 * or falls back to the local public asset path when no cloud name is set.
 */
export function getCloudinaryUrl(
  key: MediaKey,
  transforms: string = DEFAULT_TRANSFORMS,
): string {
  const asset: MediaAsset = MEDIA_ASSETS[key];

  if (asset.cloudinaryUrl) {
    return asset.cloudinaryUrl;
  }

  if (!CLOUDINARY_CLOUD_NAME) {
    return asset.localPath;
  }

  const fullPublicId = CLOUDINARY_FOLDER
    ? `${CLOUDINARY_FOLDER}/${asset.publicId}`
    : asset.publicId;
  const transformSegment = transforms ? `${transforms}/` : '';

  return `https://res.cloudinary.com/${encodeURIComponent(CLOUDINARY_CLOUD_NAME)}/image/upload/${transformSegment}${fullPublicId}`;
}

export const MEDIA: Record<MediaKey, string> = (Object.keys(MEDIA_ASSETS) as MediaKey[]).reduce(
  (acc, key) => {
    acc[key] = getCloudinaryUrl(key);
    return acc;
  },
  {} as Record<MediaKey, string>,
);
