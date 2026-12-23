const fs = require('fs');
const path = require('path');
const YAML = require('yaml');
const JSZip = require('jszip');

const extRepoDir = path.resolve(__dirname, '../../mioclip-extensions/extensions');
const outputFile = path.resolve(__dirname, '../src/data/extensions.ts');
const featuredFile = path.resolve(__dirname, '../src/data/featuredExtensions.ts');
const downloadsDir = path.resolve(__dirname, '../public/downloads/extensions');
const storeIndexFile = path.join(downloadsDir, 'index.json');
const STORE_BASE_URL = 'https://mioclip.github.io/downloads/extensions';

function loadFeaturedIds() {
  const src = fs.readFileSync(featuredFile, 'utf8');
  const match = src.match(/FEATURED_EXTENSION_IDS[^=]*=\s*\[([\s\S]*?)\]/);
  if (!match) {
    throw new Error(`Could not parse FEATURED_EXTENSION_IDS from ${featuredFile}`);
  }
  const ids = [...match[1].matchAll(/["']([^"']+)["']/g)].map(m => m[1]);
  if (ids.length === 0) {
    throw new Error(`FEATURED_EXTENSION_IDS is empty in ${featuredFile}`);
  }
  return ids;
}

function addDirToZip(zip, dirPath, prefix = '') {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    const relPath = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      addDirToZip(zip, fullPath, relPath);
    } else if (entry.isFile()) {
      zip.file(relPath, fs.readFileSync(fullPath), { date: new Date(0) });
    }
  }
}

if (!fs.existsSync(extRepoDir)) {
  console.warn(`[WARN] mioclip-extensions repo not found at ${extRepoDir}, keeping existing extensions.ts`);
  process.exit(0);
}

const folders = fs.readdirSync(extRepoDir).filter(f => f.endsWith('.mioclipext'));

