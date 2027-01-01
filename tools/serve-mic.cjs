'use strict'

const http = require('node:http')
const {readFileSync} = require('node:fs')
const path = require('node:path')

function serveMic() {
  // Only load known assets. Request strings never become filesystem paths.
  const assets = new Map()
  for (const name of ['mic.html', 'mic.js', 'lab/pitch.cjs', 'index.html','phrase.html','phrase.js','compare.js','capture-worklet.js','lab/evaluate.cjs','lab/take-contract.cjs']) {
    const data = readFileSync(path.join(__dirname, '../PROTOTYPE', name))
    const type = name.endsWith('.html') ? 'text/html' : 'text/javascript'
    assets.set('/' + name, {data, type})
  }
  assets.set('/', assets.get('/mic.html'))

  const server = http.createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
    res.setHeader('Content-Security-Policy', "frame-ancestors 'none'; connect-src 'none'")
    const asset = assets.get(req.url)
    if (!asset || req.headers.host !== '127.0.0.1:' + req.socket.localPort) {
      return res.writeHead(404).end()
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return res.writeHead(405, {Allow: 'GET, HEAD'}).end()
    }
    res.writeHead(200, {
      'Content-Type': asset.type + '; charset=utf-8',
      'Content-Length': asset.data.length
    })
    res.end(req.method === 'HEAD' ? undefined : asset.data)
  })
  return server.listen(0, '127.0.0.1')
}

module.exports = {serveMic}

if (require.main === module) {
  const server = serveMic()
  server.once('listening', () => {
    console.log('http://127.0.0.1:' + server.address().port + '/mic.html')
    console.log('Ctrl+C to stop')
  })
  process.once('SIGINT', () => server.close())
  process.once('SIGTERM', () => server.close())
}
