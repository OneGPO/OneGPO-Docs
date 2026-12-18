/**
 * 从应用内「使用手册」内容（fe-master/src/views/help/helpContent.ts）生成在线文档页面。
 *
 * 用法（在 fe-master 目录执行，借用它的 tsx 依赖）：
 *   npx tsx ../OneGPO-Docs/tools/build-docs.mts
 *
 * 可用环境变量覆盖路径：
 *   HELP_CONTENT_TS  fe-master 的 helpContent.ts（默认 ../WeKnora-080/fe-master/src/views/help/helpContent.ts）
 *   HELP_PUBLIC_DIR  fe-master 的 public/help（默认 ../WeKnora-080/fe-master/public/help）
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { EXTRAS, HOME_INTRO, DEMO_CATALOG } from './extras.mts'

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

const { HELP_MODULES_ZH } = (await import(pathToFileURL(HELP_CONTENT_TS).href)) as {
  HELP_MODULES_ZH: HelpModule[]
}

const PAGES: Record<string, string> = {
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

const escapeInline = (text: string) => text.replace(/\*/g, '\\*')

const mediaPath = (src: string) => {
  if (/^https?:\/\//.test(src)) return src
  return `media/${src.replace(/^\/?help\//, '')}`
}

const renderMedia = (media: HelpMedia): string[] => {
  const lines: string[] = []
  if (media.type === 'image') {
    lines.push(`![${media.alt ?? media.caption ?? ''}](${mediaPath(media.src)})`)
  } else {
    const poster = media.poster ? ` poster="${mediaPath(media.poster)}"` : ''
    lines.push(
      `<video controls preload="metadata" playsinline width="100%"${poster} src="${mediaPath(media.src)}"></video>`,
    )
  }
  if (media.caption) lines.push(`<p align="center"><em>${media.caption}</em></p>`)
  lines.push('')
  return lines
}

const renderPage = (mod: HelpModule): string => {
  const lines: string[] = []
  lines.push(`# ${mod.title}`, '')
  lines.push(`> ${mod.summary}`, '')
  if (mod.route) lines.push(`**应用内入口**：\`${mod.route}\``, '')
  if (mod.settingsSection) lines.push(`**应用内入口**：系统设置 →\`${mod.settingsSection}\``, '')
  if (mod.hero) lines.push(...renderMedia(mod.hero))

  for (const group of mod.groups) {
    lines.push(`## ${group.title}`, '')
    const items = group.items ?? []
    items.forEach((item, index) => {
      lines.push(group.ordered ? `${index + 1}. ${escapeInline(item)}` : `- ${escapeInline(item)}`)
    })
    if (items.length) lines.push('')
    for (const media of group.media ?? []) lines.push(...renderMedia(media))
  }

  const extra = EXTRAS[mod.id]
  if (extra) {
    lines.push('---', '', extra.trim(), '')
  }

  lines.push(
    '---',
    '',
    '> 本页正文由应用内「使用手册」同步生成（`fe-master/src/views/help/helpContent.ts`），与产品内帮助中心保持一致。',
    '',
  )
  return lines.join('\n')
}

const renderHome = (): string => {
  const lines: string[] = [HOME_INTRO.trim(), '', '## 文档目录', '']
  for (const mod of HELP_MODULES_ZH) {
    lines.push(`- [${mod.title}](${PAGES[mod.id]}) — ${mod.summary}`)
  }
  lines.push(`- [演示视频汇总](演示视频.md) — 全部 Demo 视频与对应操作场景`)
  lines.push(`- [文档维护说明](维护说明.md) — 如何重新生成、如何补充图片与视频`)
  lines.push('')
  return lines.join('\n')
}

const renderSidebar = (): string => {
  const lines: string[] = ['- [首页](README.md)']
  for (const mod of HELP_MODULES_ZH) {
    lines.push(`- [${mod.title}](${PAGES[mod.id]})`)
  }
  lines.push('- [演示视频汇总](演示视频.md)')
  lines.push('- [文档维护说明](维护说明.md)')
  return lines.join('\n') + '\n'
}

const renderDemoCatalog = (): string => {
  const lines: string[] = ['# 演示视频汇总', '', '> 本页汇总全部 Demo 视频，按功能模块分组。', '']
  for (const demo of DEMO_CATALOG) {
    lines.push(`## ${demo.title}`, '')
    if (demo.summary) lines.push(demo.summary, '')
    lines.push(
      `<video controls preload="metadata" playsinline width="100%" src="${mediaPath(demo.src)}"></video>`,
      '',
    )
    for (const step of demo.steps) lines.push(`- ${escapeInline(step)}`)
    lines.push(`- 对应章节：[${demo.page}](${PAGES[demo.pageId]})`, '')
  }
  return lines.join('\n')
}

const missingPages = HELP_MODULES_ZH.filter((mod) => !PAGES[mod.id]).map((mod) => mod.id)
if (missingPages.length) {
  throw new Error(`模块缺少页面映射：${missingPages.join(', ')}`)
}

for (const mod of HELP_MODULES_ZH) {
  writeFileSync(join(DOCS_ROOT, PAGES[mod.id]), renderPage(mod), 'utf8')
  console.log(`写入 ${PAGES[mod.id]}`)
}
writeFileSync(join(DOCS_ROOT, 'README.md'), renderHome(), 'utf8')
writeFileSync(join(DOCS_ROOT, '_sidebar.md'), renderSidebar(), 'utf8')
writeFileSync(join(DOCS_ROOT, '演示视频.md'), renderDemoCatalog(), 'utf8')

const mediaRoot = join(DOCS_ROOT, 'media')
const previous = existsSync(mediaRoot)
if (previous && process.env.KEEP_MEDIA !== '1') {
  // 只清理从 public/help 复制过来的目录，其余手工素材（media/manual 等）保留
}
mkdirSync(mediaRoot, { recursive: true })
if (!existsSync(HELP_PUBLIC_DIR)) {
  throw new Error(`找不到 fe-master/public/help：${HELP_PUBLIC_DIR}`)
}
cpSync(HELP_PUBLIC_DIR, mediaRoot, { recursive: true })
console.log(`媒体同步完成：${HELP_PUBLIC_DIR} → ${mediaRoot}`)

// 检查页面里引用的 media 是否都存在
const fs = await import('node:fs')
const missingMedia: string[] = []
for (const name of Object.values(PAGES)) {
  const content = fs.readFileSync(join(DOCS_ROOT, name), 'utf8')
  for (const match of content.matchAll(/media\/[A-Za-z0-9_\-./\u4e00-\u9fa5]+\.(?:mp4|webm|png|jpg|jpeg|svg|gif)/g)) {
    if (!existsSync(join(DOCS_ROOT, match[0]))) missingMedia.push(`${name} → ${match[0]}`)
  }
}
if (missingMedia.length) {
  console.warn('以下媒体文件不存在：\n' + missingMedia.join('\n'))
} else {
  console.log('全部媒体引用有效')
}
void rmSync
