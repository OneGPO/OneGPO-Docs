/**
 * OneGPO 平台助手悬浮挂件（「发布集成 → 网页嵌入」渠道 7c6fdfe9-5d6e-485e-9f56-1ede7fd901e9）。
 *
 * 文档站各页面（index.html / en/index.html / faq.html / en/faq.html）通过 <script src="chat-widget.js"> 引入：
 *   - 只在内网 HTTP 站点加载：GitHub Pages 走 HTTPS，引 http:// 脚本会被浏览器按混合内容拦截；
 *   - 挂件默认是 400×600 的浮窗，这里加载后改成右侧全高停靠，左边缘可拖动调整宽度（记在 localStorage）。
 */
(function () {
  if (location.protocol === 'https:') return

  var TITLE = 'OneGPO 平台助手'
  var WIDGET_SRC = 'http://onegpo-sub.lenovo.com:32001/weknora-widget.js'
  var CHANNEL = '7c6fdfe9-5d6e-485e-9f56-1ede7fd901e9'
  var TOKEN = 'em_6jNOdSCgSisPLMdmxZob22Eyqvhq2V56mI0D-n6phEw'
  var DEFAULT_WIDTH = 480
  var MIN_WIDTH = 360
  var MAX_RATIO = 0.85
  var STORE_KEY = 'onegpo.docs.chatDockWidth'
  var currentWidth = DEFAULT_WIDTH
  var watcher = null

  function viewportWidth() {
    return document.documentElement.clientWidth || window.innerWidth || 1024
  }

  function clampWidth(width) {
    var viewport = viewportWidth()
    var max = Math.min(Math.round(viewport * MAX_RATIO), viewport - 16)
    if (max < MIN_WIDTH) max = Math.max(240, viewport - 16)
    return Math.max(Math.min(MIN_WIDTH, max), Math.min(Math.round(width), max))
  }

  function loadWidth() {
    try {
      var saved = Number(window.localStorage.getItem(STORE_KEY))
      if (saved > 0) return clampWidth(saved)
    } catch (e) { /* localStorage 不可用时就按默认宽度 */ }
    return clampWidth(DEFAULT_WIDTH)
  }

  function saveWidth() {
    try { window.localStorage.setItem(STORE_KEY, String(currentWidth)) } catch (e) { /* ignore */ }
  }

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

    currentWidth = loadWidth()
    panel.style.top = '0'
    panel.style.right = '0'
    panel.style.bottom = '0'
    panel.style.left = 'auto'
    panel.style.maxWidth = '100vw'
    panel.style.height = '100vh'
    panel.style.maxHeight = '100vh'
    panel.style.borderRadius = '0'
    panel.style.boxShadow = '-8px 0 24px rgba(0,0,0,.18)'
    panel.style.width = currentWidth + 'px'

    if (watcher) { watcher.disconnect(); watcher = null }

    // 打开时悬浮按钮左移到面板左侧，关闭时回到右下角
    var launcher = panel.previousElementSibling
    function syncLauncher() {
      if (!launcher || launcher.tagName !== 'BUTTON') return
      launcher.style.right = launcher.textContent === '💬'
        ? '24px'
        : (currentWidth + 16) + 'px'
    }
    if (launcher && launcher.tagName === 'BUTTON') {
      launcher.style.transition = 'right .2s ease'
      syncLauncher()
      new MutationObserver(syncLauncher).observe(launcher, { childList: true, characterData: true, subtree: true })
    }

    // 左边缘拖动条：调整停靠宽度
    var handle = document.createElement('div')
    handle.title = '拖动调整聊天面板宽度'
    handle.setAttribute('aria-label', '拖动调整聊天面板宽度')
    handle.style.cssText =
      'position:absolute;left:0;top:0;bottom:0;width:8px;z-index:5;cursor:col-resize;' +
      'background:rgba(0,0,0,.06);transition:background .15s;touch-action:none'
    handle.addEventListener('mouseenter', function () { handle.style.background = 'rgba(149,17,20,.3)' })
    handle.addEventListener('mouseleave', function () { handle.style.background = 'rgba(0,0,0,.06)' })
    handle.addEventListener('pointerdown', function (event) {
      event.preventDefault()
      handle.style.background = 'rgba(149,17,20,.45)'
      document.body.style.userSelect = 'none'
      try { handle.setPointerCapture(event.pointerId) } catch (e) { /* ignore */ }
      var startX = event.clientX
      var startWidth = currentWidth
      function onMove(ev) {
        currentWidth = clampWidth(startWidth + (startX - ev.clientX))
        panel.style.width = currentWidth + 'px'
        syncLauncher()
      }
      function onEnd() {
        handle.style.background = 'rgba(0,0,0,.06)'
        document.body.style.userSelect = ''
        handle.removeEventListener('pointermove', onMove)
        handle.removeEventListener('pointerup', onEnd)
        handle.removeEventListener('pointercancel', onEnd)
        saveWidth()
      }
      handle.addEventListener('pointermove', onMove)
      handle.addEventListener('pointerup', onEnd)
      handle.addEventListener('pointercancel', onEnd)
    })
    panel.appendChild(handle)

    // 窗口缩放时把宽度重新夹到合法区间
    window.addEventListener('resize', function () {
      currentWidth = clampWidth(currentWidth)
      panel.style.width = currentWidth + 'px'
      syncLauncher()
    })
  }

  var s = document.createElement('script')
  s.src = WIDGET_SRC
  s.dataset.channel = CHANNEL
  s.dataset.token = TOKEN
  s.dataset.position = 'bottom-right'
  s.dataset.primaryColor = '#951114'
  s.dataset.title = TITLE
  s.dataset.width = String(DEFAULT_WIDTH)
  s.addEventListener('load', function () {
    dock()
    watcher = new MutationObserver(dock)
    watcher.observe(document.body, { childList: true })
  })
  document.body.appendChild(s)
})()
