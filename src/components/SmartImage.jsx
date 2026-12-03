import { useEffect, useRef, useState } from "react";

// <picture> with AVIF/WebP sources, a blurred inline placeholder, and a soft fade-in once decoded
export default function SmartImage({ image, alt = "", sizes = "100vw", priority = false, className = "", imgClassName = "" }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const { picture, placeholder } = image;

  useEffect(() => {
    // cached images can finish before React attaches onLoad
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div
      className={`overflow-hidden bg-surface bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(${placeholder})` }}
    >
      <picture>
        {Object.entries(picture.sources).map(([format, srcSet]) => (
          <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
        ))}
        <img
          ref={ref}
          src={picture.img.src}
          width={picture.img.w}
          height={picture.img.h}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-[opacity,filter] duration-700 ease-out ${
            loaded ? "opacity-100 blur-0" : "opacity-0 blur-lg"
          } ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
