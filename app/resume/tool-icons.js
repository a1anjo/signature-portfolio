// Locally hosted brand marks; keep CMS text as the single source of truth.
// Match names case-insensitively, including common aliases and punctuation.
const brands={
  java:'java',spring:'spring',springboot:'spring',
  javascript:'javascript',js:'javascript',react:'react',reactjs:'react',
  next:'nextjs',nextjs:'nextjs',python:'python',c:'c','c++':'cplusplus',cpp:'cplusplus',
  html:'html5',html5:'html5',css:'css3',css3:'css3',
  bootstrap:'bootstrap',tailwind:'tailwindcss',tailwindcss:'tailwindcss',
  node:'nodejs',nodejs:'nodejs',mysql:'mysql',postgres:'postgresql',postgresql:'postgresql',
  mongodb:'mongodb',firebase:'firebase',postman:'postman',
  figma:'figma',adobephotoshop:'photoshop',photoshop:'photoshop',
  adobepremierepro:'premierepro',premierepro:'premierepro',premiere:'premierepro',
  canva:'canva',meta:'meta',metaads:'meta',metaadsmanager:'meta',metabusinesssuite:'meta',
  googlebusinessprofile:'googlemybusiness',googlemybusiness:'googlemybusiness',
  git:'git',github:'github',vercel:'vercel',netlify:'netlify',hostinger:'hostinger',
  shopify:'shopify',googleappsscript:'googleappsscript',appsscript:'googleappsscript',
  notion:'notion',microsoftoffice:'microsoft',microsoft365:'microsoft',office365:'microsoft'
}
export function toolKey(label){return String(label).trim().toLowerCase().replace(/[\s.\-_/]/g,'')}
export function toolLogo(label){const icon=brands[toolKey(label)];return icon?'/media/tools/'+icon+'.svg':null}
