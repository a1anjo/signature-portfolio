'use client'
import {usePathname} from 'next/navigation'
import {useCMS} from './cms-context'
import {pageVisibility} from './cms-data'
import Navigation from './Navigation'
import {PageWash} from './shared'
export default function PublicChrome({children}) {
  const path=usePathname()?.replace(/\/$/,'')||'/'
  const admin=path.startsWith('/admin')
  const c=useCMS()
  if(pageVisibility[path]&&!c.pages[pageVisibility[path]])return <main style={{padding:'12vw'}}>This page is currently offline. <a href='/'>Home</a></main>
  return <>{!admin&&<Navigation/>}{children}{!admin&&<PageWash/>}</>
}
