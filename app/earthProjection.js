// Latitude scan lines derived from VTK's vtkEarthSource. See public/vtk-license.txt.
import continents from './continents.json'

const rad = Math.PI / 180
const clamp = n => Math.max(0, Math.min(1, n))
const lerp = (a,b,t) => a + (b-a)*t
export function ease(start, end, value) {
  const t = clamp((value-start)/(end-start))
  return t*t*(3-2*t)
}

// Camera keyframes: scroll fraction, longitude, latitude and roll in degrees.
// Rotate from east Asia toward India, then west over the Indian Ocean and back.
const poses = [
  [0, 115, 12, 8],
  [.45, 91, 18, 4],
  [1, 78, 18, 0]
]
function angle(i, axis, t) {
  const a = poses[Math.max(0,i-1)], b = poses[i]
  const c = poses[i+1], d = poses[Math.min(i+2,poses.length-1)]
  const dt = c[0]-b[0]
  const m = i === 0 ? 0 : dt*(c[axis]-a[axis])/(c[0]-a[0])
  const n = i === poses.length-2 ? 0 : dt*(d[axis]-b[axis])/(d[0]-b[0])
  return rad*(lerp(b[axis],c[axis],t*t*(3-2*t)) + t*(1-t)*((1-t)*m-t*n))
}

function camera(p) {
  let i=0
  while (i < poses.length-2 && p > poses[i+1][0]) i++
  const t = clamp((p-poses[i][0])/(poses[i+1][0]-poses[i][0]))
  const lon = angle(i,1,t), lat = angle(i,2,t), roll = angle(i,3,t)
  const sl = Math.sin(lon), cl = Math.cos(lon)
  const sp = Math.sin(lat), cp = Math.cos(lat)
  const sr = Math.sin(roll), cr = Math.cos(roll)
  // Rows are the right, down and forward axes of the orthographic camera.
  return [
    -sl*cr-cl*sp*sr, cl*cr-sl*sp*sr, cp*sr,
    -sl*sr+cl*sp*cr, cl*sr+sl*sp*cr, -cp*cr,
    cl*cp, sl*cp, sp
  ]
}

function point(lon, lat) {
  const c = Math.cos(lat*rad)
  return [c*Math.cos(lon*rad),c*Math.sin(lon*rad),Math.sin(lat*rad)]
}
const india = point(79.5,22.8)

function project([x,y,z],m,cx,cy,r) {
  return {
    x:cx+r*(m[0]*x+m[1]*y+m[2]*z),
    y:cy+r*(m[3]*x+m[4]*y+m[5]*z)
  }
}

export function sceneAt(progress, w, h) {
  const p = clamp(progress)
  const m = camera(p)
  const cx = w/2
  const r = Math.min(w,h)*lerp(.389,.426,ease(0,.75,p))
  const cy = h/2
  return {m,cx,cy,r,clip:r,
    india:project(india,m,cx,cy,r), labelOpacity:ease(.1,.35,p), text:1
  }
}

let land
function landTable() {
  if (land) return land
  land = new Uint8Array(720*360)
  continents.forEach((row,y)=>{
    for(let i=0;i<row.length;i+=2) land.fill(1,y*720+row[i],y*720+row[i+1])
  })
  return land
}

// Invert the camera for each point on the visible hemisphere.
function sample(earth,m,x,y) {
  const z = Math.sqrt(Math.max(0,1-x*x-y*y))
  const a = m[0]*x+m[3]*y+m[6]*z
  const b = m[1]*x+m[4]*y+m[7]*z
  const c = m[2]*x+m[5]*y+m[8]*z
  const col = Math.min(719,(360+Math.atan2(b,a)*(360/Math.PI))|0)
  const row = Math.min(359,(180-Math.asin(Math.min(1,Math.max(-1,c)))*(360/Math.PI))|0)
  return earth[720*row+col]
}

// Softly shaded atlas using the original geographic data and a finer color field.
export function makeRenderer(canvas,w,h) {
  const earth=landTable()
  const scale=Math.min(1,440/Math.max(w,h))
  const cols=Math.max(1,Math.round(w*scale)), rows=Math.max(1,Math.round(h*scale))
  canvas.width=cols;canvas.height=rows
  const ctx=canvas.getContext('2d')
  const frame=ctx.createImageData(cols,rows)
  const rgba=frame.data
  return ({cx,cy,r,m})=>{
    let i=0
    for(let j=0;j<rows;j++){
      const y=((j+.5)/scale-cy)/r
      for(let k=0;k<cols;k++,i+=4){
        const x=((k+.5)/scale-cx)/r
        const rr=x*x+y*y
        if(rr>=1){rgba[i+3]=0;continue}
        const z=Math.sqrt(1-rr)
        const terrain=sample(earth,m,x,y)
        const light=clamp(.32+.57*z-.23*x-.27*y)
        const edge=clamp((1-Math.sqrt(rr))*r*scale)
        const rim=Math.pow(1-z,5)*.24
        const shade=terrain ? [120+119*light,133+104*light,218+30*light] : [29+41*light,44+66*light,135+93*light]
        rgba[i]=shade[0]+rim*100
        rgba[i+1]=shade[1]+rim*105
        rgba[i+2]=shade[2]+rim*30
        rgba[i+3]=255*edge
      }
    }
    ctx.putImageData(frame,0,0)
  }
}
