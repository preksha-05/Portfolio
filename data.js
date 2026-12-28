/* data.js: everything the site says. Edit here. */
const ME={
  name:'Preksha Anand',
  github:'preksha-05',
  email:'preksha_a@nid.edu',
  phone:'+91 92274 62213',                // ← delete this line to hide your phone number
  linkedin:'https://www.linkedin.com/in/preksha-anand-68463420b',
  resume:'Preksha-Anand-Resume.pdf',                          // ← put your resume next to this file and write its name, e.g. 'Preksha-Anand-Resume.pdf'
  core:null,                              // ← your abstract self in the middle of the orbit, e.g. 'img/me-abstract.png'. Empty = the line-drawn figure
};
// the line at the top of the page
const CURRENTLY='M.Des New Media Design at NID · open to graduation projects and internships';
const ROLES=['New media design','Creative technology','Design engineering','Interaction design, digital and tangible'];
// awards, exhibitions, grants, words from mentors. Empty = the section stays hidden.
// e.g. ['2026','DATA PRISON shown at …']
const PROOF=[];
// shown under "Selected work", in this order
const SELECTED=['dataprison','weightofsilence','nestlink','walls'];
// page:true opens project.html?p=<id>. code:true adds a repository link. site:null + doc opens a file instead.
const PROJECTS=[
  {page:true,live:'Read the case study',id:'nestlink',repo:'Nestlink',title:'NestLink',accent:'#0f9d58',img:'img/covers/02-nestlink-cover.jpg',year:'2025',area:'Product Design',
   desc:'A product design project about caring for ageing parents from a distance. It is grounded in the worry of adult children who live away from their parents, and the need to stay aware of their well-being without surveillance, dependency or asking parents to change how they live.',
   tags:['product design','research','prototyping'],cap:'the lamp · night test'},
  {page:true,live:'Read the case study',id:'manta',repo:'M.A.N.T.A---MARINE-AUTONOMOUS-NEUTRALIZATION-TRACKING-ARRAY-',title:'M.A.N.T.A',accent:'#0891b2',img:'img/covers/03-manta-cover.jpg',year:'2025',area:'Product Design',
   desc:'A speculative design project about ocean acidification. It is grounded in the fact that the ocean absorbs nearly a third of human-made CO₂, and asks whether migrating whales, which already cross the least-monitored waters, could help us monitor and protect ocean health.',
   tags:['conceptualization','speculative design'],cap:'concept render · AI-assisted'},
  {page:true,live:'Read the case study',id:'annsetu',repo:'Ann-Setu',title:'Ann Setu',accent:'#16a34a',img:'img/covers/04-annsetu-cover.jpg',year:'2023',area:'Product Design',
   desc:'A UI/UX project about food waste and hunger. It is grounded in the gap between the surplus food wasted after weddings and large events and the many people who go hungry, with no reliable way for caterers to reach the NGOs who could distribute it.',
   tags:['research','figma','ui'],cap:'onboarding · login · menu'},
  {page:true,live:'Read the case study',id:'dataprison',code:true,repo:'DATA-Prison',title:'DATA PRISON',accent:'#1d4ed8',img:'img/covers/01-dataprison-cover.jpg',year:'2026',area:'Experience Design',
   desc:'An interactive installation about consent and personal data. It looks at how people think their data is collected, and how much of what is collected from them is actually consented to and how much is not.',
   tags:['three.js','gesture tracking'],cap:'the city'},
  {page:true,live:'Read the case study',id:'weightofsilence',repo:'Weight-of-Silence',title:'Weight of Silence',accent:'#0d9488',img:'img/covers/07-weightofsilence-cover.jpg',year:'2025',area:'Experience Design',
   desc:'A kinetic sculpture about the feelings we carry but never voice. It follows one feeling from the moment we decide to express it, to the moment hesitation, fear or an old wound pulls it back in. What goes unsaid does not disappear. It settles, and it weighs us down.',
   tags:['kinetic sculpture','narrative','motors','light'],cap:'the sculpture in motion'},
  {page:true,live:'Read the case study',id:'invisible',repo:null,title:'The Invisible Boundaries',accent:'#0284c7',img:'img/covers/08-invisible-cover.jpg',year:'2025',area:'Experience Design',
   desc:'An exploration of social exclusion through everyday spaces. Two installations, one public and one private, ask how spaces that are supposedly open to everyone still make some people feel they do not belong.',
   tags:['critical design','spatial installation','social research'],cap:'the unreachable · the uninvited'},
  {page:true,live:'Read the case study',id:'walls',repo:null,title:'The Walls',accent:'#059669',img:'img/covers/09-walls-cover.jpg',year:'2025',area:'Experience Design',
   desc:'An immersive installation inspired by Mathilukal by Vaikom Muhammad Basheer, about presence, absence and intimacy across a wall. Read from inside, the conversations are whole; from outside, they fall apart into fragments.',
   tags:['spatial design','sound design','interactive installation'],cap:'inside · outside'},
  {page:true,live:'Read the case study',id:'rapid',repo:null,title:'Rapid Prototyping',accent:'#65a30d',img:'img/covers/10-rapid-cover.jpg',year:'2025',area:'Experience Design',
   desc:'A two-week intensive workshop: a new constraint every day, 4–5 hours each, to make people feel something. Disgust, nostalgia, enchantment, guilt, and a rock that decides to fly.',
   tags:['rapid prototyping','interaction design','arduino'],cap:'five emotions · two weeks'},
  {page:true,live:'Read the case study',id:'voice',repo:'Voice-Assistant-Research',title:'Voice Assistant – Visible / Invisible',accent:'#4f6ef7',img:'img/covers/05-voice-cover.jpg',year:'2022',area:'HCI Research',
   desc:'An HCI research project about voice assistants. It is grounded in how assistants are moving from visible devices into walls and ceilings, and asks how the absence of a physical reference point changes the way people interact with them.',
   tags:['hci','research','human behaviour study'],cap:'visible vs invisible'},
  {page:true,live:'Read the case study',id:'videogames',repo:'Impact-of-Video-Games-on-Cognitive-Abilities-of-Individuals',title:'Video Game’s Impact on Cognitive Skills',accent:'#0e7490',img:'img/covers/06-videogames-cover.jpg',year:'2024',area:'HCI Research',
   desc:'A B.Tech research project about gaming and cognition. It is grounded in how research on video games’ effects is inconclusive and mostly self-reported, and asks whether playing actually changes reaction time and mouse accuracy when measured directly.',
   tags:['hci','research','analysis','human behaviour study'],cap:'reaction time · 7 weeks'},
];

/* =====================================================================
   CASE STUDIES. One entry per project, opened with project.html?p=<id>.
   Blocks, in order (each section is a list of blocks):
     ['lead', text]  ['p', text]  ['h3', text]  ['list', [..]]  ['note', text]
     ['quote', text, who]  ['hmw', text]  ['stats', [[value,label],..]]
     ['cards', [[title,text],..], numbered?]  ['steps', [[title,text],..]]
     ['flow', [..]]  ['personas', [{name,meta,goals,pains}]]
     ['img', src, caption]  ['grid', [[src,caption],..], cols, ratio]
     ['video', src, poster, caption]  ['bars', [[label,a,b],..], [aName,bName]]
     ['compare', [[title,text],[title,text]]]  ['swatches', [[hex,name],..]]
     ['links', [[label,url],..]]
   ===================================================================== */
