// 生成 Ionic v8 组件 API 文档，输出为 api/<组件名>.md
//
// 数据来源：
// 1. 页面结构与说明文字：ionic-docs 仓库的页面 mdx（v8：versioned_docs/version-v8/api/，v9：docs/api/）
// 2. 使用示例：ionic-docs 仓库 static/usage/<版本>/<组件名>/**/index.mdx 及其引用的代码文件
//    以上两项通过稀疏浅克隆获取，克隆到 .tmp/ 下的临时目录，运行结束后删除
// 3. API 表格（属性、事件、方法、CSS 变量、插槽等）：npm 包 @ionic/docs@8 的 core.json（unpkg）
//    渲染方式与官方插件 docusaurus-plugin-ionic-component-api 一致
//
// 用法：
//   node get_components_docs.js                  生成全部组件
//   node get_components_docs.js --only=chip      只生成指定组件，多个用逗号分隔
//   node get_components_docs.js --version=v9     指定 Ionic 版本，可选 v8（默认）、v9
//   node get_components_docs.js --out=<目录>     指定输出目录
//                                                默认：reference/api/<版本>/
//
// 输出结构：<输出目录>/<框架>/<组件名>.md，框架为 javascript、react、vue、angular。
// 每个文件只含该框架的示例，文件更小。

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const DOCS_REPO_URL = 'https://github.com/ionic-team/ionic-docs.git';
const TMP_DIR = path.join(__dirname, '.tmp');
const SITE_URL = 'https://ionicframework.com/docs/';
// 各版本的文档位置。v8 是旧版本，页面在 versioned_docs/；v9 是当前版本，页面在 docs/api/。
const VERSIONS = {
  v8: { pageDir: 'versioned_docs/version-v8/api', npmTag: '8', outDir: 'reference/api/v8' },
  v9: { pageDir: 'docs/api', npmTag: '9', outDir: 'reference/api/v9' },
};
const FRAMEWORK_LABELS = { javascript: 'JavaScript', react: 'React', vue: 'Vue', angular: 'Angular' };
const FENCE_LANG = { html: 'html', ts: 'ts', tsx: 'tsx', css: 'css', js: 'js' };
const FRAMEWORKS = ['javascript', 'react', 'vue', 'angular'];

const components = [
"api/accordion",
"api/accordion-group",
"api/action-sheet",
"api/alert",
"api/badge",
"api/breadcrumb",
"api/breadcrumbs",
"api/button",
"api/ripple-effect",
"api/card",
"api/card-content",
"api/card-header",
"api/card-subtitle",
"api/card-title",
"api/checkbox",
"api/chip",
"api/app",
"api/content",
"api/datetime",
"api/datetime-button",
"api/picker",
"api/picker-column",
"api/picker-column-option",
"api/picker-legacy",
"api/fab",
"api/fab-button",
"api/fab-list",
"api/grid",
"api/col",
"api/row",
"api/icon",
"api/infinite-scroll",
"api/infinite-scroll-content",
"api/input",
"api/input-password-toggle",
"api/input-otp",
"api/textarea",
"api/item",
"api/item-divider",
"api/item-group",
"api/item-sliding",
"api/item-options",
"api/item-option",
"api/label",
"api/note",
"api/list",
"api/list-header",
"api/avatar",
"api/img",
"api/thumbnail",
"api/menu",
"api/menu-button",
"api/menu-toggle",
"api/split-pane",
"api/modal",
"api/backdrop",
"api/nav",
"api/nav-link",
"api/popover",
"api/loading",
"api/progress-bar",
"api/skeleton-text",
"api/spinner",
"api/radio",
"api/radio-group",
"api/range",
"api/refresher",
"api/refresher-content",
"api/reorder",
"api/reorder-group",
"api/router",
"api/router-link",
"api/router-outlet",
"api/route",
"api/route-redirect",
"api/searchbar",
"api/segment",
"api/segment-button",
"api/segment-content",
"api/segment-view",
"api/select",
"api/select-option",
"api/tabs",
"api/tab",
"api/tab-bar",
"api/tab-button",
"api/toast",
"api/toggle",
"api/toolbar",
"api/header",
"api/footer",
"api/title",
"api/buttons",
"api/back-button",
"api/text",
];

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [key, value = ''] = a.replace(/^--/, '').split('=');
    return [key, value];
  })
);
const VERSION = args.version || 'v8';
const versionConfig = VERSIONS[VERSION];
if (!versionConfig) {
  throw new Error(`不支持的版本：${VERSION}，可用版本：${Object.keys(VERSIONS).join(', ')}`);
}
const CORE_JSON_URL = `https://unpkg.com/@ionic/docs@${versionConfig.npmTag}/core.json`;
const DOCS_SPARSE_PATHS = [versionConfig.pageDir, `static/usage/${VERSION}`];
const outputDir = path.resolve(args.out || path.join(__dirname, versionConfig.outDir));
const onlyNames = args.only ? new Set(args.only.split(',')) : null;

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

