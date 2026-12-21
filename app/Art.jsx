// Editorial illustrations, shared by the project grid, gallery and detail dialogs.
const colors={
  olive:['#d8ff72','#193724'], spice:['#a22d15','#ffbf7a'], blue:['#1436ab','#effbff'],
  lilac:['#e2d8ff','#602ab1'], black:['#141516','#e5e6ea'], clay:['#f3dfca','#8a3c29'],
  cyan:['#bbf3ee','#124444'], banana:['#ffdb36','#311923'], purple:['#4319e3','#ffffff'],
  flame:['#ff5c32','#381226'], ice:['#d3ebff','#1646ca'], forest:['#093e32','#d4fc8a'], pink:['#ffacd6','#731d48']
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))

function Mark({style}){
  const icons={
    boxes:<g fill="currentColor">{[0,1,2].map(i=><path key={i} d="M12 33 50 14l38 19-38 19z" transform={'translate(0 '+(i*17-3)+')'} opacity={1-i*.22}/>)}</g>,
    flora:<g>{repeat(8,i=><path key={i} transform={'rotate('+i*45+' 50 50)'} d="M50 49Q22 32 50 4Q73 25 50 49Z"/>)}</g>,
    bolt:<path d="M51 6H81L54 41H78L24 97L42 56H20Z"/>,
    ballot:<g fill="none" stroke="currentColor" strokeWidth="8"><path d="M80 46v38H14V18H55"/><path d="M29 40 48 59 91 10"/></g>,
    orb:<g fill="none" stroke="currentColor" strokeWidth="2.5">{repeat(9,i=><ellipse key={i} cx="50" cy="50" rx="22" ry="45" transform={'rotate('+i*20+' 50 50)'}/>)}</g>,
    arch:<g fill="none" stroke="currentColor" strokeWidth="4">{repeat(5,i=><path key={i} d={'M'+(12+i*8)+' 88V45a'+(38-i*8)+' '+(38-i*8)+' 0 1 1 '+(76-i*16)+' 0V88'}/>)}</g>,
    cross:<path d="M35 7h30v28h28v30H65v28H35V65H7V35h28Z"/>,
    flower:<g>{repeat(12,i=><rect key={i} x="44" y="3" width="12" height="35" rx="6" transform={'rotate('+i*30+' 50 50)'}/>)}</g>,
    spark:<path d="M50 0Q49 50 100 50Q49 50 50 100Q49 50 0 50Q49 50 50 0Z"/>,
    ribbon:<g fill="none" stroke="currentColor" strokeWidth="4">{repeat(10,i=><rect key={i} x="20" y="20" width="60" height="60" rx="6" transform={'rotate('+i*9+' 50 50)'}/>)}</g>,
    rise:<g>{repeat(4,i=><rect key={i} x={9+i*21} y={69-i*20} width="17" height={21+i*20} rx="3"/>)}</g>
  }
  return <svg viewBox="0 0 100 100" fill="currentColor">{icons[style]}</svg>
}

function Workhub(){
  return <div className="hub-panel">
    <div className="hub-top"><b><i/>Workhub</b><span>Operations</span></div>
    <div className="hub-content">
      <div><small>Concurrent projects</small><strong>2,000+</strong><span>Across 6 departments</span></div>
      <ul>{['Executives','Billing','Accounts','Production','Installation','Customer feedback'].map((t,i)=><li key={t}><i style={{background:['#643eff','#fc8751','#f6bd46','#4182ff','#00b98e','#d075e6'][i]}}/>{t}</li>)}</ul>
    </div>
  </div>
}

function Feature({id}){
  if(id==='workhub')return <Workhub/>
  if(id==='funfee')return <>
    <div className="festival-sun"><Mark style="flower"/></div>
    <div className="festival-star"><Mark style="spark"/></div>
    <div className="fun-type"><b>funfee</b><strong>18,000+</strong><small>followers in 3 weeks</small></div>
  </>
  return <div className="wealth">
    <b>Livelong <em>Wealth</em></b>
    <div className="columns"><div>₹1.8 Cr</div><div>₹5 Cr</div></div>
    <div className="scale"><span>Start</span><span>Four months later</span></div>
  </div>
}

export function Art({item}){
  if(item.src)return <img alt="" draggable={false} src={item.src} loading="lazy"/>
  if(item.logo||item.id==='filmy-scape'||item.id==='incial'){
    const logo = item.logo || (item.id==='incial' ? '/media/brands/incial.png' : '/media/brands/filmy-scape.png')
    return <div className={'print brand-art brand-art--'+item.id} aria-hidden="true">
      <img src={logo} alt="" draggable={false}/>
    </div>
  }
  const [bg,ink]=colors[item.palette]||['#f3f5ff','#3547cc']
  return <div aria-hidden="true" className={'print '+(item.style||item.id)} style={{'--field':bg,'--color':ink}}>
    {item.style ? <div className="mark">
      {item.style!=='word'&&<Mark style={item.style}/>}
      <b style={{'--size':Math.min(item.style==='word'?27:12,130/item.mark.length)+'cqw'}}>{item.mark}</b>
    </div>: (['workhub','funfee','livelong'].includes(item.id)?<Feature id={item.id}/>:<div className="mark"><b>{item.title}</b></div>)}
  </div>
}
