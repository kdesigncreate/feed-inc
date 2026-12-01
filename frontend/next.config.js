/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: false,
  images: {
    loader: 'custom',
    loaderFile: './image-loader.js',
    deviceSizes: [640, 1080, 1920],
    imageSizes: [],
  },
}
