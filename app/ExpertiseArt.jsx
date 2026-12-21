// The sticker artwork is inline so its moving pieces keep crisp outlines at every size.
const ink = '#170923'
const paper = '#fffaff'
const lilac = '#dfc6ff'
const violet = 'var(--violet)'

function Target(){
  return <>
    <circle cx="44" cy="58" r="36" fill={lilac}/>
    <circle cx="40" cy="55" r="36" fill={violet}/>
    <g stroke={paper} strokeWidth="3.3">
      <circle cx="40" cy="55" r="28" fill="none"/>
      <circle cx="40" cy="55" r="18" fill="none"/>
      <circle cx="40" cy="55" r="7" fill={paper}/>
    </g>
    <g className="dart">
      <path d="M40 55 65 32 65 21 85 4 85 16 98 16 77 36 68 36 45 58Z" fill={lilac}/>
      <path d="M65 32 85 16H98L77 36H68Z" fill={paper}/>
      <path d="M65 32V21L85 4V16Z" fill={violet}/>
      <path d="M41 55 71 27" fill="none"/>
    </g>
    <path d="m15 6 3 8m-14 2 7 4m65 56 8 4m-16 5 4 8" strokeWidth="4"/>
  </>
}
function BrandBlock(){
  return <g className="brand-block">
    <path d="M7 25 60 9 94 30 92 78 40 94 7 74Z" fill={ink}/>
    <path d="M8 24 57 10 91 29 41 44Z" fill={paper}/>
    <path d="M8 24 41 44 41 93 8 73Z" fill={lilac}/>
    <path d="M41 44 91 29 91 78 41 93Z" fill={violet}/>
    <path d="M27 25 51 18 70 28 46 35Z" fill={violet} stroke="none"/>
    <g stroke="none" transform="matrix(1 -.3 0 1 49 48)" fill={paper}>
      <path fillRule="evenodd" d="M1 2H20Q32 2 32 11Q32 17 26 19Q34 21 34 28Q34 38 20 38H1ZM12 10V16H18Q22 16 22 13T18 10ZM12 23V30H19Q23 30 23 26.5T19 23Z"/>
    </g>
    <path d="M15 38 33 49V56L28 53V74L33 77V84L15 73V66L20 69V48L15 45Z" stroke="none" fill={ink}/>
  </g>
}
function Web(){
  return <g transform="rotate(5 50 50)">
    <rect x="10" y="17" width="85" height="64" rx="6" fill={ink}/>
    <rect x="6" y="13" width="85" height="64" rx="6" fill={paper}/>
    <path d="M6 27V19Q6 13 12 13H85Q91 13 91 19V27Z" fill={lilac}/>
    {[14,21,28].map(x=><circle key={x} cx={x} cy="20" r="2" fill={ink} stroke="none"/>)}
    <g className="web-card">
      <rect x="15" y="36" width="34" height="31" rx="2" fill={violet}/>
      <path d="M59 38H81M59 45H78M59 52H72"/>
      <rect x="59" y="61" width="22" height="6" rx="3" fill={violet} stroke="none"/>
      <path d="M32 40Q33 50 44 51Q33 52 32 63Q31 52 20 51Q31 50 32 40Z" stroke="none" fill={paper}/>
    </g>
    <path className="web-cursor" d="M39 55 70 70 58 73 65 87 56 92 49 78 40 86Z" fill={lilac} strokeWidth="3.5"/>
  </g>
}
function Code(){
  return <g transform="rotate(-10 50 50)">
    <path d="M6 74 17 22Q18 16 23 16H89Q95 16 94 22L83 74Z" fill={lilac}/>
    <path d="M15 66 24 24H86L77 66Z" fill={violet}/>
    <path d="M6 74H83L95 83Q95 89 89 89H19Q16 89 13 86L5 79Z" fill={ink}/>
    <path d="M6 74H83L95 83H18Z" fill={paper}/>
    <g strokeWidth="5" stroke={paper} fill="none">
      <path d="m41 36-13 9 9 8m29-17 9 9-12 8"/>
      <path className="code-slash" d="M58 32 46 58"/>
    </g>
    <path d="M13 4Q13 15 25 16Q13 17 12 28Q11 17 1 16Q12 14 13 4Z" fill={paper}/>
  </g>
}
function Film(){
  return <g transform="rotate(-5 50 50)">
    <rect x="11" y="36" width="80" height="55" rx="5" fill={ink}/>
    <rect x="8" y="33" width="80" height="55" rx="5" fill={violet}/>
    <path d="M8 47H88" fill="none"/>
    <path d="M39 54 63 66 39 79Z" fill={paper}/>
    <g fill={lilac}>
      <path d="M8 47V34H88V47Z"/>
      <path d="M19 34 27 47H40L32 34ZM45 34 53 47H66L58 34ZM71 34 79 47H88V40L84 34Z" fill={ink} stroke="none"/>
    </g>
    <g className="clapper">
      <rect x="8" y="20" width="80" height="14" rx="2" fill={paper}/>
      <path d="M19 34 27 20H40L32 34ZM45 34 53 20H66L58 34ZM71 34 79 20H88V28L84 34Z" fill={ink} stroke="none"/>
    </g>
    <circle cx="14" cy="40" r="2.3" fill={ink} stroke="none"/>
  </g>
}
function Megaphone(){
  return <g transform="rotate(-14 50 50)">
    <path d="M16 52H33Q42 61 37 70L46 83Q48 88 42 89H30L21 64Z" fill={lilac}/>
    <path d="M14 35A13 14 0 0 0 14 63H32Q51 63 66 80V17Q50 35 32 35Z" fill={violet}/>
    <path d="M14 35A13 14 0 0 0 14 63H28V35Z" fill={paper}/>
    <path d="M16 42V56M22 42V56M34 41Q44 41 50 37" fill="none"/>
    <ellipse cx="65" cy="48.5" rx="12" ry="32" fill={paper}/>
    <path d="M54 39Q70 39 70 49Q70 59 54 59Z" fill={lilac}/>
    <path className="sound-rays" d="m82 30 9-7m-7 22h12M84 61l10 6" strokeWidth="5" fill="none"/>
  </g>
}
function Cog({x,y,r,reverse=false}){
  const outline = Array.from({length:9},(_,n)=>[[-.48,27],[-.27,27],[-.23,35],[.23,35],[.27,27]].map(([a,d])=>{
    const angle = (n+a)*2*Math.PI/9
    return [Math.cos(angle)*d,Math.sin(angle)*d].join(',')
  }).join(' ')).join(' ')
  return <g transform={'translate(' + x + ' ' + y + ') scale(' + r + ')'}>
    <g className={reverse?'cog reverse':'cog'}>
      <polygon points={outline} fill={reverse?lilac:violet} strokeWidth={3/r}/>
      <circle r="16" fill={paper} strokeWidth={3/r}/>
      <circle r="7" fill={reverse?violet:lilac}/>
    </g>
  </g>
}
function Operations(){
  return <>
    <Cog x={36} y={61} r={.96}/>
    <Cog x={77} y={26} r={.64} reverse/>
    <path fill="none" d="M6 32Q16 11 44 10L35 4M44 10 36 18M94 57Q91 77 72 87L83 88M72 87 72 77" strokeWidth="4"/>
  </>
}

const icons = [Target, BrandBlock, Web, Code, Film, Megaphone, Operations]
export default function ExpertiseArt({index}){
  const Artwork = icons[index]
  return <svg viewBox="0 0 100 100" fill="none" stroke={ink} strokeWidth="3"
    strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" focusable="false">
    <Artwork/>
  </svg>
}
