import StarryNight from './StarryNight'

// Interface studies use a common viewBox so fine type stays sharp in the dialog.
// The dashboard and timetable use illustrative data, independent of any accounts.
function Screen({background, color='#181525',children}) {
  return <svg viewBox="0 0 800 460" fill={color} style={{background}} aria-hidden="true">
    {children}
  </svg>
}

function Workhub(){
  return <Screen background="#f7f6fe">
    <rect width="800" height="62" fill="white"/>
    <g fill="#7130ff" transform="translate(35 16) skewX(-24)">
      <rect width="9" height="28" rx="3"/><rect x="12" width="9" height="28" rx="3"/><rect x="24" width="9" height="28" rx="3"/>
    </g>
    <text x="68" y="41" fontSize="29" fontWeight="740" letterSpacing="-1.6">Workhub</text>
    <g fontSize="14" fontWeight="540">
      <rect x="278" y="14" width="108" height="34" rx="17" fill="#eeebff"/>
      <text x="302" y="36" fill="#6829eb">Overview</text><text x="412" y="36">Projects</text>
      <text x="498" y="36">Teams</text><text x="575" y="36">Reports</text>
      <circle cx="751" cy="31" r="18" fill="#231738"/><text x="751" y="36" textAnchor="middle" fill="#fff">W</text>
    </g>
    <text x="30" y="122" fontSize="40" fontWeight="610" letterSpacing="-2">Project overview</text>
    <rect x="634" y="89" width="136" height="38" rx="19" fill="#221e30"/>
    <text x="656" y="114" fontSize="15" fontWeight="500" fill="white">All teams　⌄</text>
    <rect x="30" y="153" width="433" height="277" rx="19" fill="#6c25f2"/>
    <g fill="white">
      <text x="55" y="193" fontSize="18">Active projects</text>
      <text x="52" y="260" fontSize="69" letterSpacing="-4.5" fontWeight="570">2,000+</text>
      <text x="436" y="191" textAnchor="end" fontSize="14">Weekly activity</text>
      {[45,78,66,82,63,88,104,86,118,95,115,143,130,149,164].map((v,i)=><rect key={i} x={56+i*25.5} y={385-v} width="17" height={v} rx="6" opacity={i===14?1:.32+i*.027}/>)}
      {['Mon','Tue','Wed','Thu','Fri'].map((v,i)=><text key={v} x={59+i*85} y="410" fontSize="13">{v}</text>)}
    </g>
    <rect x="478" y="153" width="292" height="277" rx="19" fill="white"/>
    <text x="501" y="193" fontSize="19" fontWeight="600">Departments</text>
    {['Executives','Billing','Accounts','Production','Installation','Customer feedback'].map((v,i)=><g key={v} transform={'translate(506 '+(226+i*34)+')'}>
      <circle r="6" fill={['#673eff','#ff8756','#f8c237','#5a93ff','#0ac994','#dc82e8'][i]}/>
      <text x="17" y="6" fontSize="16" fontWeight="470">{v}</text><path d="M222 4l9-9m-8 0h8v8" stroke="#9a98af" strokeWidth="1.5" fill="none"/>
    </g>)}
  </Screen>
}

function Stockflow(){
  const bars = [52,85,48,91,110,81,73,86,44,66,85,74,105,121,98,86,117,95,130,138,111,119,144,164]
  return <Screen background="#101715" color="#f0f7ed">
    <g transform="translate(26 17)" fill="#ceff71">
      <path d="M0 21 18 12 36 21 18 30Z" opacity=".5"/><path d="M0 14 18 5 36 14 18 23Z" opacity=".74"/><path d="M0 7 18-2 36 7 18 16Z"/>
    </g>
    <text x="70" y="41" fontSize="27" fontWeight="650" letterSpacing="-1.4">Stockflow</text>
    <text x="769" y="37" textAnchor="end" fill="#bbcbba" fontSize="15">Overview　　 Inventory　　 Purchase orders</text>
    <path d="M0 66H800" stroke="#354039"/>
    <text x="30" y="133" fontSize="46" fontWeight="530" letterSpacing="-2.5">Inventory</text>
    <rect x="626" y="98" width="144" height="39" rx="20" fill="#ceff71"/><text x="654" y="123" fill="#182011" fontWeight="580">All locations</text>
    <rect x="30" y="168" width="467" height="260" rx="18" fill="#1b2420"/>
    <text x="53" y="210" fontSize="21">Stock movement</text>
    <text x="467" y="209" fontSize="15" textAnchor="end" fill="#bbcbba">This month</text>
    {[255,290,325,360,395].map(y=><path key={y} d={'M54 '+y+'h419'} stroke="#37443a" strokeDasharray="4 4"/>)}
    {bars.map((v,i)=><rect key={i} x={55+i*17.5} y={395-v} width="11" height={v} rx="4" fill={i%2?'#c7fc76':'#7aaf72'}/>)}
    <rect x="513" y="168" width="257" height="260" rx="18" fill="#1b2420"/>
    <text x="537" y="210" fontSize="21">Reorder queue</text>
    {['Packaging','Fasteners','Components'].map((s,i)=><g key={s} transform={'translate(538 '+(254+i*58)+')'}>
      <text fontSize="16">{s}</text><rect y="14" width="204" height="8" fill="#3d4b44" rx="4"/>
      <rect y="14" width={[48,98,76][i]} height="8" fill={i?'#c7fc76':'#f99d54'} rx="4"/>
    </g>)}
  </Screen>
}

