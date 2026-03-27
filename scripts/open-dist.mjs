/**
 * Opens dist/index.html with the OS default handler (Chrome if set as default).
 * Run after `npm run build` — used by `npm run build:open`.
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const html = path.join(root, 'dist', 'index.html')

if (!fs.existsSync(html)) {
  console.error('Missing dist/index.html — run: npm run build')
  console.error('Expected:', html)
  process.exit(1)
}

const htmlPath = path.resolve(html)

if (process.platform === 'win32') {
  spawn('cmd', ['/c', 'start', '', htmlPath], {
    detached: true,
    stdio: 'ignore',
  }).unref()
} else if (process.platform === 'darwin') {
  spawn('open', [htmlPath], { detached: true, stdio: 'ignore' }).unref()
} else {
  spawn('xdg-open', [htmlPath], { detached: true, stdio: 'ignore' }).unref()
}
