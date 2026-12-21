import {readSite,ready} from './content'
import './art.css'
import './globals.css'
import './transitions.css'
import {defaults} from './cms-data'
import {CMSProvider} from './cms-context'
import PublicChrome from './PublicChrome'
import './navigation.css'
import './signature-edition.css'

const title = 'Alan Joseph — Portrait Edition'
const description = 'Selected products, campaigns and experience from Alan Joseph, co-founder of Incial, based in Kottayam, Kerala.'
const image = {url:'/share.png',width:1200,height:630,alt:'Alan Joseph • Product & growth'}

export const metadata = {
  metadataBase: new URL(process.env.SITE_ORIGIN || (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL) || 'https://alan-joseph-portrait-edition.esteemedhero8.chatgpt.site'),
  title, description,
  openGraph: {type:'website', siteName:'Alan Joseph', title, description, images:[image]},
  twitter: {card:'summary_large_image', title, description, images:[image]},
  robots: { index: false, follow: false },
  icons: { icon: {url:'/media/icons/aj-pixel.svg',type:'image/svg+xml',sizes:'any'} }
}

export const dynamic = "force-dynamic"
export default async function Layout({ children }) {
  let data = defaults
  if(ready)try{data=(await readSite()).content}catch{console.warn("Portfolio unavailable, rendering bundled content")}
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="font" href="/media/type/geist-latin-wght-normal.woff2" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" href="/media/type/trjn-davinci-italic.woff" type="font/woff" crossOrigin="anonymous" />
      </head>
      <body className="signature-edition"><CMSProvider value={data}><PublicChrome>{children}</PublicChrome></CMSProvider></body>
    </html>
  )
}

