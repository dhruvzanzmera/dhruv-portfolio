// Build-time responsive images: every PNG in src/assets becomes AVIF + WebP srcsets
// plus a tiny inlined blur placeholder, so cards paint instantly and load only the size they need.
const pictures = import.meta.glob("../assets/*.png", {
  eager: true,
  import: "default",
  query: "?w=480;800;1200;1600&format=avif;webp&quality=72&as=picture",
});

const placeholders = import.meta.glob("../assets/*.png", {
  eager: true,
  import: "default",
  query: "?w=24&format=webp&quality=40&inline",
});

export function image(fileName) {
  const key = `../assets/${fileName}`;
  const picture = pictures[key];
  if (!picture) throw new Error(`Missing image: ${fileName}`);
  return { picture, placeholder: placeholders[key] };
}

// fetch the variant the browser would pick for `sizes`, so opening a detail view is instant.
// A detached <picture> makes the browser run the exact same source/format selection as the real one.
const warmed = new Set();
export function preloadImage(image, sizes) {
  const key = image.picture.img.src + sizes;
  if (warmed.has(key)) return;
  warmed.add(key);
  const picture = document.createElement("picture");
  for (const [format, srcset] of Object.entries(image.picture.sources)) {
    const source = document.createElement("source");
    source.type = `image/${format}`;
    source.sizes = sizes;
    source.srcset = srcset;
    picture.append(source);
  }
  const img = document.createElement("img");
  picture.append(img);
  img.src = image.picture.img.src;
}
