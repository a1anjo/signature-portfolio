'use client'
import {useCMS} from '../cms-context'
import {localAllowed} from '../cms-data'
import {Braces,PanelsTopLeft,Clapperboard,Search,MessagesSquare} from 'lucide-react'
import {toolKey,toolLogo} from './tool-icons'
function Entry({entry:e,c}) {
 return <article className="resume-entry">
   <div className="entry-heading">
     <div className="entry-identity">{e.logo&&<img className="entry-logo" src={e.logo} alt=""/>}<div><h3>{e.title}</h3>{e.subtitle&&<p className="entry-subtitle">{e.subtitle}</p>}</div></div>
     {e.period&&<p className="entry-period">{e.period}</p>}
   </div>
   {e.body&&<div className="entry-description">{e.bullets?<ul>{e.body.split('\n').filter(Boolean).map((line,i)=><li key={i}>{line}</li>)}</ul>:<p>{e.body}</p>}</div>}
   {e.project&&localAllowed(c,'/#work/'+e.project)&&<a className="entry-link" href={'/#work/'+e.project}>View case study</a>}
 </article>
}
const skillSymbols={restapis:Braces,restapi:Braces,uiuxdesign:PanelsTopLeft,uiux:PanelsTopLeft,videoediting:Clapperboard,seo:Search,socialmediamanagement:MessagesSquare}
function ToolBadge({label}){
 const logo=toolLogo(label),Symbol=skillSymbols[toolKey(label)]
 return <span className="resume-tool-badge">
  {logo?<img className="resume-tool-logo" src={logo} width="18" height="18" alt="" loading="lazy" decoding="async"/>:Symbol?<Symbol className="resume-tool-symbol" size={17} strokeWidth={1.65} aria-hidden="true"/>:null}
  {label}
 </span>
}
function Tools({entries}){
 return <div className="resume-tool-groups">{entries.map((entry,i)=><div key={i}>
   <h3>{entry.title}</h3>
   <div className="resume-tool-tags">{entry.body.split(/ · |, |\n/).map(label=>label.trim()).filter(Boolean).map((label,j)=><ToolBadge key={j} label={label}/>)}</div>
 </div>)}</div>
}
export default function ResumeContent(){
 const c=useCMS(),r=c.resume,n=c.navigation,sections=r.sections.filter(s=>s.visible)
 return <main className="resume-page cv-digital">
  <header className="resume-hero">
   <div className="resume-shell">
    <div className="resume-hero-top"><a className="resume-back" href="/">Back to portfolio</a><p className="resume-location">{r.location}</p></div>
    <div className="resume-intro">
     <p className="resume-kicker">{r.kicker}</p><h1>{r.name}<span>.</span></h1><p className="resume-position">{r.position}</p>
     <div className="resume-actions">
      {n.resumePdf&&<a className="resume-download" href={n.resumePdf} download><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6" strokeLinecap="round" strokeLinejoin="round"/></svg>Download PDF</a>}
      <a href={'mailto:'+n.email}>Email</a><a href={n.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={n.github} target="_blank" rel="noreferrer">GitHub</a>
     </div>
    </div>
   </div>
  </header>
  <div className="resume-shell resume-body">
   <aside className="resume-sidebar"><nav aria-label="Résumé sections">{r.aboutVisible&&<a href="#about-title">About</a>}{sections.map(s=><a key={s.id} href={'#'+s.id}>{s.label}</a>)}</nav></aside>
   <div className="resume-content">
    {r.aboutVisible&&<section className="resume-section resume-about" aria-labelledby="about-title"><h2 id="about-title">{r.aboutTitle}</h2><p className="resume-summary">{r.summary}</p>{r.metricsVisible&&<dl className="resume-metrics">{r.metrics.map((m,i)=><div key={i}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>}</section>}
    {sections.map(s=><section className="resume-section" aria-labelledby={s.id} key={s.id}>
     <h2 id={s.id}>{s.title}</h2>
     {s.id==='tools-title'?<Tools entries={s.entries}/>:s.id==='skills-title'||s.id==='interests-title'?<div className="resume-skills">{s.entries.map((e,i)=><div key={i}><h3>{e.title}</h3><p>{e.body}</p></div>)}</div>:<div>{s.entries.map((e,i)=><Entry entry={e} c={c} key={i}/>)}</div>}
    </section>)}
    <div className="resume-end"><a href="/">Back to portfolio</a>{n.resumePdf&&<a href={n.resumePdf} download>Download PDF</a>}</div>
   </div>
  </div>
 </main>
}
