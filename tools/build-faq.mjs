// 把常见问题 Markdown 生成为单文件、可直接发布的 HTML（样式与脚本全部内联，无需起服务）。
// 用法：node tools/build-faq.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// 页面右下角的 OneGPO 平台助手悬浮挂件（「发布集成 → 网页嵌入」渠道 7c6fdfe9-5d6e-485e-9f56-1ede7fd901e9）。
// 只在内网 HTTP 站点加载：GitHub Pages 走 HTTPS，引 http:// 脚本会被浏览器按混合内容拦截。
// 挂件默认是 400×600 的浮窗，这里加载后把它改成右侧全高停靠（480px 宽），打开时按钮左移让位。
const WIDGET_EMBED = `  <!-- OneGPO 平台助手悬浮挂件（「发布集成 → 网页嵌入」渠道 7c6fdfe9-5d6e-485e-9f56-1ede7fd901e9） -->
  <script>
    ;(function () {
      if (location.protocol === 'https:') return
      var TITLE = 'OneGPO 平台助手'
      var DOCK_WIDTH = 480
      var watcher = null
      function dock() {
        var frames = document.querySelectorAll('iframe')
        var frame = null
        for (var i = 0; i < frames.length; i++) {
          if (frames[i].getAttribute('title') === TITLE) { frame = frames[i]; break }
        }
        if (!frame || !frame.parentNode || frame.parentNode === document.body) return
        var panel = frame.parentNode
        if (panel.dataset.onegpoDocked === '1') return
        panel.dataset.onegpoDocked = '1'
        panel.style.top = '0'
        panel.style.right = '0'
        panel.style.bottom = '0'
        panel.style.left = 'auto'
        panel.style.width = 'min(' + DOCK_WIDTH + 'px, 100vw)'
        panel.style.maxWidth = '100vw'
        panel.style.height = '100vh'
        panel.style.maxHeight = '100vh'
        panel.style.borderRadius = '0'
        panel.style.boxShadow = '-8px 0 24px rgba(0,0,0,.18)'
        if (watcher) { watcher.disconnect(); watcher = null }
        var launcher = panel.previousElementSibling
        if (launcher && launcher.tagName === 'BUTTON') {
          launcher.style.transition = 'right .2s ease'
          new MutationObserver(function () {
            launcher.style.right = launcher.textContent === '💬'
              ? '24px'
              : 'calc(min(' + DOCK_WIDTH + 'px, 100vw) + 16px)'
          }).observe(launcher, { childList: true, characterData: true, subtree: true })
        }
      }
      var s = document.createElement('script')
      s.src = 'http://onegpo-sub.lenovo.com:32001/weknora-widget.js'
      s.dataset.channel = '7c6fdfe9-5d6e-485e-9f56-1ede7fd901e9'
      s.dataset.token = 'em_6jNOdSCgSisPLMdmxZob22Eyqvhq2V56mI0D-n6phEw'
      s.dataset.position = 'bottom-right'
      s.dataset.primaryColor = '#951114'
      s.dataset.title = TITLE
      s.dataset.width = String(DOCK_WIDTH)
      s.addEventListener('load', function () {
        dock()
        watcher = new MutationObserver(dock)
        watcher.observe(document.body, { childList: true })
      })
      document.body.appendChild(s)
    })()
  </script>`

const escapeHtml = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const renderInline = (text) => {
  let out = escapeHtml(text.trim())
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
  return out
}

