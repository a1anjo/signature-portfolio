'use client'
import Hero from './Hero'
import Expertise from './Expertise'
import Lab from './Lab'
import Work from './Work'
import { Community, SmallTalk, Footer } from './Sections'
import {useCMS} from './cms-context'
export default function HomeContent(){
  const {sections:s}=useCMS()
  return <main id={s.hero?undefined:"home"}>{s.hero&&<Hero/>}{(s.story||s.selectedWork)&&<Work/>}{s.expertise&&<Expertise/>}{s.lab&&<Lab/>}{s.beyond&&<Community/>}{s.faq&&<SmallTalk/>}{s.footer&&<Footer/>}</main>
}
