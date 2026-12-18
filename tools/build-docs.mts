/**
 * 从应用内「使用手册」内容（fe-master/src/views/help/helpContent.ts）生成在线文档页面。
 * 中文页面写到仓库根目录，英文页面写到 en/。
 *
 * 用法（在 fe-master 目录执行，借用它的 tsx 依赖）：
 *   npx tsx ../../OneGPO-Docs/tools/build-docs.mts
 *
 * 可用环境变量覆盖路径：
 *   HELP_CONTENT_TS  fe-master 的 helpContent.ts（默认 ../WeKnora-080/fe-master/src/views/help/helpContent.ts）
 *   HELP_PUBLIC_DIR  fe-master 的 public/help（默认 ../WeKnora-080/fe-master/public/help）
 */
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { DEMO_CATALOG, EXTRAS, HOME_INTRO } from './extras.mts'
import { DEMO_CATALOG_EN, EXTRAS_EN, HOME_INTRO_EN } from './extras-en.mts'

const DOCS_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const REPO_ROOT = resolve(DOCS_ROOT, '..', 'WeKnora-080')

const HELP_CONTENT_TS =
  process.env.HELP_CONTENT_TS ?? join(REPO_ROOT, 'fe-master/src/views/help/helpContent.ts')
const HELP_PUBLIC_DIR =
  process.env.HELP_PUBLIC_DIR ?? join(REPO_ROOT, 'fe-master/public/help')

type HelpMedia = { type: 'image' | 'video'; src: string; caption?: string; alt?: string; poster?: string }
type HelpGroup = { title: string; ordered?: boolean; items?: string[]; media?: HelpMedia[] }
type HelpModule = {
  id: string
  icon: string
  title: string
  summary: string
  route?: string
  settingsSection?: string
  hero?: HelpMedia
  groups: HelpGroup[]
}

type DemoEntry = {
  title: string
  summary: string
  src: string
  steps: string[]
  pageId: string
  page: string
}

type LocaleConfig = {
  /** 页面输出目录（相对仓库根） */
  dir: string
  modules: HelpModule[]
  pages: Record<string, string>
  extras: Record<string, string>
  homeIntro: string
  demos: DemoEntry[]
  /** 从页面引用 media/ 时要加的前缀：中文页在根目录用 ""，英文页在 en/ 下用 "../" */
  mediaPrefix: string
  labels: {
    entry: string
    colon: string
    entrySettings: string
    footer: string
    demoTitle: string
    demoSummary: string
    demoPageLink: string
    demoHeading: string
    homeHeading: string
    homeDemo: string
    homeMaintenance: string
    homeDemoDesc: string
    homeMaintenanceDesc: string
    sidebarHome: string
    sidebarDemo: string
    sidebarMaintenance: string
    selfLink: string
    otherLangLabel: string
    otherLangHref: string
  }
}

const { HELP_MODULES_ZH, HELP_MODULES_EN } = (await import(pathToFileURL(HELP_CONTENT_TS).href)) as {
  HELP_MODULES_ZH: HelpModule[]
  HELP_MODULES_EN: HelpModule[]
}

const PAGES_ZH: Record<string, string> = {
  'getting-started': '01-快速上手.md',
  chat: '02-智能对话.md',
  knowledge: '03-知识库与文档.md',
  'wiki-graph': '04-Wiki与知识图谱.md',
  agent: '05-智能体.md',
  tasks: '06-任务指派.md',
  'external-agents': '07-外部智能体.md',
  libraries: '08-代码库-数据库-Internet库.md',
  organization: '09-共享空间.md',
  'space-org': '10-空间组织架构.md',
  market: '11-订阅市场.md',
  control: '12-控制台.md',
  settings: '13-系统设置.md',
  integrations: '14-集成与发布.md',
  models: '15-模型与搜索.md',
  permissions: '16-角色与权限.md',
  editions: '17-部署形态与Lite桌面端.md',
  faq: '18-常见问题.md',
}

const PAGES_EN: Record<string, string> = {
  'getting-started': '01-getting-started.md',
  chat: '02-chat.md',
  knowledge: '03-knowledge-bases.md',
  'wiki-graph': '04-wiki-and-graph.md',
  agent: '05-agents.md',
  tasks: '06-task-assignment.md',
  'external-agents': '07-external-agents.md',
  libraries: '08-libraries.md',
  organization: '09-shared-spaces.md',
  'space-org': '10-space-org-chart.md',
  market: '11-marketplace.md',
  control: '12-control-console.md',
  settings: '13-settings.md',
  integrations: '14-integrations.md',
  models: '15-models-and-search.md',
  permissions: '16-roles-and-permissions.md',
  editions: '17-deployments-and-lite.md',
  faq: '18-troubleshooting.md',
}

const DICT = {
  zh: {
    demoPage: '演示视频汇总.md',
    maintenancePage: '维护说明.md',
    selfPage: 'README.md',
  },
  en: {
    demoPage: 'demo-videos.md',
    maintenancePage: 'maintenance.md',
    selfPage: 'README.md',
  },
}

