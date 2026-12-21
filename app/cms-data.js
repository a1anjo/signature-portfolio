import {features,projects,photos,wall,filmyScape} from './portfolio.js'

const story=[
  'Somewhere between writing code and marketing college events, I realised I loved building things just as much as getting people excited about them.',
  "That curiosity led me to co-found Incial. I'm still following it."
]

const slides = [
  {id:'workhub',name:'Workhub',verb:'build',noun:'tools',who:'teams',ending:'use every day.',tags:'Product · SaaS · Engineering',result:'One workspace for 2,000+ projects across six departments.'},
  {id:'funfee',name:'Funfee',verb:'market',noun:'places',who:'people',ending:'talk about.',tags:'Growth · Launch · Social',result:'18,000+ followers in the first three weeks.'},
  {id:'kottayam',name:'Kottayam',verb:'create',noun:'stories',who:'people',ending:'want to share.',tags:'Public relations · Content',result:'A voter awareness campaign for Kottayam District Collectorate.'},
  {id:'miraco',name:'Miraco',verb:'design',noun:'brands',who:'people',ending:'remember.',tags:'Brand identity · E-commerce',result:'A new digital identity and an online store for a traditional spice business.'},
  {id:'incial',name:'Incial',verb:'lead',noun:'teams',who:'from',ending:'idea to launch.',tags:'Leadership · Operations · Strategy',result:'Helped build a 30-person team across 70+ client engagements.'},
  {id:'filmy-scape',name:'Filmy Scape',verb:'share',noun:'films',who:'worth',ending:'staying up for.',tags:'Cinema · Community · Curation',result:'Managed a film community of 10,000+ followers.'}
]
const skills = [
  ['Product', 'strategy', 'I shaped Workhub around how six teams hand projects over to each other.'],
  ['Brand', 'identity', 'I gave Miraco a new look for its first online spice shop.'],
  ['Web', 'design', 'I led the design of Blaupunkt EV’s website, from the first brief to launch.'],
  ['Development', '', 'I co-built Stockflow to track inventory and automate reorders.'],
  ['Content', 'creation', 'I shared film picks with 10,000+ fellow movie lovers at Filmy Scape.'],
  ['Growth', 'marketing', 'My launch campaign helped Funfee gain 18,000 followers in three weeks.'],
  ['Business', 'operations', 'At Incial, I helped a team of 30 take projects from client brief to delivery.']
]

const websites = {
  workhub: 'https://getworkhub.in/',
  stockflow: '',
  medicare: '',
  internhub: 'https://intern-hub-sable.vercel.app/',
  fritter: '',
  play: '/play/',
  night: ''
}

const product = (id, caption, note) => {
  const item = [...features, ...projects].find(entry => entry.id === id)
  return {id, title:item.title, kind:'Product', caption, note, body:item.body}
}

const entries = [
  product('workhub', 'Project handoffs', 'One workspace for six departments.'),
  product('stockflow', 'Inventory tracking', 'Track stock and automate reorders.'),
  product('medicare', 'Clinical scheduling', 'Plan a day of patient visits.'),
  product('internhub', 'Student mentorship', 'Connect students with startup mentors.'),
  {id:'fritter', title:'FritterAway', kind:'Concept', caption:'E-waste collection',
    note:'Find a home for old electronics.',
    body:'I explored how to connect people clearing out old electronics with licensed buyers. The idea was to show nearby drop-off points and where to get personal data wiped before handing over a device.'},
  {id:'play', title:'Play', kind:'Tech', caption:'Infinite gallery',
    note:'Explore a gallery with no edges.',
    body:'I wanted flipping through my work to feel like moving photos around a table. Drag the gallery in any direction and let go. The images coast to a stop, wrapping around as you move.'},
  {id:'night', title:'Starry Night', kind:'Experiment', caption:'Painting with code',
    note:'Draw a sky with moving lines of code.',
    body:'I turned one of my favourite paintings into a sky made of JavaScript. The letters drift in opposite directions. Move your pointer or finger over them to bring out the yellow.'}
]

