import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { loadEnv } from 'vite'

const outputDirectory = resolve('dist')
const projectCaseStudiesPath = resolve('src/data/projectCaseStudies.ts')
const projectCaseStudiesSource = await readFile(projectCaseStudiesPath, 'utf8')
const projectSlugs = [
  ...projectCaseStudiesSource.matchAll(
    /^[ \t]+slug:[ \t]*(['"])([^'"]+)\1,?[ \t]*$/gm,
  ),
].map(([, , slug]) => slug)

if (projectSlugs.length === 0) {
  throw new Error('No project case-study slugs were found for the sitemap.')
}

if (new Set(projectSlugs).size !== projectSlugs.length) {
  throw new Error('Project case-study slugs must be unique.')
}

if (projectSlugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) {
  throw new Error('Project case-study slugs must be URL-safe lowercase slugs.')
}

const routes = ['/', '/projects', ...projectSlugs.map((slug) => `/projects/${slug}`)]
const siteUrlValue = loadEnv('production', process.cwd(), 'VITE_').VITE_SITE_URL?.trim()

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function setMetaContent(html, attribute, key, content) {
  const pattern = new RegExp(
    `<meta(?=[^>]*\\b${attribute}=["']${key}["'])[^>]*>`,
    'i',
  )
  const tag = `<meta ${attribute}="${key}" content="${escapeXml(content)}" />`
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `    ${tag}\n  </head>`)
}

function setCanonical(html, canonicalUrl) {
  const pattern = /<link(?=[^>]*\brel=["']canonical["'])[^>]*>/i
  const tag = `<link rel="canonical" href="${escapeXml(canonicalUrl)}" />`
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `    ${tag}\n  </head>`)
}

let siteUrl
if (siteUrlValue) {
  let parsedUrl
  try {
    parsedUrl = new URL(siteUrlValue)
  } catch {
    throw new Error('VITE_SITE_URL must be an absolute HTTPS URL.')
  }

  if (
    parsedUrl.protocol !== 'https:' ||
    parsedUrl.username ||
    parsedUrl.password ||
    parsedUrl.pathname !== '/' ||
    parsedUrl.search ||
    parsedUrl.hash
  ) {
    throw new Error(
      'VITE_SITE_URL must be an HTTPS origin without credentials, path, query, or fragment.',
    )
  }
  siteUrl = parsedUrl.origin
}

const robotsPath = resolve(outputDirectory, 'robots.txt')
let robotsContent = await readFile(robotsPath, 'utf8')
robotsContent = robotsContent
  .split(/\r?\n/)
  .filter((line) => !/^sitemap:/i.test(line))
  .join('\n')
  .trimEnd()

const indexPath = resolve(outputDirectory, 'index.html')
let indexHtml = await readFile(indexPath, 'utf8')
if (siteUrl) {
  const urlForRoute = (route) =>
    new URL(route.replace(/^\/+/, ''), `${siteUrl}/`).href
  const sitemapUrl = urlForRoute('/sitemap.xml')
  const portraitUrl = urlForRoute('/images/profile.webp')

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (route) =>
        `  <url><loc>${escapeXml(urlForRoute(route))}</loc></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')

  await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap)
  robotsContent += `\nSitemap: ${sitemapUrl}`
  indexHtml = setCanonical(indexHtml, urlForRoute('/'))
  indexHtml = setMetaContent(indexHtml, 'property', 'og:url', urlForRoute('/'))
  indexHtml = setMetaContent(
    indexHtml,
    'property',
    'og:image',
    portraitUrl,
  )
  indexHtml = setMetaContent(indexHtml, 'name', 'twitter:url', urlForRoute('/'))
  indexHtml = setMetaContent(
    indexHtml,
    'name',
    'twitter:image',
    portraitUrl,
  )
} else {
  await rm(resolve(outputDirectory, 'sitemap.xml'), { force: true })
  indexHtml = indexHtml.replace(
    /<link(?=[^>]*\brel=["']canonical["'])[^>]*>\s*/i,
    '',
  )
  indexHtml = indexHtml.replace(
    /<meta(?=[^>]*\b(?:property=["']og:url["']|name=["']twitter:url["']))[^>]*>\s*/gi,
    '',
  )
}

await mkdir(outputDirectory, { recursive: true })
await writeFile(robotsPath, `${robotsContent}\n`)
await writeFile(indexPath, indexHtml)

console.log(
  siteUrl
    ? `Generated sitemap.xml and canonical metadata for ${siteUrl}.`
    : 'VITE_SITE_URL is unset; skipped sitemap.xml and canonical URLs.',
)
