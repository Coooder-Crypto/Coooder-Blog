'use client';

interface EditorialPlateProps {
  src: string;
  alt: string;
  caption?: string;
  indexTag?: string;
  priority?: boolean;
  compact?: boolean;
  className?: string;
}

export default function EditorialPlate({
  src,
  alt,
  caption,
  indexTag,
  priority = false,
  compact = false,
  className = '',
}: EditorialPlateProps) {
  return (
    <figure className={`editorial-plate-figure ${compact ? 'is-compact' : ''} ${className}`.trim()}>
      <div className="editorial-plate-stage">
        {indexTag && (
          <span className="editorial-plate-idx" aria-hidden="true">
            {indexTag}
          </span>
        )}
        <img
          src={src}
          alt={alt}
          className="editorial-plate-img"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      {caption && <figcaption className="editorial-plate-caption">{caption}</figcaption>}
    </figure>
  );
}
