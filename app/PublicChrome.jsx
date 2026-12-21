'use client'
import {usePathname} from 'next/navigation'
import Navigation from './Navigation'
import {PageWash} from './shared'
export default function PublicChrome({children}) {
  const admin=usePathname()?.startsWith('/admin')
  return <>{!admin&&<Navigation/>}{children}{!admin&&<PageWash/>}</>
}
