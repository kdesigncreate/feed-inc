// 事前生成した WebP（scripts/optimize-images.mjs）を指す
export default function imageLoader({ src, width }) {
  return `/img-opt/${src.replace(/^\/image\//, '').replace(/\.[^.]+$/, (e) => '_' + e.slice(1))}-${width}.webp`;
}