const N='img/cases/nestlink/',A='img/cases/annsetu/',M='img/cases/manta/',WS='img/cases/weightofsilence/',VG='img/cases/videogames/',VO='img/cases/voice/';
const W='img/projects/walls/',I='img/projects/invisible/',R='img/projects/rapid/';
const CASES={

nestlink:{title:'NestLink',area:'Product design',year:'2025',cover:'img/covers/02-nestlink-cover.jpg',
 lead:['img/cases/nestlink/scene-family.jpg','img/cases/nestlink/scene-desk.jpg'],hideCover:true,
 lede:'A desk lamp that glows with how your loved one is doing.',
 facts:[['Context','Problem Solving course, NID'],['Year','2025'],['Role','Research, design and prototyping'],['Type','Product design · Phygital system'],['Built with','ESP32, sensor modules, LED strip, 3D-printed shells']],
 tldr:['Adult children living away from ageing parents worry constantly. The tools meant to help either watch the parent (cameras, trackers) or get abandoned (wearables).',
       'Everyday objects at the parent’s home sense quietly: a cup, a door knob, a sound artifact. A screenless lamp on the child’s desk turns that into warm, glanceable light.',
       'A working ESP32 receiver that shows its light states on a real desk, prototypes of the three sensing objects, and a clear priority logic for alerts.'],
 sections:[
  ['What NestLink is',[
   ['lead','NestLink turns everyday household objects into a discreet care network.'],
   ['p','It replaces wearables and cameras with passive sensing objects that report to a screenless receiver. The parent does not need to charge, wear or remember anything; the family member gets reassurance without dashboards.'],
   ['grid',[[N+'cup.jpg','Smart cup: biometric snapshots through natural touch while drinking'],[N+'doorknob.jpg','Smart door knob: movement patterns from routine door use'],[N+'artifact.jpg','Sound artifact: detects falls or distress words, only on threshold events'],[N+'receiver.jpg','Central receiver: shows the state of the home through light and sound']],2,'1/1'],
  ]],
  ['How it works',[
   ['steps',[['Ordinary interactions are the data','No explicit check-ins. Drinking, opening a door and the sounds of the home are enough.'],['Nothing to wear or charge','The parent keeps living exactly as before; there is no device to remember.'],['Light, not dashboards','Colour and motion communicate the state of the home with very low cognitive load.'],['Emergencies come first','Critical health and safety events override every routine signal.']]],
   ['img',N+'states.jpg','Receiver state diagram: how each event is expressed through light and sound'],
   ['h3','The light language'],
   ['cards',[['Ideal state','Calm orange-to-yellow glow. Everything is normal.'],['Heart-rate monitoring','Warm pulsing light while a reading is taken. Abnormal reading: red pulse and a buzzer, above everything else.'],['Door activity','Green-blue light moving across the lamp. Routine movement in the home.'],['Sound alert','Flashing, intensified light with an immediate buzzer after a loud noise or a distress word.']]],
   ['h3','Priority logic'],
   ['flow',['Critical health alert','Emergency sound','Routine activity','Idle glow']],
  ]],
  ['How it began',[
   ['lead','From keywords to a niche system.'],
   ['p','The process moved from open brainstorming and broad research to one targeted problem. The early direction explored retirement: the shift from structured work life to an open, unstructured phase.'],
   ['p','Research moved the focus away from retirement itself to care, connection, and the tension between retired parents and their children who live elsewhere.'],
   ['grid',[[N+'brainstorm.jpg','Early clustering of keywords and themes'],[N+'retirement-map.jpg','Mapping retirement: identity, routine, wellbeing, social life'],[N+'clusters.jpg','Narrowing clusters toward care at a distance'],[N+'early-notes.jpg','Early notes and research framing']],2,'16/10'],
  ]],
  ['Why it matters',[
   ['stats',[['140M+','people in India are over the age of 60']]],
   ['p','Nuclear families and migration for work mean many elderly parents live away from their adult children. Existing solutions depend on cameras, trackers, or the parent changing their behaviour: friction exactly where dignity and trust matter most.'],
  ]],
  ['Research',[
   ['p','Interviews with adult children and their parents, organised with the AEIOU framework (activities, environments, interactions, objects, users) and synthesised on one board.'],
   ['img',N+'aeiou.jpg','AEIOU framework'],
   ['img',N+'interview-findings.jpg','Interview findings: care, staying connected, and fear of online frauds'],
   ['h3','What the interviews said'],
   ['cards',[['Safety cannot feel like control','Anything that looks like watching is rejected by the parent.'],['Parents resist being marked as dependent','Tools that label them as needing help get abandoned.'],['Children need fewer check-ins, not more dashboards','The goal is calm, not more information.'],['Emergencies need priority','Urgent signals must cut through routine data immediately.']],true],
   ['img',N+'synthesis.jpg','Research synthesis board: personas, empathy maps, affinity mapping and interview findings'],
  ]],
  ['Who it is for',[
   ['grid',[[N+'personas.jpg','Personas'],[N+'empathy-maps.jpg','Empathy maps']],2,'4/5'],
   ['cards',[['Elderly parents','Dignity, autonomy, low effort and familiar objects.'],['Family members','Passive reassurance, and immediate escalation when risk appears.'],['Caregivers','Signals they can interpret without constant manual observation.']]],
  ]],
  ['The problem',[
   ['p','Millions of distant caregivers in India worry about their ageing parents every day, and every tool built to help either surveils the parent or gets abandoned within weeks. Cameras feel like control. Wearables get forgotten. More calls burden the very person you are trying to protect.'],
   ['quote','So parents say “sab theek hai”, even when it isn’t.','The distant caregiver stays anxious. The parent stays silent. The gap grows.'],
   ['hmw','How might we enable adult children to stay meaningfully aware of their ageing parents’ well-being, without introducing surveillance, dependency, or behaviour change for the parents?'],
  ]],
  ['Ideation',[
   ['p','Sketches explored which objects in an older adult’s home are touched daily without thinking, and what form a receiver could take on a desk.'],
   ['img',N+'sketches.jpg','Sketches and form exploration'],
   ['grid',[[N+'ideation-01.jpg',''],[N+'ideation-04.jpg','Receiver concept'],[N+'ideation-06.jpg','Object forms'],[N+'ideation-10.jpg','Form exploration'],[N+'ideation-12.jpg','System drawing'],[N+'ideation-14.jpg','Final direction']],3,'1/1'],
   ['img',N+'ideation-notes.jpg','Concept notes: digital memory jar, ethical mode, the ambient lamp'],
  ]],
  ['Prototype and testing',[
   ['p','Building, breaking and testing the receiver: wiring the ESP32 and sensor modules, testing how light diffuses through the printed shell, and checking how each colour state reads on a real desk.'],
   ['img',N+'prototype-collage.jpg','Prototyping: electronics, form models and the sensing objects'],
   ['grid',[[N+'01-workbench.jpg','01 Bench setup: ESP32, charging module, sensor board and printed housings'],[N+'02-esp32-housing.jpg','02 Fitting the ESP32 and wiring inside the round housing'],[N+'03-diffuser-purple.jpg','03 Diffusion test through the translucent shell'],[N+'04-diffuser-warm.jpg','04 Warm-light state with the base open'],[N+'05-receiver-desk.jpg','05 The assembled receiver in a dark room']],3,'1/1'],
   ['video',N+'testing.mp4',N+'video-poster.jpg','Live test: the receiver changing light states on the desk'],
  ]],
  ['Risks and next steps',[
   ['cards',[['Data accuracy','Heart-rate readings are intermittent, and grip-based sensing varies.'],['False positives','Sounds can be misclassified, and activity is not the same as wellbeing.'],['Privacy','Acoustic sensing is sensitive: process on the device, never listen continuously in the cloud.'],['Interpretation gap','Light alone may not be enough from far away; an optional companion app could add detail.']]],
   ['h3','Where it could go'],
   ['list',['A companion app for detailed insights','Anomaly detection that learns the household’s normal patterns','Integration with emergency services','More sensing objects: the bed, a favourite chair']],
   ['img',N+'ecosystem.jpg','NestLink as a home-products ecosystem (concept visual)'],
  ]],
 ]},

dataprison:{title:'DATA PRISON',area:'Interactive installation',year:'2026',tldrLabels:['The thought','The installation','What it leaves behind'],cover:'img/covers/01-dataprison-cover.jpg',
 lead:['img/cases/dataprison/wall-capture.jpg','img/cases/dataprison/wall-city.jpg'],hideCover:true,
 lede:'An installation about surveillance, consent and data that cannot be taken back.',
 facts:[['Year','2026'],['Role','Concept, design and code'],['Type','Interactive installation · Web'],['Built with','three.js, MediaPipe Hands, Supabase, HTML/CSS/JS'],['Best on','A laptop or large screen, camera optional']],
 tldr:['We click “I agree” thousands of times, but by the time the question appears the system has usually been watching for a while.',
       'An installation that stages one visit as the life of personal data: you are noticed, asked, you comply, you are stored, you try to leave, and you can’t.',
       'A live web installation with a shared, permanent city: every visitor leaves a building behind, and the city only grows.'],
 sections:[
  ['The question',[
   ['quote','Was I asked before or after I was already being collected? And once I’m in the system, can I ever get out?',''],
   ['p','We are asked for consent all the time: accept cookies, allow camera, save this moment. DATA PRISON turns that into something you can walk into.'],
  ]],
  ['The experience',[
   ['steps',[['Step closer','A single empty cube waits. As you approach you are recognised, and frames of you are already being collected, before anything has been asked.'],['“May we capture you?”','You can say Yes or No. The experience continues exactly the same, because the collection never depended on your answer.'],['Five tasks','Look directly at the system. Raise your right hand. Smile. Cover your face. Each task becomes a cube made of the frames taken while you obeyed.'],['Your data takes shape','Two piles: the five cubes you agreed to, and the much larger pile taken before you were asked. You place them in the city.'],['Everything else piles on','More cubes you never saw being made stack on top. Your building joins a city of everyone before you, linked by lines of data.'],['Try to delete it','Press ✕ above your building: “You can’t access your data anymore. It belongs to us now.” The building grows taller instead.']]],
  ]],
  ['The city never resets',[
   ['lead','The permanence is the artwork.'],
   ['p','Every visitor’s building stays and stands next to the ones before it. The city grows with every person who interacts with it, the same way real datasets grow with every person who passes through them. Once your data enters the system, it stays.'],
  ]],
  ['How it treats real people',[
   ['p','The work performs surveillance; it does not do it.'],
   ['cards',[['The camera stays off unless you say Yes','Everything shown as “captured without consent” is a generated stand-in labelled SIM, never a real image.'],['Real photos never leave your device','In the shared online city, other visitors see generated frames in their place.'],['The threat is fiction','Right after “it belongs to us now”, an Erase my photos button really deletes your photos.'],['The city keeps no faces','Only building shape, consented and unconsented frame counts, tasks done, and whether deletion was tried. No names, no accounts.']]],
  ]],
  ['Built with',[
   ['cards',[['three.js','The 3D city of buildings.'],['MediaPipe Hands','Optional hand tracking for gesture mode.'],['Supabase','Optional shared, permanent storage for the city.'],['One HTML file','Plain HTML, CSS and JavaScript.']]],
  ]],
  ['Try it',[['p','The installation runs right here. It works best on a laptop or a large screen; the camera is optional and stays off unless you say yes.'],['embed','dataprison/','DATA PRISON, the installation']]],
 ]},

weightofsilence:{title:'Weight of Silence',area:'Kinetic sculpture',year:'2025',tldrLabels:['The feeling','The sculpture','The work'],cover:WS+'poster.jpg',
 lead:[WS+'render.jpg'],hideCover:true,
 lede:'A kinetic sculpture about the feelings we carry but never voice.',
 facts:[['Module','Kinetic Sculpture and Narratives'],['Institute','National Institute of Design, Semester I'],['Year','2025'],['Role','Concept, fabrication and electronics'],['Materials','Bent steel wire, heat-bent acrylic, paper, mesh, gear motors, light']],
 tldr:['So many feelings never reach words: trauma, hesitation, a lack of confidence, or simply ourselves standing in the way.',
       'A sculpture that follows one feeling from the wish to speak to the moment it is pulled back in, told through movement and light.',
       'A working motorised sculpture that runs as one continuous cycle in eight stages, documented on film.'],
 sections:[
  ['Concept',[
   ['lead','What goes unsaid does not disappear. It settles, and it weighs us down.'],
   ['p','Holding feelings back does not make them lighter. Every word left unspoken is still carried, and that carrying slowly becomes a burden: the emotion grows heavier the longer it stays inside.'],
   ['p','The piece is one continuous cycle, set in motion by intent. The moment you say you want to express yourself, the sculpture begins: the feeling brightens and takes shape, wavers, gets trapped, and leaves something behind.'],
  ]],
  ['The cycle',[
   ['steps',[['The wish to speak','It begins with intent. The moment you say you want to express yourself, the sculpture wakes.'],['The light builds','A bright light rises from within: the feeling itself, growing warmer as it gathers.'],['Contemplation','You turn it over. Slowly the light starts to take the shape of words.'],['The waver','The emotional side hesitates. The words circle, tangled, as you try to unjumble them.'],['The trigger','Something old, something feared, closes in and traps everything inside.'],['Muffled words','A few words rise, and sink back before anyone hears them.'],['The melt','Some rush out anyway, not as sentences but as a melting breakdown.'],['The burden','The rest stay, and settle into the weight you already carry.']]],
  ]],
  ['Film',[
   ['video',WS+'film.mp4',WS+'poster.jpg','The sculpture running through its cycle'],
  ]],
  ['Process',[
   ['img',WS+'poster.jpg','The sculpture in the studio'],
   ['p','The starting reference was an animation disc: figures that come alive only through rotation. Everything was built by hand.'],
   ['grid',[[WS+'sketchboard-1.jpg','Sketchboard: form study, sequence, key details and dimensions'],[WS+'sketchboard-2.jpg','Sketchboard: components, structure study, materials and the lips iteration']],1],
   ['grid',[[WS+'reference-disc.gif','Reference: a spinning animation disc'],[WS+'wire-sketch.jpg','Bending wire beside the circuit plan'],[WS+'square-frames.jpg','Bending the nested square frames'],[WS+'heat-bending.jpg','Heat-bending the orange acrylic'],[WS+'nested-squares.jpg','The squares joined into one form'],[WS+'paper-mouth.jpg','A folding paper mouth'],[WS+'heart.jpg','Carving the heart'],[WS+'mesh-cage.jpg','The mesh cage and its coloured balls'],[WS+'motors.jpg','Behind the panel: gear motors and wiring']],3,'1/1'],
   ['video',WS+'motor-test.mp4',WS+'motor-test.jpg','Testing the motors'],
  ]],
 ]},

manta:{title:'M.A.N.T.A',area:'Speculative design',year:'2025',cover:M+'hero.jpg',
 kicker:'Marine Autonomous Neutralization & Tracking Array',
 lede:'An ocean restoration platform that turns whale migration into a living network for monitoring and treating ocean acidification.',
 facts:[['Year','2025'],['Role','Concept, visualisation and presentation'],['Type','Speculative design · biomimicry · ocean tech'],['Tools','AI image generation (concept renders), layout, HTML/CSS']],
 tldr:['Oceans are becoming more acidic. Corals weaken, shell-forming organisms struggle, and the least-monitored waters are the hardest to watch.',
       'A device that rides on migrating whales, senses local chemical stress, and releases a precise micro-dose only where it is needed.',
       'A complete speculative concept: system logic, component breakdown, multi-angle views, identity and presentation boards.'],
 sections:[
  ['The challenge',[
   ['h3','Oceans are becoming increasingly acidic.'],
   ['p','Every year, the ocean absorbs nearly one-third of human-generated carbon dioxide. This changes seawater chemistry, reducing pH and making it increasingly difficult for marine ecosystems to survive.'],
   ['p','As acidification spreads, corals weaken, shell-forming organisms struggle to build protective shells, and entire marine food webs become increasingly vulnerable.'],
   ['stats',[['⅓','of human-generated CO₂ is absorbed by the ocean every year']]],
  ]],
  ['The concept',[
   ['lead','The ocean already has its guardians. We simply help them protect it.'],
   ['p','MANTA detects local chemical stress and delivers precise, minimal interventions only where needed. Data is recorded, transmitted and analysed to continuously improve decisions and outcomes.'],
   ['chips',['Continuous ocean pH monitoring','Autonomous acidification detection','Targeted pH neutralisation','Whale migration tracking','Environmental data collection','Precision chemical dispersion','Ocean health mapping']],
   ['img',M+'attached.jpg','MANTA attached to a whale'],
   ['p','Attached to the whale, the device sits on its back like a second skin.'],
  ]],
  ['Why whales',[
   ['h3','Nature’s own ocean-crossing network.'],
   ['p','Whales naturally travel over 4,000–6,500 miles every year, crossing some of the least monitored regions of the world’s oceans. Their predictable migration makes them ideal mobile platforms for environmental sensing.'],
   ['p','Instead of introducing new infrastructure, MANTA works with an existing natural system.'],
   ['stats',[['4,000–6,500','miles travelled every year']]],
   ['img',M+'whale-underwater.jpg','A humpback whale carrying MANTA'],
  ]],
  ['How it works',[
   ['h3','Sense. Decide. Act. Learn.'],
   ['picsteps',[[M+'step-1.jpg','Sense','Sensors continuously measure pH, temperature, CO₂, salinity and more.'],[M+'step-2.jpg','Analyse','AI onboard analyses data in real time to identify stress zones.'],[M+'step-3.jpg','Decide','The system predicts impact and decides the exact intervention needed.'],[M+'step-4.jpg','Neutralise','A micro-dose of neutralising compound is released only where needed.'],[M+'step-5.jpg','Verify','Post-intervention data confirms improvement in local water quality.'],[M+'step-6.jpg','Transmit','Data and outcomes are sent via satellite for global analysis.']]],
   ['h3','Targeted micro intervention'],
   ['img',M+'intervention.jpg','A micro-dose released into the water'],
   ['p','MANTA releases a precise micro-dose of neutralising compound to raise pH and stabilise the surrounding water, acting only where chemical stress is detected.'],
  ]],
  ['Component dissection',[
   ['h3','Seven layers, one second skin.'],
   ['img',M+'exploded-labelled.jpg','Exploded view of MANTA with all seven layers labelled: smart skin, communication suite, AI and control core, sensor suite, neutralisation module, micro pump array, hydrodynamic base'],
  ]],
  ['Multi-angle view',[
   ['h3','Form follows the whale.'],
   ['grid',[[M+'view-top.jpg','Top view'],[M+'view-rear.jpg','Rear view'],[M+'view-side.jpg','Side view'],[M+'view-under.jpg','Underside view']],2],
   ['img',M+'gallery.jpg','MANTA in context'],
  ]],
  ['Identity',[
   ['h3','Drawn from the whale’s tail.'],
   ['p','The MANTA mark abstracts a whale’s fluke into a single, fluid cyan form.'],
   ['grid',[[M+'tail.jpg','A whale’s tail, the inspiration'],[M+'logo-mark.jpg','The MANTA logo mark']],2],
  ]],
  ['Presentation boards',[
   ['p','The full boards. Click either one to see it at full size.'],
   ['grid',[[M+'poster-2.jpg','Presentation board 1'],[M+'poster-1.jpg','Presentation board 2']],1],
  ]],
  ['Every migration matters',[
   ['lead','The ocean already has its guardians. We simply help them protect it.'],
   ['p','MANTA is a speculative design concept that explores a future where whale migration becomes a living network for ocean intelligence. By integrating autonomous sensing with biomimetic design, it imagines technology that works alongside nature, expanding our ability to monitor, understand and respond to the changing health of our oceans.'],
   ['note','Product and scene visuals were rendered with AI image tools for conceptualisation only. MANTA is a speculative concept, not a working or tested device.'],
  ]],
 ]},

annsetu:{title:'Ann Setu',area:'UI/UX design',year:'2023',cover:A+'hero-screens.jpg',
 lede:'A food bridge between event caterers with surplus food and the NGOs who can distribute it.',
 facts:[['Type','Self project · UI/UX'],['Duration','1 month'],['Year','2023'],['Role','Research, UX and UI'],['Tools','Figma']],
 tldr:['Surplus food from weddings and large events goes to waste while people go hungry, and caterers have no reliable way to reach NGOs.',
       'A two-sided app: caterers list surplus food, NGOs request it, nearby volunteers are matched, and every donation is tracked to proof of distribution.',
       'Research, two personas, a feature specification, the user flow, wireframes, a style guide and high-fidelity screens.'],
 sections:[
  ['The problem',[
   ['quote','A significant amount of food from weddings and large events goes to waste, while many people struggle with hunger.',''],
   ['stats',[['30%','of food at weddings is wasted: over-preparation, buffet culture, social pressure, poor planning'],['27.3','India’s Global Hunger Index score: 105th of 127 countries, a “serious” level'],['224M','undernourished people in India (UN FAO, 2021)']]],
  ]],
  ['Process',[
   ['flow',['Problem statement','Validation','Primary validation','Research & stats','User research','Personas','Ideation','App flow','Wireframes & prototype']],
   ['img',A+'process.jpg','Design process'],
  ]],
  ['Two sides of the bridge',[
   ['personas',[{name:'Ravi Mehta, 43',meta:'Owner, Mehta Caterers',goals:['Reduce food waste while ensuring sufficient supply','Keep taste and hygiene consistent'],pains:['Food with short shelf life must be used in 2–3 days','No consistent place to donate','No proof the food reached people in need']},
                {name:'Anita Sharma, 35',meta:'Volunteer at an NGO',goals:['Find consistent donors to serve more people','Timely pickup and delivery so food doesn’t spoil'],pains:['Unsure of food quality and hygiene','No easy way to find donations','Transport is a struggle','Quantity is uncertain']}]],
  ]],
  ['What the app does',[
   ['cards',[['Registration','Role-based sign-up for caterers, NGOs and volunteers, with business and NGO verification.'],['Donations and requests','List food with type, quantity, expiry and storage; NGOs browse and request; scheduled or instant donations.'],['Smart matching','Connects NGOs with nearby providers and assigns the nearest available volunteer.'],['Food safety','A safety checklist before listing, NGO accept or reject, and condition ratings.'],['Tracking','Real-time pickup and delivery tracking with live notifications.'],['Recognition','Badges and rewards for top donors and volunteers.']]],
  ]],
  ['User flow',[
   ['flow',['Onboarding','Login / sign up','Verify organisation','Schedule or request food','Match meals','Track the meal','Upload proof','Feedback & rating']],
   ['img',A+'flow.jpg','User flow and paper wireframes'],
  ]],
  ['Style guide',[
   ['swatches',[['#006623','Base'],['#01C544','Accent'],['#ADADAF','Neutral']]],
   ['p','Typography: Poppins for the interface, Poltawski Nowy as a secondary face. A consistent line-and-fill icon set, rounded cards and pill-shaped buttons.'],
   ['img',A+'styleguide.jpg','Style guide and core screens'],
  ]],
  ['Final screens',[
   ['img',A+'screens.jpg','Schedule a donation, sign-up, NGO list, confirmation, distribution photos'],
   ['img',A+'profile.jpg','Caterer details, donor profile, previous donations and impact'],
  ]],
 ]},

walls:{title:'The Walls',area:'Experience design',year:'2025',cover:'img/projects/walls/inside.jpg',
 lede:'An exploration of presence, absence, intimacy, and the spaces in between.',
 facts:[['Context','Science & Liberal Arts, NID'],['Duration','1 week'],['Year','2025'],['Type of work','Spatial design · Sound design · Interactive installation'],['Inspiration','Mathilukal by Vaikom Muhammad Basheer'],['Medium','Immersive spatial installation'],['Team','Chirag, Dharvi, Hrithwik, Rishika, Preksha, Sowmya, Yashwant']],
 tldrLabels:['The story','The installation','On either side of the wall'],
 tldr:['In Basheer’s Mathilukal, a prisoner falls in love with Narayani, a woman imprisoned on the other side of a wall. They never see each other, yet their conversations make someone physically absent feel remarkably present.',
       'An enclosed, circular installation where the walls themselves become living surfaces, carrying fragments of conversations between the two characters.',
       'From the inside, visitors read the complete conversations. From the outside, the same text appears fragmented, reduced to isolated words, while a soundscape recreates the world beyond the prison.'],
 sections:[
  ['Project overview',[
   ['lead','Inspired by The Walls (Mathilukal) by Vaikom Muhammad Basheer, this project explores the paradox of human connection in the presence of physical separation.'],
   ['p','The novella follows a prisoner who develops an intimate relationship with a woman, Narayani, imprisoned on the other side of a wall. Although they never see each other, their conversations create a deep emotional connection. The wall separates their bodies but becomes the very medium through which their relationship grows. Their voices, shared thoughts, and anticipation make someone physically absent feel remarkably present.'],
   ['grid',[[W+'poster.jpg','The Living Wall, exhibit poster'],[W+'hand-shadow.jpg','A visitor’s hand on the wall, seen from outside']],2],
   ['video',W+'film.mp4',W+'film-poster.jpg','The installation, with its soundscape'],
  ]],
  ['The installation',[
   ['p','We translated this idea into an enclosed, circular installation where the walls themselves become living surfaces, carrying fragments of conversations between the two characters.'],
   ['img',W+'outside.jpg','Outside the wall'],
   ['p','The experience changes depending on which side of the wall you occupy. From the inside, visitors can read the complete conversations, revealing the emotional depth and intimacy developing between the characters. From the outside, the same text appears fragmented and disconnected, reduced to isolated words without context or meaning.'],
   ['grid',[[W+'inside.jpg','Inside the wall'],[W+'hands-on-cloth.jpg','Hands meeting through the cloth'],[W+'the-space.jpg','The wall in the room']],3],
   ['p','The surrounding soundscape recreates the world beyond the prison: roads, everyday activities, and fragments of life that the prisoner can hear, imagine, and long for, but cannot physically experience. Hand movements and gestures represent the emotional intimacy between the characters, allowing a connection to emerge through touch and movement despite their physical separation.'],
   ['img',W+'making.jpg','Putting the projection and sound together'],
  ]],
  ['The underlying thought',[
   ['p','The beauty of their relationship lies in its incompleteness. They never meet, and their connection exists entirely through imagination, anticipation, and conversation. Ironically, when the prisoner is finally released, the possibility of this relationship disappears. The wall that once kept them apart was also what brought them together.'],
   ['quote','Sometimes, the presence of someone is felt most deeply through their absence.'],
   ['credits','The Living Wall, an exhibit by','Chirag · Dharvi · Hrithwik · Rishika · Preksha · Sowmya · Yashwant'],
  ]],
 ]},

invisible:{title:'The Invisible Boundaries',area:'Experience design',year:'2025',cover:'img/covers/08-invisible-cover.jpg',
 lede:'An exploration of social exclusion through everyday spaces.',
 facts:[['Context','Science & Liberal Arts, NID'],['Duration','1 week'],['Year','2025'],['Type of work','Social research · Critical design · Spatial installation'],['Focus areas','Social inclusion · Class · Spatial exclusion'],['Medium','Interactive installation']],
 tldrLabels:['The question','Two installations','The experience'],
 tldr:['How can spaces that are supposedly open to everyone still make certain people feel unwelcome, excluded, or out of place?',
       'The Unreachable, set in public space: a hand reaching for aspirational products behind a transparent barrier. The Uninvited, set in private space: a domestic worker seated apart from the family gathering she helped create.',
       'Visitors move between the two scenes and feel how exclusion can be embedded in the design of a space, its social expectations, and the invisible boundaries that determine who belongs.'],
 sections:[
  ['Project overview',[
   ['lead','As part of the Science and Liberal Arts course, we explored how society treats people differently based on their identities and socioeconomic backgrounds. We questioned how spaces that are supposedly open to everyone can still make certain people feel unwelcome, excluded, or out of place.'],
   ['p','Exclusion isn’t always communicated through signs, rules, or explicit restrictions. Sometimes, it is embedded in the design of a space, its social expectations, and the invisible boundaries that determine who belongs.'],
   ['p','Through two installation concepts, we explored how these boundaries operate in both public and private spaces.'],
   ['img',I+'team.jpg','The team with the installations'],
  ]],
  ['The Unreachable',[
   ['meta','Public spaces'],
   ['p','Malls and high-end retail stores are designed as public-facing spaces, seemingly accessible to everyone. Yet, the experience of these spaces is not the same for everyone. A person from a lower economic background may enter a mall, but rarely experiences it with the same freedom and sense of belonging as someone who can afford what it offers.'],
   ['p','We questioned this contradiction through an installation depicting a hand reaching out towards aspirational products such as perfumes, watches, shoes, fast food, and iPhones. A transparent yet visible barrier separates the hand from the objects, making them physically visible but perpetually unreachable.'],
   ['grid',[[I+'unreachable.jpg','The hand, the barrier and the things beyond it'],[I+'film.mp4','The Unreachable in use']],2],
   ['p','The installation questions whether a space can truly be public when its design, social codes, and economic expectations make some people feel that they do not belong.'],
  ]],
  ['The Uninvited',[
   ['meta','Private spaces'],
   ['p','The second installation explored the conditional belonging of domestic workers within the homes they help maintain.'],
   ['p','A domestic worker cooks, cleans, serves, and becomes deeply involved in the everyday functioning of a household. She may even be treated as part of the family. Yet, when guests arrive, her position quietly shifts. She prepares the food, serves everyone, clears the table, and eventually has her tea or meal separately, often in the kitchen.'],
   ['p','We recreated a living-room scene where a family enjoys tea and snacks, while the domestic worker sits in a distant corner, able to see the gathering but never truly participate in it. The objects and refreshments carry traces of her labour, yet she remains excluded from the very experience she helped create.'],
   ['img',I+'uninvited.jpg','The living room: chairs, a rug, tea for the family'],
   ['grid',[[I+'sit-here.jpg','Her seat, a little apart, with her own cup'],[I+'visitors-1.jpg','From the corner seat'],[I+'visitors-2.jpg','Visitors moving between the two installations']],3],
   ['p','A seemingly ordinary domestic arrangement becomes an invisible boundary within a private space, questioning the difference between being present and being included.'],
  ]],
  ['The larger question',[
   ['quote','If someone is allowed into a space but never made to feel that they belong, is that space truly inclusive?'],
  ]],
 ]},

rapid:{title:'Rapid Prototyping',area:'Experience design',year:'2025',cover:'img/covers/10-rapid-cover.jpg',
 lede:'Designing experiences that make you feel something.',
 facts:[['Context','Intensive workshop'],['Duration','2 weeks'],['Year','2025'],['Type of work','Rapid prototyping · Interaction design · Spatial installation'],['Focus areas','Affect · Human behaviour · Sensory experiences · Experimentation'],['Tools & materials','Arduino · Motors · Sound · Physical materials · Interactive prototyping']],
 tldrLabels:['The workshop','How we worked','What stayed with me'],
 tldr:['A two-week intensive workshop with a visiting faculty: a new constraint every day, to be turned into an experience that evokes a specific emotion or feeling.',
       'Around 4–5 hours per exercise: experimenting quickly, testing ideas with people, observing their responses, and iterating. Five exercises: Disgust, Nostalgia, Enchantment, Guilt and a fleeting moment.',
       'An experience doesn’t have to be elaborate to be meaningful. Sometimes, all it takes is a sound, a familiar drawing, a change in perspective, or a rock that decides to fly.'],
 sections:[
  ['Overview',[
   ['lead','A two-week intensive workshop with a visiting faculty, where we were given a series of constraints every day and challenged to translate them into experiences that evoke specific emotions or feelings.'],
   ['p','Working within extremely short timelines of approximately 4–5 hours per exercise, we explored how objects, sounds, interactions, and spatial interventions could influence human emotions. The emphasis was not on arriving at a perfect solution but on experimenting quickly, testing ideas with people, observing their responses, and iterating.'],
   ['p','Each exercise pushed us to think beyond conventional design outcomes and explore the emotional potential of everyday objects and overlooked spaces.'],
  ]],
  ['Disgust',[
   ['meta','Object: <b>Headphones</b> · Emotion: <b>Disgust</b>'],
   ['p','I began by identifying common triggers of disgust: unpleasant textures, bodily fluids, odours, and sounds such as chewing, slurping, and vomiting. The challenge was to translate these triggers into an interaction using headphones.'],
   ['h3','Iteration 1 — Touch'],
   ['p','I applied mustard sauce to the inner ear cushions and played loud music to attract passersby. The intention was for people to discover the sticky substance unexpectedly. However, responses were inconsistent. Some didn’t notice it, while others mistook it for sweat or water.'],
   ['h3','Iteration 2 — Visual Association'],
   ['p','I placed a realistic clay representation of poop beside the headphones. This immediately repelled people, but it also discouraged them from interacting with the installation altogether.'],
   ['img',R+'disgust.jpg','The headphones, with a clay companion'],
   ['h3','Iteration 3 — Sound and Surprise'],
   ['p','For the final iteration, I returned to the primary function of headphones: listening. They initially played pleasant music, attracting people to wear them. Once worn, the audio abruptly switched to unpleasant bodily sounds: chewing, slurping, farting, and other gross noises.'],
   ['p','This produced the strongest reactions: startled expressions, awkward laughter, immediate removal, and plenty of “eww!”'],
   ['video',R+'disgust.mp4',R+'disgust-poster.jpg','Iteration 3, with sound'],
   ['learn','Timing was more important than the trigger itself. Disgust worked best when curiosity first encouraged participation and the unpleasant stimulus arrived unexpectedly.'],
  ]],
  ['Nostalgia',[
   ['meta','Constraint: <b>Use a tabletop to evoke nostalgia.</b>'],
   ['p','I wanted to recreate the carefree feeling of childhood, particularly those familiar drawings almost every Indian schoolchild has made at some point.'],
   ['p','I covered an entire tabletop with paper and drew the classic childhood landscape: mountains, a river flowing between them, a sun peeking through the mountains, a little house, and trees scattered around. The drawing acted as a starting point, encouraging people to pick up a pen and scribble freely, just as they would have in school.'],
   ['grid',[[R+'nostalgia-drawing.jpg','Scribbling into the childhood landscape'],[R+'nostalgia-table.jpg','Feel free to interact']],2],
   ['h3','Iteration 2 — Bringing Back Childhood Games'],
   ['p','To give people more reasons to engage, I introduced familiar games usually found on the last pages of school notebooks: FLAMES, X and O, connecting dots, and other pen-and-paper games.'],
   ['p','This changed the interaction considerably. People began gathering around the table, playing with one another, adding their own drawings, and reminiscing about school days.'],
   ['img',R+'nostalgia-crowd.jpg','People gathering around the table'],
   ['learn','Nostalgia doesn’t always need to be triggered through photographs or memories. Sometimes, a familiar activity is enough to bring back an entire feeling. Giving people a starting point made participation easier and more spontaneous.'],
  ]],
  ['Enchantment',[
   ['meta','Constraint: <b>Transform the campus ramp into an enchanting experience.</b>'],
   ['p','Working in pairs, we were assigned a ramp area on campus and challenged to make people feel enchanted.'],
   ['p','Instead of using the ramp slope itself, we chose the overlooked space underneath it. Our idea was to transform an ordinary passage into a miniature surreal world, making visitors feel as though they had suddenly become smaller.'],
   ['p','We covered the ceiling with oversized lily pads, creating the impression of a lush green canopy. Leaves were arranged at different heights, some close to the ceiling and others hanging lower, with green string-like roots descending towards the floor.'],
   ['p','We complemented the installation with reflections of light that evoked water and a gentle soundtrack of water droplets.'],
   ['p','The result was an unexpectedly immersive space. People slowed down, looked around, and some even lay down to experience the canopy from below.'],
   ['grid',[[R+'enchantment.jpg','Looking up: lily pads and reflections of water'],[R+'enchantment.mp4','The canopy, with the light moving over it']],2],
   ['learn','Enchantment can come from changing someone’s perception of an otherwise familiar space. Rather than adding something spectacular, we altered the scale and atmosphere of an existing environment.'],
  ]],
  ['Guilt',[
   ['meta','Constraint: <b>Use the sound of the word “Hi” to make someone feel guilty.</b>'],
   ['p','We explored how something as simple and welcoming as a greeting could become emotionally overwhelming when ignored or silenced.'],
   ['p','We created an interactive screen filled with floating “Hi” bubbles, each containing a recording of a different person saying hello. Participants were invited to pop the bubbles and listen to the voices.'],
   ['p','As more bubbles appeared, the screen gradually became crowded with greetings. Eventually, a “Silence All” button appeared. Before confirming, participants were asked to listen once more before silencing the voices.'],
   ['p','Once they chose to silence them, reflective messages appeared, prompting them to reconsider the decision.'],
   ['img',R+'guilt-mess.jpg','Testing in the mess'],
   ['h3','What happened?'],
   ['p','We tested the installation in three different contexts:'],
   ['list',['Mess: Participants were initially confused but understood the intention after reading the final messages. Their reported guilt was relatively mild.','Corridor: Responses varied. One participant treated it like a game, while another connected the interaction to an ongoing protest and experienced a stronger emotional response.','Studio: The private setting encouraged deeper engagement. The participant independently associated silencing the voices with guilt and reported the strongest emotional response.']],
   ['learn','The same interaction can evoke entirely different emotions depending on the environment, context, and participant’s interpretation. The space in which an experience happens is as important as the interaction itself.'],
  ]],
  ['A fleeting moment',[
   ['meta','Constraint: <b>Create a fleeting experience using a rock.</b>'],
   ['p','Under a staircase in our academic block was a space filled with pebbles. Students passed by it every day, rarely stopping to notice it. We wanted to create a small moment of wonder in this otherwise overlooked space.'],
   ['p','Our idea was simple: make an ordinary rock levitate.'],
   ['p','Using an Arduino and a motor mechanism mounted along the staircase handrail, we made a single pebble move up and down, appearing to rise out of the pool of stones and travel towards the top of the staircase before returning.'],
   ['p','There was no elaborate interaction, instruction, or prolonged engagement. Just an unexpected movement that made someone pause, look twice, experience a moment of amazement, and continue with their day.'],
   ['video',R+'fleeting.mp4',R+'fleeting-poster.jpg','The pebble rising out of the stones'],
   ['learn','Not every experience needs to demand attention or last a long time. Sometimes, a few seconds of unexpected wonder are enough to interrupt someone’s routine and make an otherwise ordinary moment memorable.'],
  ]],
  ['Reflections',[
   ['lead','Looking back, what surprised me most was how quickly we could turn an idea into an experience, and how quickly our assumptions could fall apart.'],
   ['p','Almost every project evolved after observing just a handful of people interact with it. Sometimes the intended emotion emerged, sometimes it didn’t, and sometimes participants interpreted the experience in ways we had never anticipated.'],
   ['p','The feedback sessions were particularly valuable. We experienced each other’s installations, discussed our individual responses, and shared suggestions for improvement. It made me realise that designing an experience is not just about what I intend someone to feel, but also about what they actually feel.'],
   ['p','These two weeks pushed me out of the hesitation that often comes with prototyping. I learnt to trust experimentation, build with whatever was available, embrace unexpected outcomes, and test ideas before becoming too attached to them.'],
   ['quote','Most importantly, I learnt that an experience doesn’t have to be elaborate to be meaningful. Sometimes, all it takes is a sound, a familiar drawing, a change in perspective, or a rock that decides to fly.'],
  ]],
 ]},


voice:{title:'Visible / Invisible',area:'HCI research',year:'2022',cover:'img/covers/05-voice-cover.jpg',
 lead:['img/cases/voice/opening.jpg'],
 lede:'Does a voice assistant you can see change how you talk to it?',
 facts:[['Type','HCI research study'],['Year','2022'],['Participants','30'],['Methods','Literature review, pilot, observation, sketches, interviews']],
 tldr:['Voice assistants are moving into walls and ceilings. Without a physical reference point, how do people interact with them?',
       'A study with 30 participants in two scenarios, a visible device and an invisible one, while they worked on other tasks.',
       'Invisible assistants disturbed people less but made far more of them uneasy (74% vs 20%); visible ones earned more trust.'],
 sections:[
  ['Research questions',[
   ['cards',[['Behaviour','How does interaction differ between visible and invisible assistants?'],['Usability','Which design is more usable and comfortable?'],['Challenges','What usability problems appear in each case?'],['Reference point','How does the absence of a physical device affect voice interaction?']],true],
  ]],
  ['Theory',[
   ['cards',[['Gibson’s affordances','Does visibility give clearer cues for interaction?'],['Norman’s mental models','People form expectations from what they can see.'],['Fitts’ law','Does losing a physical target change efficiency?'],['Embodied cognition','How does spatial perception shape voice interaction?']]],
  ]],
  ['Method',[
   ['flow',['Literature review','Pilot study','Observational study','Personal interviews','Analysis']],
   ['grid',[[VO+'v00.jpg','Scenario 1: a visible assistant'],[VO+'v01.jpg','Scenario 2: an invisible assistant']],2,'4/5'],
   ['compare',[['First approach','Participants simply conversed with the assistant in both scenarios.'],['Refined after the pilot','Participants did a task (writing, reading) while talking to the assistant, like real life.']]],
   ['p','The pilot showed that, with nothing else to do, people faced the visible device and searched the room for the invisible one. Adding a task made commands more natural, and showed that people asked an invisible assistant different things because they didn’t know what it could do.'],
  ]],
  ['What people imagine is listening',[
   ['p','Participants sketched what they thought the invisible assistant was.'],
   ['stats',[['17','found an object they believed was the assistant'],['6','imagined several agents connected to the cloud'],['5','pictured one agent listening to the whole room'],['4','felt a server somewhere was replying'],['2','thought the agents listened to each other']]],
   ['grid',[[VO+'v02.jpg','An object believed to be the agent'],[VO+'v04.jpg','Agents connected to the cloud'],[VO+'v05.jpg','One agent listening to the room']],3,'3/2'],
  ]],
  ['Results',[
   ['bars',[['Disturbance during the task',27,70],['Facing the device while commanding',23,77],['Seeing the device as a different person',13,40],['Felt uneasy while interacting',74,20]],['Invisible','Visible']],
   ['quote','“I was talking to the air and I thought someone was watching me. It was Weird.”','10th grade student'],
   ['quote','“Felt comfortable while giving order to the device kept in front, cause here I know whom I’m talking too. Also did not know what to command the invisible assistant. Was confused about it’s capability.”','IT engineer at Oracle'],
   ['quote','“I was busy with my work even when giving command to the invisible device, did not distract me from my work. On the other hand, if the visible assistant did not follow the instructions, I looked at it and repeated.”','Student at DA-IICT'],
  ]],
  ['Inferences',[
   ['cards',[['Visibility builds confidence','People can see where the response comes from; invisible systems create hesitation about whether anything is listening.'],['Missing affordances mean trial and error','Without physical cues, people adjust by guessing.'],['More load, more errors','With invisible assistants people must remember where to speak and check replies.'],['Control and trust','Visible devices feel easier to control and leave; invisible ones lowered trust.']],true],
  ]],
 ]},

videogames:{title:'Video Games and Cognition',area:'HCI research',year:'2024',cover:'img/covers/06-videogames-cover.jpg',
 lede:'Does playing actually change reaction time and mouse accuracy, measured directly?',
 facts:[['Context','B.Tech project, DA-IICT'],['Mentor','Prof. Kalyan Sasidhar'],['Team','Preksha Anand, Abhimanyu Negi'],['Duration','1-week pilot + 7-week experiment'],['Year','2024']],
 tldr:['Research on games and wellbeing is inconclusive, mostly because it relies on self-assessment.',
       'A 7-week experiment: 30 participants in four experience groups played a shooter twice a week and took reaction-time and mouse-accuracy tests before and after every session.',
       'Every group improved; the least experienced improved most (reaction time 346 → 281 ms) while professionals barely moved.'],
 sections:[
  ['Why this study',[
   ['stats',[['3.07B','players worldwide'],['$282B','industry valuation']]],
   ['p','Studies disagree on whether games help or harm, because most use self-reported measures. We chose to measure cognition directly, using mental chronometry, on the same people over many sessions.'],
   ['grid',[[VG+'active-gamers.jpg','Number of active players'],[VG+'revenue.jpg','Revenue of the gaming industry']],2,'4/3'],
  ]],
  ['Method',[
   ['steps',[['Survey','A form across ages to understand gaming experience.'],['Grouping','30 participants in four groups: no experience (0 h/week), beginner (1–2), amateur (3–4), professional (5+).'],['Pilot, 1 week','Different genres and tests, to choose the right game and measures.'],['Experiment, 7 weeks','Call of Duty 4: Modern Warfare, two 30-minute sessions a week, tests before and after each session.']]],
   ['grid',[[VG+'experience.jpg','Experience distribution'],[VG+'age.jpg','Age distribution'],[VG+'gender.jpg','Gender distribution']],3,'4/3'],
   ['h3','What we measured'],
   ['compare',[['Reaction time','How quickly someone responds to a stimulus, along the perceive-act cycle: encoding + decision + response.'],['Mouse accuracy','Hitting targets that change size and vanish, based on Fitts’ law and the Hick-Hyman law.']]],
   ['grid',[[VG+'perceive-act.jpg','The perceive-act cycle'],[VG+'laws.jpg','Fitts’ law and the Hick-Hyman law in the test']],2,'4/3'],
  ]],
  ['Findings',[
   ['h3','Reaction time, first session → last (lower is better)'],
   ['stats',[['346 → 281','ms, no experience'],['306 → 255','ms, beginners'],['261 → 224','ms, amateurs'],['230 → 214','ms, professionals']]],
   ['img',VG+'box-rt.jpg','Reaction time before and after playing, by group'],
   ['h3','Mouse accuracy score, first week → last (higher is better)'],
   ['stats',[['170 → 222','no experience'],['200 → 246','beginners'],['252 → 280','amateurs'],['300 → 309','professionals']]],
   ['img',VG+'box-ma.jpg','Mouse accuracy before and after playing, by group'],
  ]],
  ['How the groups compare',[
   ['p','Bland-Altman analysis showed two pairs that behave alike: no-experience with beginners, and amateurs with professionals. The widest gap is between no-experience and professionals.'],
   ['stats',[['84.46','mean difference, no experience vs professionals'],['24.31','no experience vs beginners'],['19.66','amateurs vs professionals']]],
   ['grid',[[VG+'ba-never-pro.jpg','No experience vs professionals'],[VG+'ba-never-beginner.jpg','No experience vs beginners'],[VG+'ba-amateur-pro.jpg','Amateurs vs professionals']],3,'4/3'],
  ]],
  ['My contribution',[
   ['list',['Survey analysis','Explaining the experiment design to participants','Running and observing sessions for amateur and professional players','Bland-Altman and box-plot analysis','Data visualisation']],
  ]],
  ['Limitations',[
   ['p','Thirty participants, two sessions a week and seven weeks give limited data. More participants across ages and experience levels, more sessions and a longer run would support regression and stronger conclusions.'],
  ]],
  ['The paper',[['p','The full B.Tech report, with the literature review, every chart and the statistical analysis.'],['links',[['Read the paper (PDF) →',VG+'paper.pdf']]]]],
 ]},
};
// the order used for "next project"
const ORDER=['dataprison','nestlink','weightofsilence','walls','invisible','rapid','manta','annsetu','voice','videogames'];


