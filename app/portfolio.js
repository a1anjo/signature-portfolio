// Source of record for the case studies and gallery captions is Alan's December 2026 CV.
export const features = [
  {
    id:'workhub', title:'Workhub', kind:'Operations software', tags:['SaaS','Product ownership','Operations'],
    heading:'One system for 2,000+ projects across six departments',
    caption:'Workhub · Business operations software',
    body:'I co-created Workhub to help businesses manage the handoffs between teams. One enterprise client uses it to run over 2,000 projects at once, connecting executives, billing, accounts, production, installation and customer feedback.'
  },
  {
    id:'funfee', title:'Funfee', kind:'Launch campaign', tags:['Launch strategy','Content','Social media'],
    heading:'18,000+ followers in the first three weeks',
    caption:'Funfee · Kids park, restocafé and event space',
    body:'I led the content strategy before and during Funfee’s opening. The campaign introduced local families to a kids park, restocafé and event space under one roof. Within three weeks, the new venue had attracted more than 18,000 followers.'
  },
  {
    id:'livelong', title:'Livelong Wealth Pala', kind:'Regional growth', tags:['Brand positioning','Local marketing','Financial education'],
    heading:'From ₹1.8 crore to ₹5 crore in four months',
    caption:'Livelong Wealth · Pala, Kerala',
    body:'I led brand positioning and local financial awareness campaigns for Livelong Wealth in Pala. The work helped build a community of investors. Over four months, the business grew from ₹1.8 crore to ₹5 crore.'
  }
]

// Personal cinema project, separate from the indexed Play gallery.
export const filmyScape = {
  id: 'filmy-scape', title: 'Filmy Scape', kind: 'Film curation and community',
  body: 'When I finish a film I love, my first instinct is to tell someone to watch it. At Filmy Scape, I managed a community of 10,000+ followers. I shared recommendations and started conversations about the scenes that stayed with us long after the credits rolled.'
}

function card(id,title,kind,mark,style,palette,body){
  return {id,title,kind,mark,style,palette,body}
}
export const projects=[
  card('stockflow','Stockflow','SaaS','Stockflow','boxes','olive','I co-created inventory software that tracks stock movements in real time and automates reordering, reducing the need for manual reconciliation.'),
  card('miraco','Miraco','E-commerce','Miraco','flora','spice','I developed a digital identity and a direct-to-consumer store for a traditional spices business that had previously sold offline.'),
  card('blaupunkt','Blaupunkt EV','Web design','BLAUPUNKT','bolt','blue','I led requirements discovery, UI and UX direction and delivery of the electric vehicle website, working within Blaupunkt’s global brand standards.'),
  card('kottayam','Kottayam District Collectorate','Public communications','Kottayam','ballot','lilac','I managed official social media planning and public relations for the District Collectorate. During elections, I worked on public awareness and voter engagement campaigns.'),
  card('datalabs','DataLabs Corporation','Brand identity','DataLabs','orb','black','I repositioned a U.S. artificial intelligence company with a new visual identity and digital presence for international enterprise buyers.'),
  card('homescapes','Homescapes','E-commerce','Homescapes','arch','clay','For this home décor retailer I developed a digital brand identity and built a full-stack store so customers could buy directly online.'),
  card('medicare','Medicare','Healthcare software','Medicare','cross','cyan','I designed and built a hospital management platform around patient workflows, clinical scheduling and day-to-day hospital operations.'),
  card('internhub','InternHub','Education technology','InternHub','flower','banana','I helped design and deliver an Amal Jyothi and Startups Valley platform connecting engineering students with industry problems and startup mentors.'),
  card('incial','Incial','Leadership','incial','word','purple','As co-founder and CMO from August 2024 to November 2026, I helped build a 30-person team spanning software engineering, design, PR, content and performance marketing.'),
  card('makerhub','MakerHub IEDC','Community','MakerHub','spark','flame','As media head at AJCE, I created a visual identity across channels and launched a weekly newsletter to keep members involved.'),
  card('i2u','I2U innovation grants','Recognition','I2U','ribbon','ice','Amal Jyothi College of Engineering awarded me innovation funding in two consecutive academic years, 2022–23 and 2023–24.'),
  card('scaleup','ScaleUp','Recognition','ScaleUp','rise','forest','I won the ScaleUp Best Idea Award for pitching a viable startup concept.'),
  card('acm','ACM AJCE & Init() Association','Community','Init( )','word','black','As lead designer from April 2022 to 2024, I developed visual identities and campaigns for student chapters and technical festivals.'),
  card('ajce','Amal Jyothi College of Engineering','Education','B.Tech','arch','lilac','I studied Information Technology at Amal Jyothi College of Engineering in Kanjirappally from 2020 to 2024.'),
  card('yip','Young Innovators Programme','Recognition','YIP','flower','pink','My work reached the district shortlist for Kerala’s Young Innovators Programme in both the 5.0 and 6.0 editions.'),
  card('sih','Smart India Hackathon','Recognition','SIH','bolt','olive','I reached the institutional finals of the Smart India Hackathon.'),
  card('nest','NeST Cyber Campus','Internship','NeST','orb','blue','As a project intern in May 2023, I developed information security awareness training for employees.'),
  card('cloud','Google Cloud','Certifications','Cloud','boxes','ice','I completed Google courses in cloud computing fundamentals, cloud resource management, generative AI and the use of data, ML and AI in Google Cloud.')
]