const parseMarkdown = (markdown) => {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n')
  let title = '常见问题'
  let subtitle = ''
  let index = 0

  const firstHeading = lines.findIndex((line) => /^#\s+/.test(line))
  if (firstHeading !== -1) {
    title = lines[firstHeading].replace(/^#\s+/, '').trim()
    lines.splice(firstHeading, 1)
  }
  const quote = lines.find((line) => /^>\s+/.test(line))
  if (quote) {
    subtitle = quote.replace(/^>\s+/, '').trim()
    lines.splice(lines.indexOf(quote), 1)
  }

  const sections = []
  let section = { heading: '', blocks: [] }
  sections.push(section)

  const pushBlock = (html) => section.blocks.push(html)

  const parseTable = () => {
    const readCells = (line) =>
      line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => renderInline(cell))

    const header = readCells(lines[index])
    index += 2
    const rows = []
    while (index < lines.length && /^\s*\|/.test(lines[index])) {
      rows.push(readCells(lines[index]))
      index += 1
    }
    const thead = `<thead><tr>${header.map((cell) => `<th>${cell}</th>`).join('')}</tr></thead>`
    const tbody = `<tbody>${rows
      .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
      .join('')}</tbody>`
    pushBlock(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`)
  }

  const parseList = (ordered) => {
    const pattern = ordered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/
    const items = []
    while (index < lines.length && pattern.test(lines[index])) {
      items.push(`<li class="faq-item">${renderInline(lines[index].replace(pattern, ''))}</li>`)
      index += 1
    }
    const tag = ordered ? 'ol' : 'ul'
    pushBlock(`<${tag} class="faq-list">${items.join('')}</${tag}>`)
  }

  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim() || /^---+$/.test(line.trim())) {
      index += 1
      continue
    }
    if (/^##\s+/.test(line)) {
      section = { heading: renderInline(line.replace(/^##\s+/, '')), blocks: [] }
      sections.push(section)
      index += 1
      continue
    }
    if (/^###\s+/.test(line)) {
      pushBlock(`<h3>${renderInline(line.replace(/^###\s+/, ''))}</h3>`)
      index += 1
      continue
    }
    if (/^\s*\|/.test(line) && /^\s*\|?[\s:|-]+\|/.test(lines[index + 1] ?? '')) {
      parseTable()
      continue
    }
    if (/^\s*[-*]\s+/.test(line)) {
      parseList(false)
      continue
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      parseList(true)
      continue
    }
    if (/^>\s+/.test(line)) {
      pushBlock(`<p class="note">${renderInline(line.replace(/^>\s+/, ''))}</p>`)
      index += 1
      continue
    }
    const text = [line.trim()]
    index += 1
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^#{1,3}\s+/.test(lines[index]) &&
      !/^\s*[-*]\s+/.test(lines[index]) &&
      !/^\s*\d+\.\s+/.test(lines[index]) &&
      !/^\s*\|/.test(lines[index]) &&
      !/^>\s+/.test(lines[index]) &&
      !/^---+$/.test(lines[index].trim())
    ) {
      text.push(lines[index].trim())
      index += 1
    }
    pushBlock(`<p>${renderInline(text.join(' '))}</p>`)
  }

  return { title, subtitle, sections: sections.filter((item) => item.heading || item.blocks.length) }
}

const renderHtml = ({ title, subtitle, sections }, cfg) => {
  const content = sections
    .map((section) => {
      const heading = section.heading ? `<h2>${section.heading}</h2>` : ''
      return `<section class="faq-section">${heading}${section.blocks.join('\n')}</section>`
    })
    .join('\n')

  return `<!DOCTYPE html>
<html lang="${cfg.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} · ${escapeHtml(cfg.siteName)}</title>
  <meta name="description" content="${escapeHtml(subtitle)}" />
  <style>
    :root {
      color-scheme: light dark;
      --bg: #f5f6f8;
      --card: #ffffff;
      --text: #1f2328;
      --muted: #667085;
      --border: #e4e7ec;
      --accent: #e1251b;
      --accent-soft: #fff1f0;
      --code-bg: #eff1f3;
      --shadow: 0 8px 28px rgba(16, 24, 40, .06);
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #14161a;
        --card: #1d2026;
        --text: #e6e8eb;
        --muted: #98a2b3;
        --border: #30343c;
        --accent: #ff5a4f;
        --accent-soft: #2c1a19;
        --code-bg: #2a2e35;
        --shadow: none;
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
      line-height: 1.7;
    }
    .hero {
      padding: 44px 20px 34px;
      background: linear-gradient(135deg, var(--card), var(--accent-soft));
      border-bottom: 1px solid var(--border);
    }
    .hero-inner { max-width: 880px; margin: 0 auto; }
    .eyebrow { margin: 0 0 8px; color: var(--accent); font-size: 13px; font-weight: 700; letter-spacing: .08em; }
    h1 { margin: 0 0 8px; font-size: clamp(28px, 4vw, 38px); line-height: 1.25; }
    .subtitle { margin: 0 0 22px; color: var(--muted); }
    .search-box { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    #search {
      flex: 1 1 260px;
      max-width: 460px;
      padding: 11px 14px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--card);
      color: var(--text);
      font: inherit;
      outline: none;
    }
    #search:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
    #count { color: var(--muted); font-size: 13px; }
    .wrap { max-width: 880px; margin: 26px auto 48px; padding: 0 20px; }
    .faq-section {
      margin: 0 0 18px;
      padding: 22px 24px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      box-shadow: var(--shadow);
    }
    h2 { margin: 0 0 14px; font-size: 20px; }
    h3 { margin: 18px 0 10px; font-size: 16px; }
    .faq-list { margin: 0; padding-left: 1.35em; }
    .faq-list li { margin: 8px 0; padding-left: 2px; }
    .faq-list li::marker { color: var(--accent); }
    .note { margin: 10px 0; color: var(--muted); }
    code {
      padding: 1px 5px;
      border-radius: 5px;
      background: var(--code-bg);
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: .92em;
    }
    .table-wrap { overflow-x: auto; margin-top: 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { padding: 10px 12px; border: 1px solid var(--border); text-align: left; vertical-align: top; }
    th { background: var(--accent-soft); font-weight: 600; }
    .empty { padding: 24px; text-align: center; color: var(--muted); }
    footer { padding: 0 20px 36px; text-align: center; color: var(--muted); font-size: 12px; }
    [hidden] { display: none !important; }
    @media print {
      .hero { padding: 0 0 16px; background: none; }
      #search, #count { display: none; }
      .faq-section { break-inside: avoid; box-shadow: none; }
      body { background: #fff; color: #000; }
    }
  </style>
</head>
<body>
  <header class="hero">
    <div class="hero-inner">
      <p class="eyebrow">${escapeHtml(cfg.siteName)}</p>
      <h1>${escapeHtml(title)}</h1>
      ${subtitle ? `<p class="subtitle">${escapeHtml(subtitle)}</p>` : ''}
      <div class="search-box">
        <input id="search" type="search" placeholder="${escapeHtml(cfg.searchPlaceholder)}" aria-label="${escapeHtml(cfg.searchPlaceholder)}" />
        <span id="count"></span>
      </div>
    </div>
  </header>
  <main class="wrap">
    ${content}
    <p class="empty" id="empty" hidden>${escapeHtml(cfg.emptyText)}</p>
  </main>
  <footer>${escapeHtml(cfg.footer)}</footer>
  <script>
    (function () {
      var input = document.getElementById('search')
      var count = document.getElementById('count')
      var empty = document.getElementById('empty')
      var sections = Array.prototype.slice.call(document.querySelectorAll('.faq-section'))

      function filter() {
        var query = input.value.trim().toLowerCase()
        var visible = 0
        sections.forEach(function (section) {
          var heading = section.querySelector('h2')
          var headingMatch = heading && heading.textContent.toLowerCase().indexOf(query) !== -1
          var items = Array.prototype.slice.call(section.querySelectorAll('.faq-item, tbody tr'))
          var visibleItems = 0
          if (!items.length) {
            if (query && !headingMatch) {
              section.hidden = true
              return
            }
            section.hidden = false
            visible += 1
            return
          }
          items.forEach(function (item) {
            var match = !query || headingMatch || item.textContent.toLowerCase().indexOf(query) !== -1
            item.hidden = !match
            if (match) visibleItems += 1
          })
          var tables = Array.prototype.slice.call(section.querySelectorAll('table'))
          tables.forEach(function (table) {
            table.parentElement.hidden = table.querySelectorAll('tbody tr:not([hidden])').length === 0
          })
          section.hidden = visibleItems === 0
          if (visibleItems > 0) visible += visibleItems
        })
        empty.hidden = visible !== 0
        count.textContent = query ? visible + ' ${cfg.resultSuffix}' : ''
      }

      input.addEventListener('input', filter)
    })()
  </script>
${WIDGET_EMBED}
</body>
</html>
`
}

const targets = [
  {
    source: '18-常见问题.md',
    output: 'faq.html',
    lang: 'zh-CN',
    siteName: 'OneGPO 使用手册',
    searchPlaceholder: '搜索问题或关键词…',
    emptyText: '没有找到相关内容',
    footer: 'OneGPO 常见问题',
    resultSuffix: '条结果',
  },
  {
    source: 'en/18-troubleshooting.md',
    output: 'en/faq.html',
    lang: 'en',
    siteName: 'OneGPO User Manual',
    searchPlaceholder: 'Search questions or keywords…',
    emptyText: 'No matching questions',
    footer: 'OneGPO Troubleshooting',
    resultSuffix: ' results',
  },
]

for (const cfg of targets) {
  const markdown = readFileSync(join(ROOT, cfg.source), 'utf8')
  const html = renderHtml(parseMarkdown(markdown), cfg)
  const output = join(ROOT, cfg.output)
  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, html, 'utf8')
  console.log(`已生成 ${cfg.output}`)
}