const categoryMap = {
  'com.mioclip.extension.send-email': 'text_tools',
  // Translation
  'com.mioclip.extension.manggo': 'translation',
  'com.mioclip.extension.pot-desktop': 'translation',
  'com.mioclip.extension.sotto': 'translation',
  'com.mioclip.extension.stranslate': 'translation',
  'com.mioclip.extension.google-translate': 'translation',
  'com.mioclip.extension.deepl-translate': 'translation',
  'com.mioclip.extension.deepl-api': 'translation',
  'com.mioclip.extension.baidu-translate': 'translation',
  'com.mioclip.extension.youdao-dict': 'translation',
  'com.mioclip.extension.wikipedia': 'translation',
  'com.mioclip.extension.mdn-web-docs': 'translation',
  'com.mioclip.extension.urban-dictionary': 'translation',
  'com.mioclip.extension.traditional-simplified': 'translation',
  'com.mioclip.extension.eudic': 'translation',
  'com.mioclip.extension.bing-translator': 'translation',
  'com.mioclip.extension.online-dictionary': 'translation',
  'com.mioclip.extension.online-thesaurus': 'translation',
  'com.mioclip.extension.reverso': 'translation',
  'com.mioclip.extension.instant-translate': 'translation',
  'com.mioclip.extension.kagi-translate': 'translation',
  'com.mioclip.extension.glosbe': 'translation',

  // Search & AI & Academic
  'com.mioclip.extension.google-search': 'search_ai',
  'com.mioclip.extension.baidu-search': 'search_ai',
  'com.mioclip.extension.bing-search': 'search_ai',
  'com.mioclip.extension.duckduckgo': 'search_ai',
  'com.mioclip.extension.github-search': 'search_ai',
  'com.mioclip.extension.chatgpt': 'search_ai',
  'com.mioclip.extension.claude': 'search_ai',
  'com.mioclip.extension.zhihu-search': 'search_ai',
  'com.mioclip.extension.bilibili-search': 'search_ai',
  'com.mioclip.extension.youtube-search': 'search_ai',
  'com.mioclip.extension.xiaohongshu': 'search_ai',
  'com.mioclip.extension.twitter-search': 'search_ai',
  'com.mioclip.extension.reddit-search': 'search_ai',
  'com.mioclip.extension.hackernews-search': 'search_ai',
  'com.mioclip.extension.medium-search': 'search_ai',
  'com.mioclip.extension.v2ex-search': 'search_ai',
  'com.mioclip.extension.google-scholar': 'search_ai',
  'com.mioclip.extension.pubmed': 'search_ai',
  'com.mioclip.extension.arxiv-search': 'search_ai',
  'com.mioclip.extension.wolfram-alpha': 'search_ai',
  'com.mioclip.extension.brave-search': 'search_ai',
  'com.mioclip.extension.kagi-search': 'search_ai',
  'com.mioclip.extension.yandex-search': 'search_ai',
  'com.mioclip.extension.openai-chat': 'search_ai',
  'com.mioclip.extension.ollama': 'search_ai',
  'com.mioclip.extension.grok': 'search_ai',
  'com.mioclip.extension.perplexity': 'search_ai',
  'com.mioclip.extension.google-images': 'search_ai',
  'com.mioclip.extension.ai-rewrite': 'search_ai',
  'com.mioclip.extension.everything-search': 'search_ai',
  'com.mioclip.extension.listary-search': 'search_ai',
  'com.mioclip.extension.lertaro-search': 'search_ai',

  // Text Tools
  'com.mioclip.extension.case-converter': 'text_tools',
  'com.mioclip.extension.base64': 'text_tools',
  'com.mioclip.extension.url-encode': 'text_tools',
  'com.mioclip.extension.html-encode': 'text_tools',
  'com.mioclip.extension.json-formatter': 'text_tools',
  'com.mioclip.extension.text-statistics': 'text_tools',
  'com.mioclip.extension.sort-lines': 'text_tools',
  'com.mioclip.extension.join-lines': 'text_tools',
  'com.mioclip.extension.remove-spaces': 'text_tools',
  'com.mioclip.extension.full-half-width': 'text_tools',
  'com.mioclip.extension.timestamp-converter': 'text_tools',
  'com.mioclip.extension.markdown-tools': 'text_tools',
  'com.mioclip.extension.link-cleaner': 'text_tools',
  'com.mioclip.extension.open-urls': 'text_tools',
  'com.mioclip.extension.open-path': 'text_tools',
  'com.mioclip.extension.copy-urls': 'text_tools',
  'com.mioclip.extension.sum-numbers': 'text_tools',
  'com.mioclip.extension.slugify': 'text_tools',
  'com.mioclip.extension.comma-list': 'text_tools',
  'com.mioclip.extension.shuffle-lines': 'text_tools',
  'com.mioclip.extension.reverse-lines': 'text_tools',
  'com.mioclip.extension.poor-text': 'text_tools',
  'com.mioclip.extension.rot13': 'text_tools',
  'com.mioclip.extension.shorten-link': 'text_tools',
  'com.mioclip.extension.paste-and-match': 'text_tools',
  'com.mioclip.extension.paste-and-enter': 'text_tools',
  'com.mioclip.extension.append-clipboard': 'text_tools',
  'com.mioclip.extension.swap-clipboard': 'text_tools',
  'com.mioclip.extension.select-all': 'text_tools',
  'com.mioclip.extension.delete-selection': 'text_tools',
  'com.mioclip.extension.brackets': 'text_tools',
  'com.mioclip.extension.quotes': 'text_tools',
  'com.mioclip.extension.pinyin': 'text_tools',
  'com.mioclip.extension.snippets': 'text_tools',
  'com.mioclip.extension.unit-convert': 'text_tools',
  'com.mioclip.extension.say': 'text_tools',
  'com.mioclip.extension.mosaic-text': 'text_tools',
  'com.mioclip.extension.number-formatter': 'text_tools',
  'com.mioclip.extension.increment-templated': 'text_tools',
  'com.mioclip.extension.open-in-browser': 'text_tools',
  'com.mioclip.extension.formatting': 'text_tools',
  'com.mioclip.extension.outdent': 'text_tools',
  'com.mioclip.extension.chinese-amount': 'text_tools',
  'com.mioclip.extension.copy-as-markdown': 'text_tools',
  'com.mioclip.extension.large-type': 'text_tools',
  'com.mioclip.extension.latex-to-mathml': 'text_tools',
  'com.mioclip.extension.preview-image': 'text_tools',
  'com.mioclip.extension.pangu-spacing': 'text_tools',
  'com.mioclip.extension.make-link': 'text_tools',
  'com.mioclip.extension.quick-generators': 'text_tools',
  'com.mioclip.extension.table-to-markdown': 'text_tools',
  'com.mioclip.extension.timezone-convert': 'text_tools',

  // Developer
  'com.mioclip.extension.calculate': 'developer',
  'com.mioclip.extension.regex101': 'developer',
  'com.mioclip.extension.ip-lookup': 'developer',
  'com.mioclip.extension.hash-generator': 'developer',
  'com.mioclip.extension.iconify-search': 'developer',
  'com.mioclip.extension.stackoverflow': 'developer',
  'com.mioclip.extension.devdocs': 'developer',
  'com.mioclip.extension.npm-search': 'developer',
  'com.mioclip.extension.pypi-search': 'developer',
  'com.mioclip.extension.crates-io': 'developer',
  'com.mioclip.extension.dockerhub': 'developer',
  'com.mioclip.extension.caniuse': 'developer',
  'com.mioclip.extension.cyberchef': 'developer',
  'com.mioclip.extension.doi-resolver': 'developer',
  'com.mioclip.extension.unicode-lens': 'developer',
  'com.mioclip.extension.open-github-repo': 'developer',
  'com.mioclip.extension.vat-calculator': 'developer',
  'com.mioclip.extension.base-convert': 'developer',
  'com.mioclip.extension.preview-color': 'developer',
  'com.mioclip.extension.run-command': 'developer',
  'com.mioclip.extension.jwt-decoder': 'developer',
  'com.mioclip.extension.json-tailor': 'developer',
  'com.mioclip.extension.qr-code': 'developer',
  'com.amadeus.extension.py-dict-to-json': 'developer',
  'com.mioclip.extension.barcode': 'developer',
  'com.mioclip.extension.cron-explain': 'developer',
  'com.mioclip.extension.subnet-calc': 'developer',
  'com.mioclip.extension.json-convert': 'developer',

  // Shopping & Media & Notes & Location
  'com.mioclip.extension.jd-search': 'shopping',
  'com.mioclip.extension.taobao-search': 'shopping',
  'com.mioclip.extension.douban-search': 'shopping',
  'com.mioclip.extension.imdb': 'shopping',
  'com.mioclip.extension.amazon': 'shopping',
  'com.mioclip.extension.ebay-search': 'shopping',
  'com.mioclip.extension.spotify-search': 'shopping',
  'com.mioclip.extension.obsidian-capture': 'shopping',
  'com.mioclip.extension.raindrop-bookmark': 'shopping',
  'com.mioclip.extension.wayback-machine': 'shopping',
  'com.mioclip.extension.archive-today': 'shopping',
  'com.mioclip.extension.google-maps': 'shopping',
  'com.mioclip.extension.openstreetmap': 'shopping',
  'com.mioclip.extension.amap-search': 'shopping',
  'com.mioclip.extension.ticktick': 'shopping',
  'com.mioclip.extension.logseq': 'shopping',
  'com.mioclip.extension.upnote': 'shopping',
  'com.mioclip.extension.readwise': 'shopping',
  'com.mioclip.extension.currency-convert': 'shopping',
};

