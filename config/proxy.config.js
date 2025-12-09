module.exports = {
  proxyList: {
    '/postal': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      headers: {
        referer: "http://localhost:8080"
      }
    },
  }
}
