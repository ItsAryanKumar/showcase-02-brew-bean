// Site Configuration — Brew & Bean, artisan coffee cafe, Bandra West, Mumbai
export const SITE_TITLE = 'Brew & Bean — Artisan Coffee Cafe in Bandra West, Mumbai'
export const SITE_DESCRIPTION =
  'Brew & Bean is an artisan coffee cafe in Bandra West, Mumbai. Single-origin beans roasted in-house every morning, slow-brewed filter coffee, fresh pastries at 8 AM and a sunny corner to work or unwind.'
export const SITE_URL = 'https://brewandbean.cafe'

export const SITE_METADATA = {
  title: { default: SITE_TITLE },
  description: SITE_DESCRIPTION,
  keywords: ['coffee', 'cafe', 'Bandra West', 'Mumbai', 'artisan coffee', 'specialty coffee', 'pour over', 'cold brew', 'pastries'],
  authors: [{ name: 'Brew & Bean', url: SITE_URL }],
  creator: 'Brew & Bean',
  publisher: 'Brew & Bean',
  robots: { index: true, follow: true },
  language: 'en-US',
  locale: 'en_US',
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: [{ url: '/favicon/favicon.ico' }]
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Brew & Bean',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: '/images/about-us.jpg', width: 1200, height: 630, alt: SITE_TITLE, type: 'image/jpeg' }]
  },
  twitter: {
    card: 'summary_large_image',
    site: '@brewandbean',
    creator: '@brewandbean',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/images/about-us.jpg']
  },
  verification: { google: '', yandex: '', bing: '' }
}

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/brewandbean',
  facebook: 'https://facebook.com/brewandbean',
  twitter: 'https://twitter.com/brewandbean',
  youtube: 'https://youtube.com/@brewandbean'
}

export const COMPANY_INFO = {
  name: 'Brew & Bean',
  legalName: 'Brew & Bean Cafe',
  url: SITE_URL,
  logo: `/images/site-logo.png`,
  foundingDate: '2019',
  address: {
    streetAddress: '21, Waterfield Road, Bandra West',
    addressLocality: 'Mumbai',
    addressRegion: 'MH',
    postalCode: '400050',
    addressCountry: 'IN'
  },
  contactPoint: {
    telephone: '+91 22 4890 1122',
    contactType: 'customer support',
    email: 'hello@brewandbean.cafe'
  },
  sameAs: Object.values(SOCIAL_LINKS)
}