function actionUsesJs(act) {
  if (!act || typeof act !== 'object') return false;
  if (act.javascript || act['javascript file'] || act.module) return true;
  if (Array.isArray(act.submenu)) return act.submenu.some(actionUsesJs);
  return false;
}

function determineType(parsed) {
  const actions = Array.isArray(parsed.actions) ? parsed.actions : (parsed.action ? [parsed.action] : []);
  for (const act of actions) {
    if (actionUsesJs(act)) return 'js';
    if (act['shell script'] || act['shell script file'] || act.powershell) return 'powershell';
    if (act['key combo'] || act['key combos']) return 'keys';
    if (act.url) return 'url';
  }
  return 'url';
}

function sanitizeHttpUrl(raw) {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const u = new URL(trimmed);
    if (u.protocol === 'https:' || u.protocol === 'http:') return trimmed;
  } catch (_) {}
  return undefined;
}

function extractAuthorNameFromUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    const host = u.hostname.replace(/^www\./i, '');
    if (host.toLowerCase() === 'github.com') {
      const seg = u.pathname.split('/').filter(Boolean)[0];
      if (seg) return seg;
    }
    return host || undefined;
  } catch (_) {
    return undefined;
  }
}

function parseAuthor(parsed) {
  const raw = parsed.author;
  const flatUrl = sanitizeHttpUrl(parsed['author url'] ?? parsed.authorUrl ?? parsed.author_url);

  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const githubHandle = typeof raw.github === 'string' ? raw.github.trim().replace(/^@/, '') : '';
    const objUrl = sanitizeHttpUrl(raw.url) || (githubHandle ? `https://github.com/${encodeURIComponent(githubHandle)}` : undefined) || flatUrl;
    const rawName = typeof raw.name === 'string' ? raw.name.trim() : '';
    const name = rawName || githubHandle || (objUrl ? extractAuthorNameFromUrl(objUrl) : undefined);
    return { author: name || undefined, authorUrl: objUrl };
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return { author: undefined, authorUrl: undefined };
    const asUrl = sanitizeHttpUrl(trimmed);
    if (asUrl) {
      return { author: extractAuthorNameFromUrl(asUrl), authorUrl: asUrl };
    }
    return { author: trimmed, authorUrl: flatUrl };
  }

  return { author: undefined, authorUrl: undefined };
}

