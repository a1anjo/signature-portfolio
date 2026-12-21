 'use client'
import {useEffect,useRef} from 'react'
const strokes = ["M 32 196 C 74 193 105 155 138 104 C 165 62 192 23 205 28 C 217 37 202 111 202 160 C 202 200 218 205 243 165 C 262 128 294 47 288 35 C 279 15 251 91 246 148 C 241 194 253 197 274 169 C 291 139 314 125 327 137 C 341 151 318 185 304 185 C 285 184 292 153 311 145 C 326 137 338 141 345 133 C 335 160 332 183 343 185 C 359 187 381 153 388 139 C 396 123 393 157 390 181 C 414 142 436 130 447 141 C 456 155 434 179 447 185 C 461 193 480 175 495 155", "M 111 151 C 154 142 188 135 229 137", "M 520 90 C 562 47 599 30 648 26 C 679 23 702 28 690 34 C 663 29 629 40 620 63 C 608 89 608 133 598 170 C 585 221 551 238 532 215 C 515 195 537 174 562 178 C 581 181 590 190 596 184 C 618 174 637 141 649 140 C 666 137 673 152 665 169 C 658 186 639 190 632 176 C 623 155 646 138 663 145 C 690 160 702 145 716 130 C 713 143 710 153 720 163 C 735 177 717 198 698 185 C 692 177 697 170 712 165 C 735 155 746 152 759 141 C 779 123 796 143 784 155 C 776 163 755 164 754 163 C 753 189 779 195 808 166 C 826 148 834 125 832 131 C 826 165 817 200 809 231 C 801 263 778 256 784 236 C 791 216 812 188 840 151 C 855 133 874 135 877 151 C 880 169 858 183 837 180 C 851 186 870 185 890 166 C 912 141 950 38 939 40 C 923 39 901 102 895 145 C 890 168 891 180 892 184 C 907 154 929 132 944 141 C 955 150 938 176 947 183 C 958 188 975 178 992 161", "M 992 161 C 1014 137 1039 111 1045 95 C 1050 74 1031 89 1016 110 C 991 148 980 179 1003 187 C 1038 201 1087 174 1093 150 C 1098 130 1066 154 1052 174 C 1028 204 970 219 892 227 C 724 239 527 217 378 223 C 271 226 160 245 91 259"]
const durations = [1.14,.24,1.28,.60]
const delays = [0,1.14,1.38,2.66]
export default function SignatureMark({className='', replay=0, decorative=false}){
  const mark=useRef(null)
  useEffect(()=>{
    const el=mark.current, reduced=matchMedia('(prefers-reduced-motion: reduce)')
    el.dataset.draw='false'
    if(reduced.matches){el.dataset.draw='done';return}
    let frame=0
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      frame=requestAnimationFrame(()=>{el.dataset.draw='true'})
    },{threshold:.25})
    observer.observe(el)
    return()=>{observer.disconnect();cancelAnimationFrame(frame)}
  },[replay])
  return <svg ref={mark} className={'ink-signature '+className} viewBox="0 0 1120 280" aria-hidden={decorative || undefined}
    role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : 'Alan Joseph'}>
    {strokes.map((d,i)=><path key={i} d={d} className={i===3?'ink-flourish':''} pathLength="1"
      style={{'--pen-time':durations[i]+'s','--pen-delay':delays[i]+'s'}}/>)}
  </svg>
}