const escapeInline = (text: string) => text.replace(/\*/g, '\\*')

const mediaPath = (src: string, prefix: string) => {
  if (/^https?:\/\//.test(src)) return src
  return `${prefix}media/${src.replace(/^\/?help\//, '')}`
}

const renderMedia = (media: HelpMedia, prefix: string): string[] => {
  const lines: string[] = []
  if (media.type === 'image') {
    lines.push(`![${media.alt ?? media.caption ?? ''}](${mediaPath(media.src, prefix)})`)
  } else {
    const poster = media.poster ? ` poster="${mediaPath(media.poster, prefix)}"` : ''
    lines.push(
      `<video controls preload="metadata" playsinline width="100%"${poster} src="${mediaPath(media.src, prefix)}"></video>`,
    )
  }
  if (media.caption) lines.push(`<p align="center"><em>${media.caption}</em></p>`)
  lines.push('')
  return lines
}

const renderPage = (mod: HelpModule, cfg: LocaleConfig): string => {
  const lines: string[] = []
  lines.push(`# ${mod.title}`, '')
  lines.push(`> ${mod.summary}`, '')
  if (mod.route) lines.push(`**${cfg.labels.entry}**${cfg.labels.colon}\`${mod.route}\``, '')
  if (mod.settingsSection) {
    lines.push(`**${cfg.labels.entry}**${cfg.labels.colon}${cfg.labels.entrySettings} →\`${mod.settingsSection}\``, '')
  }
  if (mod.hero) lines.push(...renderMedia(mod.hero, cfg.mediaPrefix))

  for (const group of mod.groups) {
    lines.push(`## ${group.title}`, '')
    const items = group.items ?? []
    items.forEach((item, index) => {
      lines.push(group.ordered ? `${index + 1}. ${escapeInline(item)}` : `- ${escapeInline(item)}`)
    })
    if (items.length) lines.push('')
    for (const media of group.media ?? []) lines.push(...renderMedia(media, cfg.mediaPrefix))
  }

  const extra = cfg.extras[mod.id]
  if (extra) {
    lines.push('---', '', extra.trim(), '')
  }

  lines.push('---', '', cfg.labels.footer, '')
  return lines.join('\n')
}

const renderDemoCatalog = (cfg: LocaleConfig): string => {
  const lines: string[] = [`# ${cfg.labels.demoHeading}`, '', cfg.labels.demoSummary, '']
  for (const demo of cfg.demos) {
    lines.push(`## ${demo.title}`, '')
    if (demo.summary) lines.push(demo.summary, '')
    lines.push(
      `<video controls preload="metadata" playsinline width="100%" src="${mediaPath(demo.src, cfg.mediaPrefix)}"></video>`,
      '',
    )
    for (const step of demo.steps) lines.push(`- ${escapeInline(step)}`)
    lines.push(`- ${cfg.labels.demoPageLink}：[${demo.page}](${cfg.pages[demo.pageId]})`, '')
  }
  return lines.join('\n')
}

const renderHome = (cfg: LocaleConfig): string => {
  const lines: string[] = [cfg.homeIntro.trim(), '', `## ${cfg.labels.homeHeading}`, '']
  for (const mod of cfg.modules) {
    lines.push(`- [${mod.title}](${cfg.pages[mod.id]}) — ${mod.summary}`)
  }
  lines.push(`- [${cfg.labels.homeDemo}](${demoFile(cfg)}) — ${cfg.labels.homeDemoDesc}`)
  lines.push(`- [${cfg.labels.homeMaintenance}](${maintenanceFile(cfg)}) — ${cfg.labels.homeMaintenanceDesc}`)
  lines.push('')
  return lines.join('\n')
}

const demoFile = (cfg: LocaleConfig) =>
  cfg.dir === 'en' ? DICT.en.demoPage : DICT.zh.demoPage
const maintenanceFile = (cfg: LocaleConfig) =>
  cfg.dir === 'en' ? DICT.en.maintenancePage : DICT.zh.maintenancePage

const renderSidebar = (cfg: LocaleConfig): string => {
  const lines: string[] = [`- [${cfg.labels.sidebarHome}](${cfg.labels.selfLink})`]
  for (const mod of cfg.modules) {
    lines.push(`- [${mod.title}](${cfg.pages[mod.id]})`)
  }
  lines.push(`- [${cfg.labels.sidebarDemo}](${demoFile(cfg)})`)
  lines.push(`- [${cfg.labels.sidebarMaintenance}](${maintenanceFile(cfg)})`)
  return lines.join('\n') + '\n'
}

const CFG_ZH: LocaleConfig = {
  dir: '',
  modules: HELP_MODULES_ZH,
  pages: PAGES_ZH,
  extras: EXTRAS,
  homeIntro: HOME_INTRO,
  demos: DEMO_CATALOG,
  mediaPrefix: '',
  labels: {
    entry: '应用内入口',
    colon: '：',
    entrySettings: '系统设置',
    footer: '> 本页正文由应用内「使用手册」同步生成（`fe-master/src/views/help/helpContent.ts`），与产品内帮助中心保持一致。',
    demoTitle: '演示视频汇总',
    demoSummary: '> 本页汇总全部 Demo 视频，按功能模块分组。',
    demoPageLink: '对应章节',
    demoHeading: '演示视频汇总',
    homeHeading: '文档目录',
    homeDemo: '演示视频汇总',
    homeMaintenance: '文档维护说明',
    homeDemoDesc: '全部 Demo 视频与对应操作场景',
    homeMaintenanceDesc: '如何重新生成、如何补充图片与视频',
    sidebarHome: '首页',
    sidebarDemo: '演示视频汇总',
    sidebarMaintenance: '文档维护说明',
    selfLink: 'README.md',
    otherLangLabel: 'English',
    otherLangHref: 'en/',
  },
}

const CFG_EN: LocaleConfig = {
  dir: 'en',
  modules: HELP_MODULES_EN,
  pages: PAGES_EN,
  extras: EXTRAS_EN,
  homeIntro: HOME_INTRO_EN,
  demos: DEMO_CATALOG_EN,
  mediaPrefix: '../',
  labels: {
    entry: 'In the app',
    colon: ': ',
    entrySettings: 'Settings',
    footer: '> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.',
    demoTitle: 'Demo videos',
    demoSummary: '> Every demo video in this manual, grouped by feature.',
    demoPageLink: 'Chapter',
    demoHeading: 'Demo videos',
    homeHeading: 'Contents',
    homeDemo: 'Demo videos',
    homeMaintenance: 'Maintenance guide',
    homeDemoDesc: 'All demo videos and the workflow they show',
    homeMaintenanceDesc: 'Regenerate the site, add images and videos',
    sidebarHome: 'Home',
    sidebarDemo: 'Demo videos',
    sidebarMaintenance: 'Maintenance guide',
    selfLink: 'README.md',
    otherLangLabel: '中文',
    otherLangHref: '../',
  },
}

const writeLocale = (cfg: LocaleConfig) => {
  const missingPages = cfg.modules.filter((mod) => !cfg.pages[mod.id]).map((mod) => mod.id)
  if (missingPages.length) {
    throw new Error(`模块缺少页面映射（${cfg.dir || 'zh'}）：${missingPages.join(', ')}`)
  }
  const outDir = cfg.dir ? join(DOCS_ROOT, cfg.dir) : DOCS_ROOT
  mkdirSync(outDir, { recursive: true })
  for (const mod of cfg.modules) {
    writeFileSync(join(outDir, cfg.pages[mod.id]), renderPage(mod, cfg), 'utf8')
  }
  writeFileSync(join(outDir, 'README.md'), renderHome(cfg), 'utf8')
  writeFileSync(join(outDir, '_sidebar.md'), renderSidebar(cfg), 'utf8')
  writeFileSync(join(outDir, demoFile(cfg)), renderDemoCatalog(cfg), 'utf8')
  // 用原始 <a> 标签：Docsify 会把 markdown 里的相对链接改写成 #/ 路由，跨页面跳转会失效
  writeFileSync(
    join(outDir, '_navbar.md'),
    `* <a href="${cfg.labels.otherLangHref}">${cfg.labels.otherLangLabel}</a>\n`,
    'utf8',
  )
  console.log(`写入 ${cfg.dir || '.'}/：${cfg.modules.length} 个模块页 + README/_sidebar/_navbar/${demoFile(cfg)}`)
}

writeLocale(CFG_ZH)
writeLocale(CFG_EN)

const mediaRoot = join(DOCS_ROOT, 'media')
mkdirSync(mediaRoot, { recursive: true })
if (!existsSync(HELP_PUBLIC_DIR)) {
  throw new Error(`找不到 fe-master/public/help：${HELP_PUBLIC_DIR}`)
}
cpSync(HELP_PUBLIC_DIR, mediaRoot, { recursive: true })
console.log(`媒体同步完成：${HELP_PUBLIC_DIR} → ${mediaRoot}`)

// 检查页面里引用的媒体是否都存在
const missingMedia: string[] = []
for (const cfg of [CFG_ZH, CFG_EN]) {
  const outDir = cfg.dir ? join(DOCS_ROOT, cfg.dir) : DOCS_ROOT
  for (const name of Object.values(cfg.pages)) {
    const content = readFileSync(join(outDir, name), 'utf8')
    for (const match of content.matchAll(/media\/[A-Za-z0-9_\-./\u4e00-\u9fa5]+\.(?:mp4|webm|png|jpg|jpeg|svg|gif)/g)) {
      const rel = match[0].replace(/^\.\.\//, '')
      if (!existsSync(join(DOCS_ROOT, rel))) missingMedia.push(`${cfg.dir || '.'}/${name} → ${match[0]}`)
    }
  }
}
if (missingMedia.length) {
  console.warn('以下媒体文件不存在：\n' + missingMedia.join('\n'))
} else {
  console.log('全部媒体引用有效')
}