function Medicare(){
  return <Screen background="#f5fbff" color="#10334a">
    <path d="M41 12h13v12h12v13H54v12H41V37H29V24h12z" fill="#087eec"/>
    <text x="76" y="40" fontSize="28" fontWeight="700" letterSpacing="-1.5">Medicare</text>
    <text x="767" y="37" textAnchor="end">Appointments　　 Patients　　 Departments</text>
    <text x="30" y="119" fontSize="42" fontWeight="570" letterSpacing="-2.5">Weekly schedule</text>
    <rect x="616" y="84" width="154" height="40" rx="20" fill="#086dee"/><text x="642" y="110" fill="white">Outpatient　⌄</text>
    <rect x="30" y="154" width="740" height="278" rx="18" fill="white" stroke="#dee7f2"/>
    {['09:00','10:00','11:00','12:00'].map((v,i)=><g key={v}><path d={'M30 '+(208+i*56)+'H770'} stroke="#e5eaf1"/><text x="47" y={240+i*56} fontSize="15" fill="#628092">{v}</text></g>)}
    {['MON','TUE','WED','THU','FRI'].map((v,i)=><g key={v} transform={'translate('+(113+i*131)+' 0)'}>
      <path d="M0 154V432" stroke="#e5eaf1"/>
      <text x="17" y="188" fontSize="17" fontWeight="620">{v}　{14+i}</text>
      {[i%2?268:213, i%3?376:323].map((y,j)=><g key={y}>
        <rect x="5" y={y} width="121" height={j?47:92} rx="9" fill={['#cfe4ff','#bbf1e9','#e4dfff'][(i+j)%3]}/>
        <text x="15" y={y+27} fontSize="15" fontWeight="535">{j?'Follow-up':(i%2?'Consultation':'Check-up')}</text>
      </g>)}
    </g>)}
  </Screen>
}

function InternHub(){
  return <Screen background="#ffdb36" color="#151217">
    <text x="33" y="53" fontSize="29" fontWeight="800" letterSpacing="-1.8">✳ InternHub</text>
    <text x="758" y="50" textAnchor="end" fontWeight="560">For students　　 For mentors　　 Projects ↗</text>
    <path d="M34 80H766" stroke="#191310" strokeWidth="2"/>
    <g fontWeight="730" fontSize="79" letterSpacing="-5">
      <text x="30" y="182">Learn by</text><text x="30" y="253">solving real</text><text x="30" y="324">problems.</text>
    </g>
    <rect x="34" y="362" width="193" height="50" rx="25"/><text x="57" y="394" fill="#fff" fontSize="19">Find a project　↗</text>
    <g transform="translate(607 260) rotate(-14)">
      <rect x="-105" y="-128" width="210" height="264" rx="17" fill="#9760ff" stroke="#17151a" strokeWidth="3"/>
    </g>
    <g transform="translate(633 265) rotate(10)">
      <rect x="-105" y="-132" width="210" height="264" rx="17" fill="white" stroke="#17151a" strokeWidth="3"/>
      <rect x="-30" y="-115" width="60" height="10" rx="5"/>
      <path d="M0-111Q-66-176 7-181Q78-176 0-111" stroke="#121219" fill="none" strokeWidth="8"/>
      <circle r="70" cy="-10" fill="#ff8328"/>
      <path d="M-20-33v18M20-33v18M-35 0Q0 51 35 0" stroke="#111" strokeWidth="9" fill="none" strokeLinecap="round"/>
      <text y="103" textAnchor="middle" fontSize="25" fontWeight="700" letterSpacing="-1">Student ID</text>
    </g>
  </Screen>
}

function Fritter(){
  return <Screen background="#d8efba" color="#094632">
    <text x="34" y="55" fontSize="30" fontWeight="700" letterSpacing="-2">FritterAway</text>
    <text x="762" y="50" textAnchor="end">Drop-off points　　 Data safety　　 Recycling</text>
    <g fontFamily="Georgia,serif" fontSize="81" letterSpacing="-4">
      <text x="35" y="192">New life for</text><text x="35" y="278" fontStyle="italic">old tech.</text>
    </g>
    <rect x="40" y="340" width="220" height="50" rx="25"/><text x="67" y="372" fill="white" fontWeight="520" fontSize="18">Find a drop-off　↗</text>
    <g transform="translate(597 239) rotate(-9)" stroke="#123c2a" strokeWidth="4" strokeLinejoin="round">
      <path d="M-87-110H95l55 22V84l-52 33H-87Z" fill="#b2b499"/>
      <rect x="-117" y="-110" width="220" height="226" rx="14" fill="#f9f7de"/>
      <rect x="-98" y="-90" width="182" height="135" rx="19"/>
      <path d="M-8 10v-26m0 13Q-9-66 48-63Q55-5-8-3Zm0 0Q-69 4-59-47Q-7-47-8-3Z" fill="#b0f172" stroke="#b0f172" strokeWidth="6"/>
      <path d="M-12 80h87" strokeWidth="9"/><circle cx="-85" cy="80" r="7" fill="#fe8436"/>
      <path d="M-117 124H96l24 42H-173Z" fill="#fffbe6"/><path d="M-124 144H85" strokeWidth="20" strokeDasharray="11 5"/>
    </g>
  </Screen>
}

const previews={workhub:Workhub,stockflow:Stockflow,medicare:Medicare,internhub:InternHub,fritter:Fritter}
export default function LabScreen({id,interactive=false}){
  const Preview = previews[id]
  if(Preview)return <Preview interactive={interactive}/>
  if(id==='night')return interactive ? <StarryNight preview/> :
    <span className="lab-night"><img src="/media/art/starry-night.webp" alt="" loading="lazy"/><span className="serif">Starry Night</span></span>
  return <span className="lab-play">
    {[1,5,7,0,3,6].map(i=><img src={'/media/alan/'+i+(i?'.jpeg':'.webp')} loading="lazy" alt="" key={i}/>)}
    <span>Play<span>.</span></span>
  </span>
}