const impact = [
  ['District Collectorate, Kottayam', 'Social media planning, public relations and election awareness campaigns.','kottayam'],
  ['Livelong Wealth Pala', 'Regional brand positioning and financial awareness campaigns; business traction grew from ₹1.8 crore to ₹5 crore in four months.','livelong'],
  ['Blaupunkt', 'Requirements discovery, UX/UI direction and web project execution for the electric vehicle website.','blaupunkt'],
  ['Funfee', 'Pre-launch and launch content strategy; 18,000+ social media followers in three weeks.','funfee'],
  ['Miraco', 'Digital brand identity and a full-stack direct-to-consumer store for an offline spices business.','miraco'],
  ['Homescapes', 'Digital brand identity and an e-commerce platform for a home décor retailer.','homescapes'],
  ['DataLabs Corporation', 'Brand identity and digital presence for a U.S.-based AI enterprise.','datalabs'],
  ['InternHub', 'An EdTech platform connecting engineering students with real-world industry challenges and startup mentorship.','internhub']
]
const products = [
  ['Workhub','Operations management SaaS used by multiple commercial clients; an enterprise deployment manages 2,000+ concurrent projects across six departments.','workhub'],
  ['Stockflow','Inventory management SaaS for real-time stock movements, automated reordering and reducing manual reconciliation errors.','stockflow'],
  ['Medicare','Hospital management platform designed around patient workflows, scheduling and operational efficiency.','medicare']
]
const resumeSkills = [
  ['Product & project management', 'SaaS product ownership, product roadmapping, BRD/PRD, agile team coordination, stakeholder management, workflow automation'],
  ['Business & operations', 'Go-to-market strategy, business development, client acquisition, commercial pricing, proposals, public relations, agency operations'],
  ['Marketing & brand growth', 'Brand positioning, brand identity, Meta Ads Manager, Meta Business Suite, social media and content strategy, D2C e-commerce, Google Business Profile'],
  ['Engineering', 'Java, Spring Boot, Python, C, JavaScript, React.js, Next.js, HTML5, CSS3, Bootstrap, MySQL, REST APIs'],
  ['Design & tools', 'Figma, Photoshop, Premiere Pro, Shopify, Git, GitHub, Google Apps Script, Netlify, Hostinger, Notion, Microsoft Office'],
  ['Languages', 'Malayalam (native), English (professional), Hindi (conversational)']
]
const resumeSections = [
  ['experience-title','Experience'],
  ['impact-title','Client work'],
  ['products-title','Products'],
  ['skills-title','Core strengths'],
  ['early-title','Early leadership'],
  ['education-title','Education'],
  ['recognition-title','Recognition']
]
const catalog = [...new Map([...features,...projects,...photos,filmyScape,...wall].map(item=>[item.id,item])).values()].map(item=>({...item,src:item.src||'',logo:item.id==='incial'?'/media/brands/incial.png':item.id==='filmy-scape'?'/media/brands/filmy-scape.png':'',visible:true}))
export const defaults = {
 pages:{home:true,play:true,resume:true},
 sections:{hero:true,story:true,selectedWork:true,expertise:true,lab:true,beyond:true,faq:true,footer:true,footerArt:true,contact:true,cvBadge:true},
 navigation:{brandImage:'/media/icons/aj.svg',contactLabel:'Let’s Talk',contactHeading:'Let’s make\nsomething happen.',email:'alanjosephv29@gmail.com',linkedin:'https://www.linkedin.com/in/alanjosephoffl',github:'https://github.com/a1anjo',resumePdf:'/Alan-Joseph-Resume.pdf',links:[{label:'Work',url:'/#selected-work',section:'selectedWork'},{label:'About',url:'/#about',section:'story'},{label:'Lab',url:'/#lab',section:'lab'},{label:'Play',url:'/play/',page:'play'},{label:'Résumé',url:'/resume/',page:'resume'}]},
 hero:{accessibleTitle:'Alan Joseph — Product & growth',signatureImage:'',position:'Product, growth & operations.',role:'Co-founder & CMO, Incial.',heading:'Code, cinema,\ncreativity',accent:'& a little bit of everything.',context:'Built business software and launched brands with a 30-member team across 70+ client engagements.',portrait:'/media/alan/hero-supplied-landscape.webp',portraitAlt:'Alan Joseph smiling in a patterned white shirt in a garden',portraitCaption:'Alan Joseph · Kochi, India',storyLink:'My story'},
 story:{title:'My Story',paragraphs:story},
 selectedWork:{title:'Selected work.',caseLabel:'View case study',slides:slides.map(s=>({...s,visible:true}))},
 expertise:{eyebrow:'What I do',title:'My\nexpertise',cards:skills.map(([first,second,copy])=>({first,second,copy,image:''}))},
 lab:{eyebrow:'Products, tech, experiments',title:'The Lab.',entries:entries.map(e=>({...e,url:websites[e.id],image:'',visible:true}))},
 beyond:{title:'Beyond\nwork',copy:'I pick mountains over beaches. Most weekends, I’m out for a run, watching a film or reading. My favourite painting is Van Gogh’s The Starry Night.',linkLabel:'Explore Play',prints:[[0,'Race day in Kochi',-6,-2],[3,'Mountains, always',5,-4],[10,'The Starry Night',-4,6],[5,'At the movies',5,-8]].map(([n,caption,tilt,tape])=>({id:'life-'+n,caption,tilt,tape,image:''}))},
 faq:{title:'Small talk',intro:'A few questions about my work, my background and how to reach me.',placeholder:'Search projects, skills or awards',image:'/media/art/cloud.png',questions:[
  {question:'What did you do at Incial?',answer:'As co-founder and CMO, I helped lead 30 people, worked on more than 70 client engagements and brought two software products to market.',linkLabel:'',url:''},
  {question:'What have you built?',answer:'I co-created Workhub for managing projects and Stockflow for inventory. I also built Medicare for hospital operations and helped deliver InternHub for engineering students.',linkLabel:'See the projects',url:'/play/'},
  {question:'Which tools do you use?',answer:'I use React and Next.js for the web, Java and Spring Boot for backend work, and MySQL for data. My design and marketing tools include Figma, Photoshop, Premiere Pro and Meta Ads Manager.',linkLabel:'',url:''},
  {question:'Where are you based?',answer:'Kottayam, Kerala, India. I’ve worked with clients in India and abroad, including the United States. I speak Malayalam, English and conversational Hindi.',linkLabel:'',url:''},
  {question:'How can I reach you?',answer:'Email me or connect on LinkedIn.',linkLabel:'Connect on LinkedIn',url:'https://www.linkedin.com/in/alanjosephoffl'}
 ],quickReplies:[
  {keywords:'cv|résumé|resume',answer:'Download my résumé (PDF)',url:'/Alan-Joseph-Resume.pdf'},
  {keywords:'gallery|hobbies|running|cinema|photo|play|outside|beyond',answer:'Explore my projects and interests in Play',url:'/play/'},
  {keywords:'college|study|degree|education|university|studied|b.tech',answer:'I earned a B.Tech in Information Technology from Amal Jyothi College of Engineering in 2024.',url:''},
  {keywords:'award|grant|funding|honour',answer:'I won the ScaleUp Best Idea Award and received I2U innovation funding twice.',url:''},
  {keywords:'campaign|launch|market|growth|funfee|livelong',answer:'I led launch content for Funfee, which drew 18,000+ followers in three weeks, and local brand campaigns for Livelong Wealth.',url:'/#work/funfee'}
 ]},
 footer:{signatureImage:'',signoff:'Still curious. Still creating.',city:'Kottayam, IN',timezone:'Asia/Kolkata',artImage:'',socials:[{label:'LinkedIn',url:'https://www.linkedin.com/in/alanjosephoffl'},{label:'GitHub',url:'https://github.com/a1anjo'},{label:'Email',url:'mailto:alanjosephv29@gmail.com'}]},
 catalog,
 gallery:{title:'Play · Alan Joseph',ids:wall.map(item=>item.id)},
 resume:{name:'Alan Joseph',location:'Kottayam, Kerala, India',kicker:'Résumé',position:'Product, Growth & Business Operations.',summary:'Business, product and technology professional with 2+ years of experience in business strategy, digital product development, growth initiatives and cross-functional operations. I combine an engineering background with hands-on experience building products, leading teams and growing businesses.',
  metrics:[{label:'Client engagements',value:'70+'},{label:'Team members led',value:'30'},{label:'Years of experience',value:'2+'}],
  sections:[
   {id:'experience-title',label:'Experience',title:'Experience',visible:true,entries:[{title:'Incial',subtitle:'Co-Founder & Chief Marketing Officer · Kerala, India',period:'Aug 2024 – Nov 2026',logo:'/media/brands/incial.png',project:'',body:'Led, recruited and mentored a 30-member team across engineering, UI/UX, public relations, content and performance marketing; established delivery workflows and SOPs.\nManaged commercial planning, service packaging, pricing, proposals and client acquisition across 70+ engagements in India and international markets.\nLed brand positioning, public communications, e-commerce transformations and go-to-market campaigns across multiple industries.\nConceptualized and commercialized Workhub and Stockflow, translating business challenges into SaaS products.',bullets:true}]},
   {id:'impact-title',label:'Client work',title:'Selected client work',visible:true,entries:impact.map(([title,body,project])=>({title,body,project,subtitle:'',period:'',logo:'',bullets:false}))},
   {id:'products-title',label:'Products',title:'Products & technology',visible:true,entries:products.map(([title,body,project])=>({title,body,project,subtitle:'',period:'',logo:'',bullets:false}))},
   {id:'skills-title',label:'Core strengths',title:'Core strengths & skills',visible:true,entries:resumeSkills.map(([title,body])=>({title,body,project:'',subtitle:'',period:'',logo:'',bullets:false}))},
   {id:'early-title',label:'Early leadership',title:'Early leadership',visible:true,entries:[
    {title:'MakerHub IEDC, AJCE',subtitle:'Media Head',period:'Aug 2023 – 2024',body:'Established a cohesive visual identity and launched a weekly newsletter across media channels.'},
    {title:'NeST Cyber Campus',subtitle:'Project Intern',period:'May 2023',body:'Developed information security awareness training for employees.'},
    {title:'ACM AJCE & Init() Association',subtitle:'Lead Designer',period:'Apr 2022 – 2024',body:'Managed marketing campaigns and visual identities for technical festivals and student chapters.'},
    {title:'Community leadership',subtitle:'',period:'2022 – 2024',body:'Media team at Huddle Global 2023; organiser of Azure Techfest 2023 and Faculty Development Program 2024; volunteer with NSS and DST Science Excursion.'}].map(x=>({...x,project:'',logo:'',bullets:false}))},
   {id:'education-title',label:'Education',title:'Education',visible:true,entries:[{title:'Amal Jyothi College of Engineering',subtitle:'B.Tech, Information Technology',period:'2020 – 2024'},{title:'St. Thomas Higher Secondary School, Erumely',subtitle:'Higher Secondary Education',period:'2018 – 2020'}].map(x=>({...x,body:'',project:'',logo:'',bullets:false}))},
   {id:'recognition-title',label:'Recognition',title:'Recognition & certifications',visible:true,entries:[{title:'Innovation & startup awards',body:'I2U Innovation Grant recipient (2022–23 and 2023–24); ScaleUp Best Idea Award winner; institutional finalist, Smart India Hackathon; district shortlist, Young Innovators Programme 5.0 & 6.0.'},{title:'Google Cloud',body:'Introduction to Generative AI; Cloud Computing Fundamentals; Create and Manage Cloud Resources; Cloud Computing Foundations: Data, ML and AI in Google Cloud.'}].map(x=>({...x,subtitle:'',period:'',project:'',logo:'',bullets:false}))}
  ]},
 experiments:{title:'Alan Joseph',position:'Product & growth',copy:'As co-founder and CMO of Incial, I helped lead a team of 30 across 70+ client engagements in India and abroad. We built business software and launched brands.'}
}
export function navLinks(c){return c.navigation.links.filter(x=>(!x.page||c.pages[x.page])&&(!x.section||(c.pages.home&&c.sections[x.section]))).map(x=>[x.label,x.url])}
export const pageVisibility={'/':'home','/play':'play','/resume':'resume'}
export function itemById(c,id){return c.catalog.find(item=>item.id===id)}
export function displayItems(c){const workIds=new Set([...features,...projects,filmyScape].map(x=>x.id));return c.catalog.filter(x=>x.visible&&(workIds.has(x.id)||x.id.startsWith("custom-")||c.selectedWork.slides.some(s=>s.id===x.id)))}
export function localAllowed(c,url){if(!url)return false;const [path,hash]=url.split('#');const key=pageVisibility[(path||'/').replace(/\/$/,'')||'/'];if(key&&!c.pages[key])return false;const anchor={'about':'story','selected-work':'selectedWork','lab':'lab','beyond':'beyond','work':'story','contact':'footer','questions':'faq','what-i-do':'expertise'};if(hash&&hash.startsWith('work/'))return c.sections.selectedWork&&!!itemById(c,hash.slice(5))?.visible;if(hash&&anchor[hash])return c.sections[anchor[hash]];return true}
// The online résumé follows the PDF's information hierarchy while adding
// dedicated tool/software and personal interests sections.
defaults.resume.aboutTitle='About / Professional Summary'
defaults.resume.summary='Business, Product & Technology professional with 2+ years of experience in business strategy, digital product development, growth initiatives, and cross-functional operations. As Co-Founder & CMO at Incial, helped build and lead a 30-member multidisciplinary team while contributing to 70+ client engagements across India and international markets. Combines a B.Tech in Information Technology with hands-on experience in SaaS product development, business development, marketing strategy, client management, and operational execution.'
defaults.resume.aboutVisible=true
defaults.resume.metricsVisible=true
defaults.resume.sections.splice(4,0,{id:'tools-title',label:'Tools & software',title:'Tools & software',visible:true,entries:[
 {title:'Development & frameworks',body:'Java · Spring Boot · JavaScript · React.js · Next.js · Python · C · C++ · HTML5 · CSS3 · Bootstrap · Tailwind CSS · Node.js'},
 {title:'Databases & APIs',body:'MySQL · PostgreSQL · MongoDB · Firebase · Postman · REST APIs'},
 {title:'Design & creative production',body:'Figma · Adobe Photoshop · Adobe Premiere Pro · Canva · UI/UX design · Video editing'},
 {title:'Marketing & growth',body:'Meta Ads Manager · Meta Business Suite · Google Business Profile · SEO · Social media management'},
 {title:'Deployment & productivity',body:'Git · GitHub · Vercel · Netlify · Hostinger · Shopify · Google Apps Script · Notion · Microsoft Office'}
].map(x=>({...x,subtitle:'',period:'',logo:'',project:'',bullets:false}))})
defaults.resume.sections.push({id:'interests-title',label:'Interests',title:'Hobbies & interests',visible:true,entries:[
 {title:'Running & fitness',body:'Distance running, marathons and strength training.'},
 {title:'Travel & adventure',body:'Hiking, mountains and outdoor experiences.'},
 {title:'Cinema, art & reading',body:'Film appreciation and curation, Van Gogh’s The Starry Night, and reading.'},
 {title:'Creative work',body:'Photography, video and content creation.'}
].map(x=>({...x,subtitle:'',period:'',logo:'',project:'',bullets:false}))})

