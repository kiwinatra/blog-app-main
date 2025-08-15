/** @type {import('next').NextConfig} */

// Сначала объявляем класс VeliteWebpackPlugin
class VeliteWebpackPlugin {
  static started = false
  apply(/** @type {import('webpack').Compiler} */ compiler) {
    compiler.hooks.beforeCompile.tapPromise('VeliteWebpackPlugin', async () => {
      if (VeliteWebpackPlugin.started) return
      VeliteWebpackPlugin.started = true
      const dev = compiler.options.mode === 'development'
      const { build } = await import('velite')
      await build({ watch: dev, clean: !dev })
    })
  }
}

const nextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/kiwinatra-blog" : "",
  assetPrefix: process.env.NODE_ENV === "production" ? "/kiwinatra-blog/" : "",
  images: {
    unoptimized: true
  },
  webpack: (config) => {
    if (process.env.NODE_ENV !== "production") {
      config.plugins.push(new VeliteWebpackPlugin())
    }
    return config
  }
}

module.exports = nextConfig