const items = [];

for (const folder of folders) {
  const yamlPath = path.join(extRepoDir, folder, 'Config.yaml');
  if (!fs.existsSync(yamlPath)) continue;

  const rawYaml = fs.readFileSync(yamlPath, 'utf8').trim();
  let parsed;
  try {
    parsed = YAML.parse(rawYaml);
  } catch (err) {
    console.error(`Failed to parse YAML for ${folder}:`, err.message);
    continue;
  }

  const id = parsed.identifier || `com.mioclip.extension.${folder.toLowerCase().replace(/\.mioclipext$/, '')}`;

  // Extract bilingual names directly from Config.yaml
  let nameEn = '';
  let nameZh = '';
  let defaultName = '';

  if (typeof parsed.name === 'object' && parsed.name !== null) {
    nameEn = parsed.name.en || '';
    nameZh = parsed.name['zh-CN'] || parsed.name['zh-Hans'] || parsed.name.zh || nameEn;
    defaultName = nameEn || nameZh;
  } else if (typeof parsed.name === 'string') {
    defaultName = parsed.name;
    nameEn = parsed.name;
    nameZh = parsed.name;
  }

  // Extract bilingual descriptions directly from Config.yaml
  let descEn = '';
  let descZh = '';

  if (typeof parsed.description === 'object' && parsed.description !== null) {
    descEn = parsed.description.en || '';
    descZh = parsed.description['zh-CN'] || parsed.description['zh-Hans'] || parsed.description.zh || descEn;
  } else if (typeof parsed.description === 'string') {
    descEn = parsed.description;
    descZh = parsed.description;
  }

  const icon = String(parsed.icon || '⚡');
  const hasOptions = Array.isArray(parsed.options) && parsed.options.length > 0;
  const optionsCount = hasOptions ? parsed.options.length : undefined;
  const type = determineType(parsed);
  const category = categoryMap[id] || 'developer';

  const rawMinAppVersion =
    parsed['mioclip version'] ??
    parsed.mioclipVersion ??
    parsed['min app version'] ??
    parsed.minAppVersion;
  const minAppVersion =
    rawMinAppVersion == null || String(rawMinAppVersion).trim() === ''
      ? undefined
      : String(rawMinAppVersion).trim();

  const { author, authorUrl } = parseAuthor(parsed);

  items.push({
    folderName: folder.replace(/\.mioclipext$/, ''),
    id,
    version: parsed.version == null ? undefined : String(parsed.version),
    minAppVersion,
    author,
    authorUrl,
    name: defaultName,
    nameZh,
    nameEn,
    category,
    icon,
    description: descEn,
    descriptionZh: descZh,
    hasOptions,
    optionsCount,
    type,
    configYaml: rawYaml,
  });
}

// Generate TS output
let tsContent = `// Automatically generated by scripts/sync-extensions.js from mioclip-extensions repository.
// DO NOT EDIT MANUALLY. Modify Config.yaml in mioclip-extensions instead.

export interface ExtensionItem {
  id: string;
  version?: string;
  minAppVersion?: string;
  author?: string;
  authorUrl?: string;
  name: string;
  nameZh?: string;
  nameEn?: string;
  category: 'translation' | 'search_ai' | 'text_tools' | 'developer' | 'shopping';
  icon: string;
  description: string;
  descriptionZh: string;
  hasOptions: boolean;
  optionsCount?: number;
  type: 'url' | 'js' | 'powershell' | 'keys';
  configYaml: string;
}

const EXTENSION_PACKAGE_MAP: Record<string, string> = {
${items.map(it => `  ${JSON.stringify(it.id)}: ${JSON.stringify(it.folderName)},`).join('\n')}
};

export function getExtensionPackageName(id: string): string {
  return EXTENSION_PACKAGE_MAP[id] || id.split('.').pop() || 'Extension';
}

export const EXTENSIONS_DATA: ExtensionItem[] = [
`;