// 本地克隆的文档根目录，由 main 设置
let docsRoot = null;

function readDoc(relPath) {
  return fs.readFileSync(path.join(docsRoot, relPath), 'utf-8');
}

// ---------- API 表格（core.json） ----------

let coreCache = null;

async function loadCore() {
  if (coreCache) return coreCache;
  const json = JSON.parse(await fetchText(CORE_JSON_URL));
  const names = json.components.map((c) => c.tag.slice(4));
  // 组件之间的相对链接，例如 [Picker API docs](../picker)，改为站内绝对路径
  const componentLinkRe = new RegExp(`\\(\\.\\./(${names.join('|')})/?(#[^)]+)?\\)`, 'g');
  coreCache = { components: json.components, componentLinkRe };
  return coreCache;
}

function formatMultiline(str) {
  return str.split('\n\n').join('<br /><br />').split('\n').join(' ');
}

function formatType(attr, type) {
  if (attr === 'color') {
    // color 的联合类型包含 string & Record<never, never>，文档中只显示 string
    type = type.replace('string & Record<never, never>', 'string');
  }
  return type.replace(/\|/g, '｜');
}

function renderProperties({ props, docsTags }) {
  if (props.length === 0) return 'No properties available for this component.';

  const virtualPropNames = [];
  for (const tag of docsTags || []) {
    if (tag.name !== 'virtualProp') continue;
    for (const prop of props) {
      if (tag.text.includes(prop.name)) virtualPropNames.push(prop.name);
    }
  }

  return props
    .map((prop) => {
      const isDeprecated = prop.deprecation !== undefined;
      let docs = prop.docs;
      if (virtualPropNames.includes(prop.name)) {
        docs += '\n\nThis is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render.';
      }
      if (isDeprecated) docs += `\n\n**_Deprecated_** — ${prop.deprecation}`;

      return [
        `### ${prop.name}${isDeprecated ? ' (deprecated)' : ''}`,
        '',
        '| | |',
        '| --- | --- |',
        `| **Description** | ${formatMultiline(docs)} |`,
        `| **Attribute** | \`${prop.attr}\` |`,
        `| **Type** | \`${formatType(prop.attr, prop.type)}\` |`,
        `| **Default** | \`${prop.default}\` |`,
      ].join('\n');
    })
    .join('\n\n');
}

function renderEvents({ events }) {
  if (events.length === 0) return 'No events available for this component.';

  const rows = events.map((event) => {
    const isDeprecated = event.deprecation !== undefined;
    const docs = isDeprecated ? `${event.docs}\n\n**_Deprecated_** — ${event.deprecation}` : event.docs;
    return `| \`${event.event}\` ${isDeprecated ? '**(deprecated)**' : ''} | ${formatMultiline(docs)} | \`${event.bubbles}\` |`;
  });
  return ['| Name | Description | Bubbles |', '| --- | --- | --- |', ...rows].join('\n');
}

function renderMethods({ methods }) {
  if (methods.length === 0) return 'No public methods available for this component.';

  return methods
    .map((method) => {
      const documented = method.parameters.filter((p) => p.docs);
      const paramsRow =
        documented.length > 0
          ? `\n| **Parameters** | ${documented.map((p) => `**${p.name}**: ${formatMultiline(p.docs)}`).join('<br/>')} |`
          : '';
      return [
        `### ${method.name}`,
        '',
        '| | |',
        '| --- | --- |',
        `| **Description** | ${formatMultiline(method.docs)} |`,
        `| **Signature** | \`${method.signature.replace(/\|/g, '｜')}\` |${paramsRow}`,
      ].join('\n');
    })
    .join('\n\n');
}

function renderParts({ parts }) {
  if (parts.length === 0) return 'No CSS shadow parts available for this component.';

  const rows = parts.map((part) => `| \`${part.name}\` | ${formatMultiline(part.docs)} |`);
  return ['| Name | Description |', '| --- | --- |', ...rows].join('\n');
}

function renderCustomProps({ styles }) {
  const renderTable = (list) => {
    if (list.length === 0) return 'No CSS custom properties available for this component.';
    const rows = list.map((prop) => `| \`${prop.name}\` | ${formatMultiline(prop.docs)} |`);
    return ['| Name | Description |', '| --- | --- |', ...rows].join('\n');
  };

  const iosProps = styles.filter((prop) => prop.mode === 'ios');
  const mdProps = styles.filter((prop) => prop.mode === 'md');
  if (iosProps.length > 0 || mdProps.length > 0) {
    // 按平台分开显示。官方站点用 Tabs 组件，纯 md 文件中改为小标题。
    return `**iOS**\n\n${renderTable(iosProps)}\n\n**MD**\n\n${renderTable(mdProps)}`;
  }
  return renderTable(styles);
}

