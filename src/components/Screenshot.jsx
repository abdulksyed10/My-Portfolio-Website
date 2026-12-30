export function Screenshot({ image, sizes }) {
  const srcSet = type => [720, 1440].map(width => `/images/${image.name}-${width}.${type} ${width}w`).join(', ');
  return (
    <figure>
      <picture>
        <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
        <img src={`/images/${image.name}-1440.webp`} srcSet={srcSet('webp')} sizes={sizes} width="1440" height="900" alt={image.alt} loading="lazy" />
      </picture>
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}