for (const item of items) {
  tsContent += `  {
    id: ${JSON.stringify(item.id)},
    version: ${JSON.stringify(item.version)},${item.minAppVersion ? `\n    minAppVersion: ${JSON.stringify(item.minAppVersion)},` : ''}${item.author ? `\n    author: ${JSON.stringify(item.author)},` : ''}${item.authorUrl ? `\n    authorUrl: ${JSON.stringify(item.authorUrl)},` : ''}
    name: ${JSON.stringify(item.name)},
    nameZh: ${JSON.stringify(item.nameZh)},
    nameEn: ${JSON.stringify(item.nameEn)},
    category: ${JSON.stringify(item.category)},
    icon: ${JSON.stringify(item.icon)},
    description: ${JSON.stringify(item.description)},
    descriptionZh: ${JSON.stringify(item.descriptionZh)},
    hasOptions: ${item.hasOptions},${item.optionsCount ? `\n    optionsCount: ${item.optionsCount},` : ''}
    type: ${JSON.stringify(item.type)},
    configYaml: ${JSON.stringify(item.configYaml)}
  },
`;
}

tsContent += `];\n`;

async function main() {
  fs.writeFileSync(outputFile, tsContent, 'utf8');

  fs.mkdirSync(downloadsDir, { recursive: true });
  const expectedArchives = new Set();

  for (const folder of folders) {
    const folderPath = path.join(extRepoDir, folder);
    const baseName = folder.replace(/\.mioclipext$/, '');
    const archiveName = `${baseName}.mioclipextz`;
    expectedArchives.add(archiveName);

    const zip = new JSZip();
    addDirToZip(zip, folderPath);
    const buffer = await zip.generateAsync({
      type: 'nodebuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 },
    });
    fs.writeFileSync(path.join(downloadsDir, archiveName), buffer);
  }

  for (const existing of fs.readdirSync(downloadsDir)) {
    if (existing.endsWith('.mioclipextz') && !expectedArchives.has(existing)) {
      fs.unlinkSync(path.join(downloadsDir, existing));
    }
  }

  const featuredIds = loadFeaturedIds();
  const featuredOrderMap = new Map(featuredIds.map((id, idx) => [id, idx]));
  const storeExtensions = [...items]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map(item => {
      const featuredOrder = featuredOrderMap.get(item.id);
      const entry = {
        id: item.id,
        folderName: item.folderName,
        name: item.name,
        nameZh: item.nameZh,
        nameEn: item.nameEn,
        description: item.description,
        descriptionZh: item.descriptionZh,
        category: item.category,
        icon: item.icon,
      };
      if (item.version) entry.version = item.version;
      if (item.minAppVersion) entry.minAppVersion = item.minAppVersion;
      if (item.author) entry.author = item.author;
      if (item.authorUrl) entry.authorUrl = item.authorUrl;
      entry.featured = featuredOrder !== undefined;
      if (featuredOrder !== undefined) entry.featuredOrder = featuredOrder;
      entry.type = item.type;
      entry.hasOptions = item.hasOptions;
      entry.downloadUrl = `${STORE_BASE_URL}/${item.folderName}.mioclipextz`;
      return entry;
    });

  const storeIndex = {
    schemaVersion: 1,
    baseUrl: STORE_BASE_URL,
    extensions: storeExtensions,
  };
  fs.writeFileSync(storeIndexFile, JSON.stringify(storeIndex), 'utf8');

  const featuredCount = storeExtensions.filter(e => e.featured).length;
  console.log(
    `[SUCCESS] Synced ${items.length} extensions, packed ${expectedArchives.size} .mioclipextz archives, emitted index.json (${featuredCount} featured)`
  );
}

main().catch((err) => {
  console.error('[ERROR] Failed to sync extensions:', err);
  process.exit(1);
});