function renderSlots({ slots }) {
  if (slots.length === 0) return 'No slots available for this component.';

  const rows = slots.map((slot) => {
    const slotName = slot.name?.trim();
    return `| ${slotName ? `\`${slotName}\`` : ''} | ${formatMultiline(slot.docs)} |`;
  });
  return ['| Name | Description |', '| --- | --- |', ...rows].join('\n');
}

const COMPONENT_API_RENDERERS = {
  props: renderProperties,
  events: renderEvents,
  methods: renderMethods,
  parts: renderParts,
  'custom-props': renderCustomProps,
  slots: renderSlots,
};

async function renderComponentApi(tag, file) {
  const core = await loadCore();
  const comp = core.components.find((c) => c.tag === `ion-${tag}`);
  if (!comp) throw new Error(`core.json 中找不到组件 ion-${tag}`);
  const renderer = COMPONENT_API_RENDERERS[file];
  if (!renderer) throw new Error(`未知的 API 文件：${file}`);
  return renderer(comp).replace(core.componentLinkRe, '(/docs/api/$1$2)').trim();
}

// ---------- 使用示例（static/usage） ----------

// <Playground code={{ ... }} /> 中的框架与文件对应关系
function parsePlaygroundCode(lines) {
  const entries = [];
  for (let i = 0; i < lines.length; i++) {
    let m = lines[i].match(/^ {4}(\w+),$/);
    if (m) {
      entries.push({ framework: m[1], files: [{ name: null, id: m[1] }] });
      continue;
    }
    m = lines[i].match(/^ {4}(\w+): \{$/);
    if (m) {
      const files = [];
      for (i++; i < lines.length && !/^ {4}\},?$/.test(lines[i]); i++) {
        const f = lines[i].match(/^ {8}'([^']+)': (\w+),$/);
        if (f) files.push({ name: f[1], id: f[2] });
      }
      if (files.length === 0) throw new Error(`无法解析 Playground 中的 ${m[1]} 文件列表`);
      entries.push({ framework: m[1], files });
    }
  }
  if (entries.length === 0) throw new Error('Playground 中没有可解析的代码');
  return entries;
}

async function renderUsage(dir) {
  const indexPath = path.join(`static/usage/${VERSION}`, dir, 'index.mdx');
  const indexSrc = readDoc(indexPath);
  const baseDir = path.dirname(indexPath);

  const imports = {};
  for (const line of indexSrc.split('\n')) {
    const m = line.match(/^import (\w+) from '\.\/(.+)';$/);
    if (m) imports[m[1]] = m[2];
  }

  // 多行格式：code={{ 换行 ... 换行 }}；单行格式：code={{ javascript }}
  let blockLines;
  const multiline = indexSrc.match(/code=\{\{\n([\s\S]*?)\n  \}\}/);
  const inline = indexSrc.match(/code=\{\{ ([^}]*?) \}\}/);
  if (multiline) {
    blockLines = multiline[1].split('\n');
  } else if (inline) {
    blockLines = inline[1].split(',').map((key) => `    ${key.trim()},`);
  } else {
    throw new Error(`找不到 Playground code 块：${indexPath}`);
  }

  // 返回 { 框架名: 该框架的示例 Markdown }
  const partsByFramework = {};
  for (const { framework, files } of parsePlaygroundCode(blockLines)) {
    const parts = (partsByFramework[framework] ??= []);
    for (const file of files) {
      if (!imports[file.id]) throw new Error(`找不到 import：${file.id} in ${indexPath}`);
      const relPath = imports[file.id];
      const content = readDoc(path.join(baseDir, relPath)).trim();
      const label = FRAMEWORK_LABELS[framework] || framework;
      const ext = path.extname(file.name || relPath).slice(1);
      // 上游 .md 文件大多已带代码围栏；没有时按扩展名补上
      const code = content.startsWith('```')
        ? content
        : `\`\`\`${FENCE_LANG[ext] || ''}\n${content}\n\`\`\``;
      parts.push(`**${label}${file.name ? ` · \`${file.name}\`` : ''}**`, '', code, '');
    }
  }
  return Object.fromEntries(
    Object.entries(partsByFramework).map(([fw, parts]) => [fw, parts.join('\n').trim()])
  );
}

// ---------- 组件页面（versioned_docs/version-v8/api/*.mdx） ----------

const IMPORT_COMPONENT_API = /^import (\w+) from '@ionic-internal\/component-api\/v\d+\/([^/]+)\/([^/']+)\.mdx';$/;
const IMPORT_USAGE = /^import (\w+) from '@site\/static\/usage\/v\d+\/(.+)\/index\.mdx';$/;
const HEADING = /^(#{1,6}) (.*?)(?:\s*\{\/\*.*\*\/\})?$/;

// 返回 { 框架名: 该框架专用的完整 Markdown }。API 表格和文字说明在每个框架中相同。
async function buildComponent(name) {
  const src = readDoc(path.join(versionConfig.pageDir, `${name}.mdx`));

  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error('缺少 frontmatter');
  const title = fm[1].match(/^title: '(.*)'$/m)?.[1] ?? name;
  const body = src.slice(fm[0].length);

  const outs = Object.fromEntries(FRAMEWORKS.map((fw) => [fw, []]));
  const pushAll = (...lines) => FRAMEWORKS.forEach((fw) => outs[fw].push(...lines));

  pushAll(`# ${title}`, '', `URL: ${SITE_URL}api/${name}`, '', `Version: ${VERSION}`, '');
  const componentApi = {};
  const usage = {};
  let inHead = false;

  for (const raw of body.split('\n')) {
    const line = raw.trimEnd();

    if (line.startsWith('<head>')) inHead = true;
    if (inHead) {
      if (line.includes('</head>')) inHead = false;
      continue;
    }

    let m = line.match(IMPORT_COMPONENT_API);
    if (m) {
      componentApi[m[1]] = { tag: m[2], file: m[3] };
      continue;
    }
    m = line.match(IMPORT_USAGE);
    if (m) {
      usage[m[1]] = m[2];
      continue;
    }
    if (line.startsWith('import ')) continue;

    m = line.match(/^<EncapsulationPill type="(\w+)" \/>$/);
    if (m) {
      pushAll(`[${m[1]}](/docs/reference/glossary#${m[1]})`, '');
      continue;
    }

    m = line.match(/^<(\w+) \/>$/);
    if (m) {
      const id = m[1];
      if (componentApi[id]) {
        pushAll(await renderComponentApi(componentApi[id].tag, componentApi[id].file), '');
      } else if (usage[id]) {
        const byFramework = await renderUsage(usage[id]);
        for (const fw of FRAMEWORKS) {
          outs[fw].push(byFramework[fw] ?? '此框架没有对应示例。', '');
        }
      } else {
        throw new Error(`未知的组件引用 <${id} />`);
      }
      continue;
    }

    m = line.match(HEADING);
    if (m) {
      pushAll(`${m[1]} ${m[2]}`);
      continue;
    }

    pushAll(line);
  }

  return Object.fromEntries(
    FRAMEWORKS.map((fw) => [fw, outs[fw].join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n'])
  );
}

// 稀疏浅克隆 ionic-docs，只取 v8 的 api 与 usage 目录
function cloneDocs(cloneDir) {
  execFileSync('git', ['clone', '--depth', '1', '--filter=blob:none', '--sparse', DOCS_REPO_URL, cloneDir], {
    stdio: 'pipe',
  });
  execFileSync('git', ['-C', cloneDir, 'sparse-checkout', 'set', ...DOCS_SPARSE_PATHS], { stdio: 'pipe' });
}

async function generateAll() {
  const targets = components
    .map((c) => c.replace(/^api\//, ''))
    .filter((name) => !onlyNames || onlyNames.has(name));

  for (const name of targets) {
    try {
      const mdByFramework = await buildComponent(name);
      for (const fw of FRAMEWORKS) {
        const dir = path.join(outputDir, fw);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, `${name}.md`), mdByFramework[fw], 'utf-8');
      }
      console.log(`✅ ${name}.md（${FRAMEWORKS.join(' / ')}）`);
    } catch (e) {
      console.error(`❌ ${name}: ${e.message}`);
      process.exitCode = 1;
    }
  }
}

(async () => {
  fs.mkdirSync(TMP_DIR, { recursive: true });
  const cloneDir = fs.mkdtempSync(path.join(TMP_DIR, 'ionic-docs-'));
  try {
    cloneDocs(cloneDir);
    docsRoot = cloneDir;
    await generateAll();
  } finally {
    // 克隆的源文件只用来生成文档，运行结束后删除
    fs.rmSync(cloneDir, { recursive: true, force: true });
    // .tmp/ 只有在为空时才删除，避免误删其他临时文件
    try {
      fs.rmdirSync(TMP_DIR);
    } catch {
      // 目录非空或已不存在，忽略
    }
  }
})();
