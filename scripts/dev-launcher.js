import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const APP_LABELS = {
  api: 'API',
  cms: 'CMS',
  site: 'Reader site',
}

export function parseDevServerLine(line) {
  const nextLocalMatch = line.match(
    /^@gaoge-news\/(?<app>site|cms):dev:\s+- Local:\s+(?<url>https?:\/\/\S+)/,
  )

  if (nextLocalMatch?.groups) {
    return {
      app: nextLocalMatch.groups.app,
      url: nextLocalMatch.groups.url,
    }
  }

  const apiLocalMatch = line.match(
    /^\[gaoge-news\] api local:\s+(?<url>https?:\/\/\S+)/,
  )

  if (apiLocalMatch?.groups?.url) {
    return {
      app: 'api',
      url: apiLocalMatch.groups.url,
    }
  }

  return null
}

export function formatAddressSummary(addresses) {
  return ['site', 'api', 'cms']
    .filter((app) => addresses[app])
    .map((app) => `${APP_LABELS[app]}: ${addresses[app]}`)
    .join(' | ')
}

function printAddressSummary(addresses) {
  const summary = formatAddressSummary(addresses)

  if (summary) {
    process.stdout.write(`[gaoge-news/dev] ${summary}\n`)
  }
}

function shouldOpenBrowser() {
  return process.env.CI !== 'true' && process.env.GAOGE_NEWS_OPEN_BROWSER !== 'false'
}

function openBrowser(url) {
  if (!shouldOpenBrowser() || process.platform !== 'darwin') {
    return
  }

  const browser = spawn('open', [url], {
    detached: true,
    stdio: 'ignore',
  })

  browser.unref()
}

function createLineForwarder(stream, writer, onLine) {
  let buffer = ''

  stream.on('data', (chunk) => {
    const text = chunk.toString()
    writer.write(text)

    buffer += text

    const lines = buffer.split(/\r?\n/)
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      onLine(line)
    }
  })

  stream.on('end', () => {
    if (buffer) {
      onLine(buffer)
    }
  })
}

function main() {
  const child = spawn(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['turbo', 'run', 'dev'], {
    env: process.env,
    stdio: ['inherit', 'pipe', 'pipe'],
  })

  const addresses = {}
  let hasOpenedSite = false

  const onLine = (line) => {
    const discovery = parseDevServerLine(line)

    if (!discovery || addresses[discovery.app] === discovery.url) {
      return
    }

    addresses[discovery.app] = discovery.url
    printAddressSummary(addresses)

    if (discovery.app === 'site' && !hasOpenedSite) {
      hasOpenedSite = true
      openBrowser(discovery.url)
    }
  }

  createLineForwarder(child.stdout, process.stdout, onLine)
  createLineForwarder(child.stderr, process.stderr, onLine)

  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => {
      child.kill(signal)
    })
  }

  child.on('exit', (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal)
      return
    }

    process.exit(code ?? 0)
  })
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main()
}
