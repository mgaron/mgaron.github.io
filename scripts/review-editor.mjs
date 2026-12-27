import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import { published, publish } from './publish-review.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const host = '127.0.0.1'
const port = 5188
const origin = 'http://' + host + ':' + port
const bundle = await build({
  root,
  configFile: false,
  mode: 'review-editor',
  plugins: [vue()],
  build: { write: false, copyPublicDir: false },
})
const files = new Map(
  bundle.output.map((item) => ['/' + item.fileName, item.type === 'chunk' ? item.code : item.source]),
)
const catalog = JSON.parse(readFileSync(new URL('../src/catalog.json', import.meta.url)))
for (const { image } of catalog) files.set(image, readFileSync(root + 'public' + image))
files.set('/', files.get('/index.html'))
files.set('/favicon.svg', readFileSync(root + 'public/favicon.svg'))
const types = {
  html: 'text/html',
  js: 'text/javascript',
  css: 'text/css',
  jpg: 'image/jpeg',
  svg: 'image/svg+xml',
}
let busy = false
// Only the compiled editor and preview images share this loopback origin.
// Neither game scripts nor the development server have a publish endpoint.
createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  )
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
  const send = (status, data, type = 'application/json') => {
    res.writeHead(status, { 'Content-Type': type })
    res.end(type === 'application/json' ? JSON.stringify(data) : data)
  }
  if (req.headers.host !== host + ':' + port) return send(403, {})
  if (req.method === 'GET' && files.has(req.url))
    return send(200, files.get(req.url), types[req.url.split('.').pop()] || 'text/html')
  if (req.url !== '/api/review') return send(404, {})
  if (req.method === 'GET') return send(200, published(root))
  if (
    req.method !== 'POST' ||
    req.headers.origin !== origin ||
    req.headers['content-type'] !== 'application/json' ||
    req.headers['x-collection-editor'] !== '1'
  )
    return send(403, {})
  if (busy) return send(409, { error: 'Another publication is in progress.' })
  busy = true
  try {
    let body = ''
    req.setEncoding('utf8')
    for await (const chunk of req) {
      body += chunk
      if (body.length > 256000) return send(413, { error: 'Review too long.' })
    }
    send(200, publish(root, JSON.parse(body)))
  } catch (error) {
    send(400, {
      error:
        error instanceof SyntaxError || error.code
          ? 'Cannot publish. Check the review and local repository.'
          : error.message,
    })
  } finally {
    busy = false
  }
}).listen(port, host, () => console.log('Review editor ready at ' + origin))