const personal = [
  ['Race day',1100/1651,'Running','Kochi Navy Half Marathon. Bib 21095.'],
  ['Higher ground',1000/667,'Mountains','Mountains over beaches, every time.'],
  ['The long way around',1000/596,'Outdoors','Long runs and winding trails are two of my favourite ways to slow down.'],
  ['By the lake',1000/667,'Mountains','An ideal day off starts with a trail and ends by a mountain lake.'],
  ['Off the road',1000/1651,'Outdoors','On my days off, I like getting outside and exploring.'],
  ['Lights down',1000/667,'Cinema','I love cinema. A big screen and a dark room are hard to beat.'],
  ['Behind the lens',1000/1250,'Photography','Photography and video are part of how I tell stories, at work and on my own time.'],
  ['Between runs',1000/667,'Outdoors','A quiet moment away from the screen.'],
  ['The reading pile',1000/667,'Books','When I’m away from the screen, I spend time reading.'],
  ['In good company',1000/667,'Community','In college I helped organise Azure Techfest and worked on the media team at Huddle Global.'],
  ['The Starry Night',1200/781,'Art','Vincent van Gogh, 1889. One of my favourite paintings.']
]
export const photos=personal.map(([title,ratio,kind,body],i)=>({
  title,ratio,kind,body,id:'life-'+i,src:'/media/alan/'+i+([0,10].includes(i)?'.webp':'.jpeg')
}))

const details=[
  ['team','Leading a team','30','Leadership','I recruited and mentored people across engineering, UI and UX, public relations, content creation and performance marketing.'],
  ['clients','Client engagements','70+','Leadership','I worked with clients across India and abroad, including the United States. My work covered acquisition, pricing, proposals and delivery.'],
  ['strategy','Go-to-market strategy','GTM','Strategy','I brought brand positioning, content and digital launch plans together for new products and venues. Funfee was one of those launches.'],
  ['roadmap','Product roadmaps','PRD','Product','I turned customer requirements into product roadmaps and coordinated engineering and design work.'],
  ['commerce','Direct to consumer','D2C','Strategy','I helped Miraco and Homescapes take their offline businesses online with digital identities and e-commerce stores.'],
  ['frontend','Frontend development','React','Engineering','I use React, Next.js, JavaScript, HTML and CSS to build web interfaces.'],
  ['backend','Backend development','Java','Engineering','My backend toolkit includes Java, Spring Boot, MySQL and REST APIs.'],
  ['design','Interface design','Figma','Design','I work with Figma on interfaces and user flows, including the design direction for digital products.'],
  ['campaigns','Performance marketing','Meta','Marketing','I work with Meta Ads Manager, Meta Business Suite and Google Business Profile on digital campaigns and local visibility.'],
  ['film','Content creation','Pr','Design','I use Adobe Premiere Pro for video editing and Photoshop for campaign visuals.'],
  ['college','Azure Techfest','Azure','Community','I helped organise Azure Techfest in 2023 and a faculty development programme in 2024.'],
  ['huddle','Huddle Global','Huddle','Community','In 2023 I joined the media team for Huddle Global, a startup festival in Kerala.'],
  ['languages','Languages','3','About me','Malayalam is my native language. I speak English professionally and Hindi conversationally.'],
  ['volunteer','National Service Scheme','NSS','Community','I volunteered with the National Service Scheme and the Department of Science and Technology’s Science Excursion.'],
  ['publicity','Public relations','PR','Strategy','I planned official communications and election awareness campaigns for the Kottayam District Collectorate.'],
  ['operations','Agency operations','Ops','Operations','I created standard procedures for day-to-day agency work and organised delivery across teams.'],
  ['ai','Generative AI','AI','Certifications','I completed Google’s Introduction to Generative AI course alongside my Google Cloud training.']
].map(([id,title,mark,kind,body],i)=>card(id,title,kind,mark,
  ['word','word','rise','boxes','orb','flower','word','flora','orb','word','arch','spark','word','ribbon','ballot','boxes','flower'][i],
  ['purple','flame','forest','ice','pink','black','clay','olive','blue','lilac','blue','banana','spice','cyan','olive','black','pink'][i],body))

const pieces = [...features,...projects,...photos,...details]
// Interleave imagery and editorial graphics across the draggable seven-by-seven wall.
export const wall=[
  5,23,11,31,4,25,38,
  28,1,21,0,24,3,35,
  13,2,26,7,15,30,10,
  46,8,22,42,6,36,48,
  9,32,20,27,12,34,16,
  39,29,37,14,44,17,40,
  18,45,33,41,19,47,43
].map(i=>pieces[i])