/* ---------------------------------------------------------------------
   THEMES: each project's own visual language, taken from the project.
   fonts = Google Fonts families to load. */
const THEMES={
  // the installation itself: near-black void, bone white, signal red, Helvetica
  dataprison:{bg:'#050608',surface:'#0e1013',line:'rgba(232,230,223,.14)',ink:'#e8e6df',text:'#c9c7c0',muted:'#8b8d92',accent:'#e0392d',on:'#fff',
    hf:'"Helvetica Neue",Helvetica,Arial,sans-serif',bf:'"Helvetica Neue",Helvetica,Arial,sans-serif',hw:700,hls:'-.03em',hcase:'uppercase',r:'0px'},
  // its own page: white, one orange, Cormorant Garamond with IBM Plex Mono labels
  weightofsilence:{bg:'#ffffff',surface:'#fff3ea',line:'rgba(0,0,0,.12)',ink:'#111',text:'#2b2b2b',muted:'#6d6d6d',accent:'#FF6F00',on:'#fff',
    hf:'"Cormorant Garamond",Georgia,serif',bf:'"Cormorant Garamond",Georgia,serif',lf:'"IBM Plex Mono",monospace',hw:400,hls:'-.01em',bs:'19.5px',r:'2px',
    fonts:['Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400','IBM+Plex+Mono:wght@400;500']},
  // the lamp at night: warm dark room, amber and coral glow, Poppins
  nestlink:{bg:'#17120f',surface:'#211a16',line:'rgba(255,232,181,.13)',ink:'#fff6ea',text:'#e5d8c8',muted:'#a8978a',accent:'#ffb36b',on:'#17120f',
    hf:'Poppins,sans-serif',bf:'Poppins,sans-serif',hw:600,hls:'-.025em',r:'14px',lcase:'uppercase',
    glow:'radial-gradient(60% 40% at 80% 0%,rgba(255,140,90,.18),transparent 70%),radial-gradient(50% 35% at 10% 12%,rgba(255,200,120,.08),transparent 70%)',
    fonts:['Poppins:wght@400;500;600;700']},
  // cloth and projected words in a dark hall: charcoal, linen, warm projector light, a book serif
  walls:{bg:'#1b1a18',surface:'#25231f',line:'rgba(233,226,211,.15)',ink:'#efe8d8',text:'#d6cebd',muted:'#9a927f',accent:'#f2c46d',on:'#1b1a18',
    hf:'Newsreader,Georgia,serif',bf:'Newsreader,Georgia,serif',hw:400,hls:'-.015em',bs:'18.5px',r:'2px',
    fonts:['Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400']},
  // gallery walls and signage: white, black type, the red of "Right to Admission", bold grotesk
  invisible:{bg:'#f6f5f2',surface:'#ffffff',line:'#dcd9d2',ink:'#111',text:'#2a2a2a',muted:'#6a6a6a',accent:'#d32f2f',on:'#fff',
    hf:'Archivo,sans-serif',bf:'Archivo,sans-serif',hw:800,hls:'-.025em',hcase:'uppercase',r:'0px',
    fonts:['Archivo:wght@400;500;600;800']},
  // a sketchbook: white paper, marker colours, handwritten headings
  rapid:{bg:'#fdfcf8',surface:'#ffffff',line:'#e6e1d6',ink:'#1d1d1d',text:'#333',muted:'#777',accent:'#e4572e',accent2:'#2a9d55',on:'#fff',
    hf:'"Patrick Hand",cursive',bf:'Karla,sans-serif',hw:400,hls:'0',lcase:'none',lls:'.02em',r:'8px',
    fonts:['Patrick+Hand','Karla:wght@400;500;600;700']},
  // its own page: the abyss, deep navy panels, bioluminescent cyan, Montserrat and Inter
  manta:{bg:'#030914',surface:'#0a1d36',line:'rgba(87,226,240,.18)',ink:'#ffffff',text:'#d6e6f2',muted:'#8aa3b8',accent:'#4fe3f0',on:'#030914',
    hf:'Montserrat,sans-serif',bf:'Inter,sans-serif',hw:600,hls:'-.02em',r:'18px',
    glow:'radial-gradient(70% 45% at 50% 0%,rgba(79,227,240,.12),transparent 70%),linear-gradient(180deg,#061428 0,#030914 900px)',
    fonts:['Inter:wght@300;400;500;600','Montserrat:wght@500;600;700']},
  // its own style guide: white, forest green and bright green, Poltawski Nowy and Poppins, round corners
  annsetu:{bg:'#ffffff',surface:'#e1f4e8',line:'#c5ead2',ink:'#0f3a1f',text:'#1d3a28',muted:'#5c6f63',accent:'#006623',accent2:'#01c544',on:'#fff',
    hf:'"Poltawski Nowy",Georgia,serif',bf:'Poppins,sans-serif',hw:700,hls:'-.01em',r:'28px',
    fonts:['Poltawski+Nowy:wght@600;700','Poppins:wght@400;500;600']},
  // its own page: lavender wash, deep indigo ink, violet and cyan for visible and invisible
  voice:{bg:'#F0EFFC',surface:'#ffffff',line:'#DEDCF7',ink:'#1D1A55',text:'#2D2A63',muted:'#5f5c9a',accent:'#4B3FC4',accent2:'#52BCDD',on:'#fff',
    hf:'Montserrat,sans-serif',bf:'"Work Sans",sans-serif',hw:800,hls:'-.03em',r:'16px',
    fonts:['Montserrat:wght@500;700;800','Work+Sans:ital,wght@0,400;0,500;0,600;1,400']},
  // the B.Tech paper: white page, black ink, a scholarly serif, link blue
  videogames:{bg:'#ffffff',surface:'#f6f6f4',line:'#dddddd',ink:'#000',text:'#1a1a1a',muted:'#555',accent:'#1f3a93',on:'#fff',
    hf:'"STIX Two Text",Georgia,serif',bf:'"STIX Two Text",Georgia,serif',hw:600,hls:'-.01em',lcase:'none',lls:'.02em',bs:'18.5px',r:'0px',
    fonts:['STIX+Two+Text:ital,wght@0,400;0,600;1,400']},
};

