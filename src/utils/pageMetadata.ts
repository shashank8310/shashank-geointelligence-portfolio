export function updatePageMetadata(
  title: string,
  description: string,
): () => void {
  const previousTitle = document.title
  const siteUrl = import.meta.env.VITE_SITE_URL?.trim()
  const canonicalPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const canonicalUrl = siteUrl
    ? new URL(canonicalPath, `${siteUrl.replace(/\/+$/, '')}/`).href
    : undefined
  const metadata = [
    {
      element: document.querySelector<HTMLMetaElement>('meta[name="description"]'),
      value: description,
    },
    {
      element: document.querySelector<HTMLMetaElement>('meta[property="og:title"]'),
      value: title,
    },
    {
      element: document.querySelector<HTMLMetaElement>(
        'meta[property="og:description"]',
      ),
      value: description,
    },
    {
      element: document.querySelector<HTMLMetaElement>('meta[property="og:url"]'),
      value: canonicalUrl,
    },
    {
      element: document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]'),
      value: title,
    },
    {
      element: document.querySelector<HTMLMetaElement>(
        'meta[name="twitter:description"]',
      ),
      value: description,
    },
    {
      element: document.querySelector<HTMLMetaElement>('meta[name="twitter:url"]'),
      value: canonicalUrl,
    },
  ]
  const previousValues = metadata.map(({ element }) => element?.content)
  let canonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )
  const previousCanonicalUrl = canonical?.href
  const createdCanonical = !canonical && Boolean(canonicalUrl)

  document.title = title
  metadata.forEach(({ element, value }) => {
    if (element && value !== undefined) {
      element.content = value
    }
  })
  if (canonicalUrl) {
    canonical ??= document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = canonicalUrl
    if (createdCanonical) {
      document.head.append(canonical)
    }
  }

  return () => {
    document.title = previousTitle
    metadata.forEach(({ element }, index) => {
      const previousValue = previousValues[index]
      if (element && previousValue !== undefined) {
        element.content = previousValue
      }
    })
    if (createdCanonical) {
      canonical?.remove()
    } else if (canonical && previousCanonicalUrl) {
      canonical.href = previousCanonicalUrl
    }
  }
}
