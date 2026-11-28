/* WALS Foundation website.
   Content comes from walsfoundation.org (read 28 November 2026), the 2025 brand book,
   the audited financial statements for 2025 and foundation updates up to 25 November 2026. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const LIVE='https://www.walsfoundation.org';
const EMAIL='info@walsfoundation.org';
const WHATSAPP='https://wa.link/a0ywml';
const EXCURSION=new Date(2026,11,4,23,59);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Photographs ----------
   Sharp originals load from the same storage the current website uses.
   If one cannot load, the local copy named second is shown instead. */
const CDN='https://storage.googleapis.com/wals_admins_test/';
const remote=(dir,ext='jpg')=>CDN+dir+'/'+dir+'.'+ext;
const loc=n=>'assets/photos/'+n+'.webp';
const P={
 meeting:[remote('community_16x9_6649a7495e'),'community-meeting','A community meeting under a shelter in Onakwase'],
 study:[remote('education_16x9_dabcb83804'),'community-meeting','A tutor working through a lesson with a pupil'],
 tablet:[remote('gloria_1x1_61d92fa5a5'),'community-meeting','A pupil learning on a tablet'],
 involved:[remote('get_involved_3x4_8bb1fd4574'),'community-meeting','Three young women wearing face masks, photographed together'],
 visit:[remote('onakwase_visit_1x1_3b0c79f667'),'community-meeting','Residents gathered during a visit to Onakwase'],
 school:[remote('onakwase_jhs_1x1_ca33a7849e'),'onakwase-road','A school block beside an open field in Onakwase'],
 farm:[remote('onakwase_farm_1x1_81118b486d'),'field-farmer','A visit to a plantain farm'],
 assess:[remote('llp_test_2_1x1_ef7fb1647e'),'community-meeting','A team member going through papers with a pupil'],
 assess2:[remote('llp_test_1x1_7e04f788da'),'community-meeting','A team member reviewing worksheets with a pupil'],
 farmer:[remote('interacting_with_farmer_1x1_ef123dc644','jpeg'),'field-farmer','A WALS team member learning from a farmer'],
 sign:[remote('onakwase_community_16x9_455cbfdece'),'onakwase-road','The community signboard at Onakwase'],
 llp:[remote('llp_onakwase_16x9_25281cc379'),'community-meeting','Children and two mentors in the leadership programme'],
 numeracy:[remote('num_and_lang_onakwase_llp_16x9_6d0f6f3623'),'community-meeting','Pupils learning with tablets outdoors'],
 sponsor:[remote('financial_sponsorship_3x2_f51f8ee6a3'),'community-meeting','A pupil smiling at a classroom desk'],
 minutes:[remote('learning_minutes_3x2_012f3e64e4'),'community-meeting','Two pupils reading a word on a tablet'],
 kpsign:[remote('kofi_pare_16x9_ed59315d79'),'kofi-pare-land','A signboard that reads Kofi Pare'],
 land:[loc('kofi-pare-land'),'kofi-pare-land','Open land and homes in Kofi Pare'],
 river:[loc('river-ayensu'),'river-ayensu','The River Ayensu with palm trunks along its banks'],
 road:[loc('onakwase-road'),'onakwase-road','The road through Onakwase']
};
const img=(k,extra='loading="lazy"',alt)=>`<img src="${P[k][0]}" data-local="${loc(P[k][1])}" alt="${alt??P[k][2]}" ${extra}>`;
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.local&&!i.src.endsWith(i.dataset.local))i.src=i.dataset.local},true);
const shot=(k,cap='',cls='',ring=false)=>`<figure class="shot ${cls} rise">${ring?'<i class="ring"></i>':''}<div class="f">${img(k)}</div>${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
const MARK=(cls='r',white=false)=>`<img class="mark ${cls}" src="assets/logos/wals-symbol${white?'-white':''}.svg" alt="">`;

/* ---------- Helpers ---------- */
const money=(n,d=0)=>'GHS '+n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const day=t=>{const d=new Date(t);return d.getUTCDate()+' '+MONTHS[d.getUTCMonth()]+' '+d.getUTCFullYear()};
const clock=t=>{const d=new Date(t),h=d.getUTCHours();return ((h%12)||12)+':'+String(d.getUTCMinutes()).padStart(2,'0')+(h<12?' am':' pm')};
const head=(kicker,title,lede='',right='')=>`<div class="head rise"><div><p class="kicker">${kicker}</p><h2>${title}</h2>${lede?`<p class="lede">${lede}</p>`:''}</div>${right}</div>`;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function copyText(t){const no=()=>toast('Copying did not work. Please type it.');navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast('Copied'),no):no()}
function share(){const d={title:document.title,url:location.href};if(navigator.share)navigator.share(d).catch(()=>{});else copyText(location.href)}
const ICON={
 heart:'<path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7 4 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4 20 4 22.4 7 21.2 10.6 19.5 15.4 12 20 12 20z"/>',
 hand:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M19 8v6M16 11h6"/>',
 link:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.5 1.5"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1.5-1.5"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2 6 6M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'
};
const ic=(n,s=26)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- Causes ---------- */
const ACT=[
 {d:15,m:'Jun',y:2025,t:'Mastery of numeracy and literacy skills with Khan Academy',causes:['leadership','numeracy']},
 {d:1,m:'Jun',y:2025,t:'Extra classes and supervision from local teachers',causes:['onakwase','kofi-pare','leadership','numeracy']}
];
const CAUSES={
 onakwase:{type:'communities',kind:'Community',name:'Onakwase',img:'sign',liveId:'cm1',liveName:'Onakwase',map:'https://www.google.com/maps/@5.94,-0.58,15z',
  sum:'A rural community of about 1,000 people with one school and no health facility. It is the first community where we started.',
  facts:[['Region','Eastern Region'],['District','Ayensuano District'],['Residents','About 1,000'],['School','Onakwase D/A Primary and Junior High'],['Health facility','None in the community'],['Travel','Mainly on foot or by motorcycle']],
  intro:['Onakwase is a rural community in the Ayensuano District of Ghana’s Eastern Region, about two hours northwest of Nsawam. It is home to roughly 1,000 residents.','Education is provided by a single school, the Onakwase D/A Primary and Junior High School, which serves children from kindergarten through junior high. There is no health facility, so residents rely on the clinic in nearby Kofi Pare or other surrounding towns.','Water comes from a borehole in the community, the River Ayensu, a small spring called Kwaku Sakyi that flows from the rocks, and Obisi, a pond fed by rain.','The community falls under the Coaltar sub district. It has a chief and a queen mother, under the Akyem Abuakwa Traditional Area.'],
  problem:['Most households have low incomes. Farming is mainly for subsistence, with limited access to markets and final consumers.','Education is centred in a basic three unit classroom block without other facilities. Teachers often struggle with low motivation and inadequate resources, and learning outcomes remain low.','Support structures for education, health and economic opportunity are weak. Traditional leaders and assembly representatives do not live in the community.','Many young people move to cities such as Accra and Tema and often end up in low paying jobs.','The poor road network and a lack of vehicles make nearby towns hard to reach.'],
  solution:['A long term leadership program','An effective basic education program','A farmers’ cooperative','A potable water project'],
  impactTitle:'Impact',impact:['Our ongoing impact includes supporting education from primary through tertiary levels, providing access to safe drinking water through a piped borehole system managed by a local water committee, and partnering with other organisations to improve health services, with a special focus on the needs of girls.'],
  photos:['sign','school','visit','farm','farmer','river','road','meeting']},
 'kofi-pare':{type:'communities',kind:'Community',name:'Kofi Pare',img:'kpsign',liveId:'cm2',liveName:'Kofi Pare',map:'https://www.google.com/maps/@5.95,-0.57,15z',
  sum:'About 3,000 people and five schools. According to the chief, better health services are the most urgent priority.',
  facts:[['Region','Eastern Region'],['District','Ayensuano District'],['Residents','About 3,000'],['Distance','About 30 minutes’ drive from Asamankese'],['Schools','Five, including two private'],['Clinic','A CHPS compound staffed only by nurses']],
  intro:['Kofi Pare is a rural community in the Ayensuano District of Ghana’s Eastern Region, about thirty minutes’ drive from Asamankese, with an estimated 3,000 people.','Five schools serve the community: Kofi Pare D/A (kindergarten and junior high), Kofi Pare Presby (kindergarten and primary), Kofi Pare R/C (primary and junior high), and two private schools, Royal Academy and Apostolic School Complex.','A Community-based Health Planning and Services (CHPS) compound works as the local clinic. Water comes from boreholes. A market and a taxi station are important hubs, and people travel mainly by motorcycle and taxi.','The community falls under the Coaltar sub district, with a chief and a queen mother under the Akyem Abuakwa Traditional Area.'],
  problem:['Most households depend on subsistence farming with little access to final consumers, and incomes remain low.','Schools struggle with inadequate resources, low teacher motivation and weak learning outcomes.','There is no fully working health facility. The CHPS compound is poorly resourced. According to the chief, improving health services is the most urgent priority.','Roads are in poor condition, and traditional leaders and assembly representatives do not live in the community.','Many young people move to the cities and often find only low paying jobs.'],
  solution:['A long term leadership program','An effective basic education program','A health facility project'],
  impactTitle:'Impact',impact:['LLP learning minutes: we have improved the average time a child spends learning each day from almost nothing to 3 hours.'],
  photos:['kpsign','land']},
 leadership:{type:'programs',kind:'Program',name:'Long-Term Leadership Program',img:'llp',liveId:'pg1',liveName:'Long-term leadership program',map:'https://www.google.com/maps/@5.94,-0.58,15z',
  sum:'We build local leaders who can carry the mission forward in their own communities, walking with them from early primary school.',
  facts:[['Communities','Onakwase and Kofi Pare'],['District','Ayensuano District'],['Intake','10 to 15 children per community'],['Starting point','Class 1 or 2']],
  intro:['The Long-Term Leadership Program builds strong local leaders who can carry our mission forward in their own communities. We help young people gain the skills, values and vision needed to lead lasting change where they live.'],
  problem:['Our goal is to stay in each community for at least twenty years. To do that in many communities at once, we need trusted local leaders. Without people inside each community who can guide and manage the work, the mission cannot continue or grow.'],
  solution:['Begin with the Numeracy and Literacy Project to build strong reading and maths skills.','Continue with support and guidance through high school and university.','Take part in leadership and mentoring programmes that teach our mission and values.','Return to their communities to manage projects and lead others.'],
  impactTitle:'Impact so far',impact:['Financed 20 individuals from class 1 to various levels of education.','Closed the learning gap for participants by providing supervision and learning resources.','Successfully helped multiple individuals qualify for high school education.'],
  photos:['llp','assess','assess2','sponsor','minutes']},
 numeracy:{type:'projects',kind:'Project',name:'Numeracy and Literacy Project',img:'numeracy',hero:'tablet',liveId:'pj2',liveName:'Numeracy %26 Literacy project',map:'https://www.google.com/maps/@5.94,-0.58,15z',goal:{target:2000,raised:0},
  sum:'Tablets, local teachers and extra classes help children in the leadership programme improve their reading and maths.',
  facts:[['Communities','Kofi Pare and Onakwase'],['Part of','Long-Term Leadership Program'],['District','Ayensuano District']],
  intro:['The Numeracy and Literacy Project helps children in our Long-Term Leadership Program improve their reading and maths. Many start school with weak skills, so we work to give them a strong base for high school and later university.'],
  problem:['In many poor areas, children fall behind in reading and maths early. A child in class four might not be able to read or solve class one work, because they do not get enough help while learning and do not have the right books or tools. Without support they stay behind and miss chances for higher education.'],
  solution:['Give each child a tablet filled with learning materials.','Hire local teachers to guide them.','Teach English sounds, reading and maths through extra classes, so they catch up, pass their exams and move on to high school and beyond.'],
  impactTitle:'Impact so far',impact:['Increased learning hours from near zero to three hours daily.','Closed the learning gap for nine participants, bringing their numeracy and language skills to a level that matches their school level.'],
  photos:['numeracy','study','tablet','minutes','assess']},
 tunasoma:{type:'projects',kind:'Project',name:'Tunasoma reading pilot',img:null,
  sum:'A pilot that helps young children learn to read Twi through play, using an app alongside games, rhymes and stories.',
  facts:[['Pilot community','Budu, Eastern Region'],['Learners','KG 1 children'],['Programme','Effective Basic Education'],['Stage','Pilot']],
  intro:['Tunasoma helps children learn local languages, starting with Twi, through play. The app displays words on screen as children engage with games, rhymes and stories.','The school administration is on board, which has built collaboration among key stakeholders.'],
  problem:['Children need to see, hear and interact with the same words repeatedly, in different ways, to strengthen their ability to recognise and read them. The app’s word list is being matched to the words children meet during the activities.'],
  solution:['An instructor runs two to three sessions with the children within school hours.','The word list is reviewed so the digital part extends the activities.','A supporting application is being developed to collect session logs and videos and review the transcriptions.'],
  impactTitle:'Where it stands',impact:['22 June 2026: Phase 1 highlights shared from sessions at Budu.','29 October 2026: sessions were continuing, with a focus on solving daily operational issues and collecting data for improvement.'],photos:[]},
 clinic:{type:'projects',kind:'Project in planning',name:'Kofi Pare health facility',img:null,
  sum:'We are working with the chief to support the construction of a health facility. Drawings are being prepared with input from doctors.',
  facts:[['Community','Kofi Pare'],['Stage','Architectural drawing'],['Next step','Cost estimate']],
  intro:['Kofi Pare’s CHPS compound is poorly resourced and staffed only by nurses. According to the chief, improving health services is the community’s most urgent priority.'],
  problem:['The community does not have a fully functioning health facility, which makes access to quality health care a pressing concern.'],
  solution:['Work together with the chief and support the construction of a health facility.','Prepare architectural drawings with inputs from doctors, with help from our patron.','Begin cost estimation once the drawings are ready.'],
  impactTitle:'Where it stands',impact:['24 January 2026: discussions with the chief announced.','23 July 2026: a sketch of the clinic was placed on the agenda of our quarterly meeting.','29 October 2026: the architectural drawing was in progress. Cost estimates follow.'],photos:[]}
};
function causeCard(k){const c=CAUSES[k];return `<article class="card">
 <a class="art ${c.img?'':'sym'}" href="#/causes/${k}" aria-label="${c.name}">${c.img?img(c.img,'class="ph" loading="lazy"'):'<img src="assets/logos/wals-symbol-white.svg" alt="">'}</a>
 <div class="bd"><span class="tag">${c.kind}</span><h3>${c.name}</h3><p>${c.sum}</p><div class="acts"><a class="btn sm" href="#/causes/${k}">Read more</a><a class="btn sm line" href="#/donate/${k}">Make donation</a></div></div></article>`}
const TYPES=[['communities','Communities'],['programs','Programs'],['projects','Projects']];
function causeList(t){const l=Object.keys(CAUSES).filter(k=>CAUSES[k].type===t);return `<div class="cards ${l.length>2?'k3':''}">${l.map(causeCard).join('')}</div>`}
function causeTabs(active){return `<div class="tabs" role="tablist" aria-label="Type of cause">${TYPES.map(([k,n])=>`<button role="tab" aria-selected="${k===active}" onclick="setType('${k}',this)">${n}</button>`).join('')}</div><div id="causeList">${causeList(active)}</div>`}
function setType(t,b){b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));$('#causeList').innerHTML=causeList(t)}

/* ---------- Shared blocks ---------- */
const daysLeft=()=>Math.max(0,Math.ceil((EXCURSION-new Date())/864e5)-1);
function appeal(){if(new Date()>EXCURSION)return '';const n=daysLeft();return `<section class="band tight"><div class="wrap"><div class="appeal rise">
 <div class="pic">${img('llp')}</div><div class="tx"><p class="kicker">Current appeal</p><h2>An educational excursion to Osu Castle</h2>
 <p style="margin-top:16px">Some participants in our Long-Term Leadership Program have never been on an excursion to key places in Ghanaian history. We are raising <b>GHS 3,000</b> for an educational trip to several places, including Osu Castle.</p>
 <div class="count"><div><b>${n}</b><span>${n===1?'day to go':'days to go'}</span></div><div><b>4 Dec</b><span>2026</span></div></div>
 <div class="ctas"><a class="btn" href="#/donate/excursion">Support the excursion</a><a class="btn line" href="#/news">Read the updates</a></div></div></div></div></section>`}
const PATH=[['Chosen early','We choose 10 to 15 children from each community, starting from class 1 or 2.'],['Read and count','The Numeracy and Literacy Project builds strong reading and maths skills.'],['Through school','Support and guidance continue through high school and university.'],['Learn to lead','Leadership and mentoring programmes teach our mission and values.'],['Return and lead','They return to manage projects in their communities and lead others.']];
const pathway=()=>`<ol class="path">${PATH.map(([a,b])=>`<li class="rise"><h4>${a}</h4><p>${b}</p></li>`).join('')}</ol>`;
const ways=()=>`<div class="three">
 <a class="way rise" href="#/donate" style="text-decoration:none"><span class="ic">${ic('heart')}</span><h3>Donate</h3><p>Donate towards a specific cause or become a member. You can see our financial transactions line by line.</p><span class="more">Give now</span></a>
 <a class="way rise" href="#/volunteer" style="text-decoration:none"><span class="ic">${ic('hand')}</span><h3>Volunteer</h3><p>Our motto is Everyone Can Help. That includes you.</p><span class="more">Offer your time</span></a>
 <a class="way rise" href="#/partner" style="text-decoration:none"><span class="ic">${ic('link')}</span><h3>Partner with us</h3><p>Partner with us in your focus area, as an organisation, group or individual, within the communities.</p><span class="more">Start a conversation</span></a></div>`;
function phead(o){return `<section class="phead ${o.img?'photo':'deep'}">${o.img?img(o.img,'class="bg" fetchpriority="high"',''):MARK('r',true)}<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/home">Home</a>${(o.trail||[]).map(([h,n])=>`<span>/</span><a href="${h}">${n}</a>`).join('')}<span>/</span><span>${o.crumb}</span></nav><h1>${o.title}</h1>${o.lede?`<p class="lede">${o.lede}</p>`:''}${o.after||''}</div></section>`}
const glass=(a,b)=>`<div class="rise" style="border:1px solid rgba(255,255,255,.16);border-radius:24px 24px 24px 64px;padding:32px;background:rgba(255,255,255,.04)"><h3>${a}</h3><p class="muted" style="margin:12px 0 0">${b}</p></div>`;

/* ---------- Audited 2025 expenses (notes 3 and 5) ---------- */
const SPEND=[['Extra classes expenses',7016,0,'Listed by the auditors under general and administrative expenses.'],['Supervision',6924,1,'Listed under direct costs.'],['School items',4715,1,'Listed under direct costs.'],['Subscription and website',3919,0,'Subscriptions and the website.'],['Depreciation',3455,0,'An accounting charge for equipment bought earlier. It is not a cash payment.'],['NSS allowance and charges',2882,0,'National Service Scheme allowance and charges.'],['Accountancy',2000,0,'Accountancy fees.'],['Accommodation',1450,1,'Listed under direct costs.'],['Teachers’ salaries',1323,0,'Listed by the auditors under general and administrative expenses.'],['Internet and telecom',1161,0,'Internet and telephone.'],['Books',907,1,'Listed under direct costs.'],['Feeding',810,1,'Listed under direct costs.'],['PAYE penalties',600,0,'Penalties relating to PAYE tax.'],['Registration, licence and permits',310,0,'Registration, licences and permits.'],['Transport and travel',309,0,'Transport and travel.'],['Repairs',254,0,'Repairs.'],['MoMo charges',131,0,'Mobile Money charges.'],['Uniform and clothing',102,1,'Listed under direct costs.']];
const SPENT=SPEND.reduce((a,x)=>a+x[1],0);
function ledger(){const max=SPEND[0][1];return `<div class="ledger"><div><div class="key"><span>Direct costs</span><span>General and administrative</span></div><div class="bars">${SPEND.map(([n,a,c,t],i)=>`<button class="${c?'core':''}" aria-pressed="${i===0}" onclick="pickLine(${i})" onmouseenter="pickLine(${i})"><span class="nm">${n}</span><span class="am">${money(a)}</span><span class="tr"><i style="--w:${(a/max*100).toFixed(1)}%"></i></span><span class="desc">${t}</span></button>`).join('')}</div></div>
 <div class="readout" aria-live="polite"><div id="line"></div><div class="totals"><div><span>Donations</span><b>GHS 26,922</b></div><div><span>Other income</span><b>GHS 1,924</b></div><div><span>Total expenses</span><b>${money(SPENT)}</b></div><div class="gap"><span>Deficit for the year</span><b>GHS 9,423</b></div></div><p class="small muted">Audited by Aidtrust Consult, Chartered Accountants. Figures are rounded to the cedi, so sums may differ by one.</p></div></div>`}
function pickLine(i){const [n,a,,t]=SPEND[i];$('#line').innerHTML=`<h4>${n}</h4><div class="amt">${money(a)}</div><p style="margin:10px 0 4px">${t}</p><p class="small muted">${(a/SPENT*100).toFixed(1)}% of 2025 expenses</p>`;$$('.bars button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}

/* ---------- News ---------- */
const NEWS=[
 ['postponed','2026-11-25','Leadership','Excursion moved to 4 December','The excursion date has been postponed to 4 December 2026, to better prepare the logistics for the trip.'],
 ['october','2026-10-29','All work','October update: clinic, leadership and Tunasoma','Kofi Pare clinic: the architectural drawing is in progress with inputs from doctors, and cost estimation follows. Leadership programme: the focus is helping senior and junior high participants pass the WASSCE and BECE, and we are working on a platform and strategy for regular, automatically marked mock exams that show weak areas. Tunasoma: sessions are continuing in Budu while we resolve daily operational issues and collect data to improve.'],
 ['excursion','2026-10-28','Leadership','Help our young leaders see their history','We are organising an educational excursion to different places, including Osu Castle, so participants can learn about Ghana’s history, ask questions and experience things they may not meet in everyday life. We are raising GHS 3,000.'],
 ['strike','2026-10-13','Kofi Pare','Classes continued in Kofi Pare','Even during a strike that has since ended, classes continued for five young participants selected under the Long-Term Leadership Program.'],
 ['volunteers','2026-09-03','Volunteers','Calling for volunteers','We are expanding our community development work with Tunasoma and the numeracy and literacy work, and need volunteers to help grow our visibility and build strong community relationships.'],
 ['august','2026-08-12','All work','Project update: Budu and Kofi Pare','Tunasoma paused while the school in Budu was on vacation, as development continued on the app’s word list and on a tool to review session data. In Kofi Pare the focus was numeracy and literacy, with preparation for the BECE.'],
 ['tunasoma','2026-06-22','Tunasoma','Highlights from Phase 1 of the Tunasoma pilot','Sessions with KG 1 children at Budu in the Eastern Region let them engage with the product and learn Twi through play. The school administration is on board.'],
 ['presentations','2026-02-27','Kofi Pare','Pupils present what they have learned','To help children in the Kofi Pare leadership programme understand and use concepts, their extra classes teachers suggested presentations.'],
 ['clinic','2026-01-24','Health','A new project: Kofi Pare clinic construction','We are in discussions with the chief to work together and support the construction of a health facility at Kofi Pare, with help from our patron.'],
 ['international','2025-12-26','Giving','International payments are now open','Online giving now accepts international payments, so people outside Ghana can contribute.'],
 ['books','2024-11-05','Kofi Pare','Story books reach pupils at Kofi Pare','After the headmaster of Kofi Pare Roman Catholic Basic School asked for good story books, money was sent in September 2024. The school bought the books and shared photographs of pupils reading them.']
];
const NEWS_IMG={};
const nDate=s=>day(Date.parse(s+'T00:00:00Z'));
const story=n=>`<button class="story rise" onclick="openStory('${n[0]}')"><span class="meta"><b>${n[2]}</b>${nDate(n[1])}</span><span><h3>${n[3]}</h3><p>${n[4].length>170?n[4].slice(0,167).replace(/\s\S*$/,'')+'…':n[4]}</p></span><span class="more">Read</span></button>`;
function modal(h,cls=''){const m=$('#modal');m.className=cls;m.innerHTML=h;if(!m.open)m.showModal()}
function openStory(id){const n=NEWS.find(x=>x[0]===id);modal(`<div class="in-d"><p class="small muted" style="margin:0 0 8px">${n[2]} · ${nDate(n[1])}</p><h3>${n[3]}</h3>${NEWS_IMG[id]?`<div style="margin-top:16px;border-radius:16px;overflow:hidden">${img(NEWS_IMG[id],'style="width:100%;max-height:320px;object-fit:cover"')}</div>`:''}<p style="margin-top:14px">${n[4]}</p><div class="ctas"><button class="btn plain" onclick="$('#modal').close()">Close</button></div></div>`)}

/* ---------- Gallery ---------- */
const GAL=[['llp','Learning'],['sign','Communities'],['study','Learning'],['meeting','Communities'],['tablet','Learning'],['school','Communities'],['assess2','Learning'],['kpsign','Communities'],['numeracy','Learning'],['farmer','Communities'],['river','Communities'],['assess','Learning'],['visit','Communities'],['farm','Communities'],['sponsor','Learning'],['involved','Team'],['minutes','Learning'],['land','Communities'],['road','Communities']];
let lbList=GAL.map(g=>g[0]),lbI=0;
function openPhoto(k,list){lbList=list?list.split(','):GAL.map(g=>g[0]);lbI=Math.max(0,lbList.indexOf(k));showPhoto()}
function showPhoto(){const k=lbList[lbI];modal(`<div class="in-d">${img(k,'')}<p style="margin:14px 0 0">${P[k][2]}</p><div class="ctas"><button class="btn plain glass" onclick="stepPhoto(-1)">Previous</button><button class="btn plain glass" onclick="stepPhoto(1)">Next</button><button class="btn plain white" onclick="$('#modal').close()">Close</button></div></div>`,'photo-d')}
function stepPhoto(n){lbI=(lbI+n+lbList.length)%lbList.length;showPhoto()}
const masonry=t=>{const l=GAL.filter(g=>t==='All'||g[1]===t).map(g=>g[0]);return `<div class="masonry">${l.map(k=>`<button onclick="openPhoto('${k}','${l.join(',')}')">${img(k)}<span>${P[k][2]}</span></button>`).join('')}</div>`};
function setGal(t,b){b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));$('#gal').innerHTML=masonry(t)}

/* ---------- Transactions ---------- */
const PER=25;let F={from:'',to:'',type:'',cat:''},pageNo=1;
function filtered(){const a=F.from?Date.parse(F.from+'T00:00:00Z'):-Infinity,b=F.to?Date.parse(F.to+'T23:59:59Z'):Infinity;return TX.filter(r=>r.t>=a&&r.t<=b&&(F.type===''||r.in===(F.type==='in'))&&(F.cat===''||r.c===+F.cat))}
const total=(l,d)=>l.filter(r=>r.in===d).reduce((s,r)=>s+Math.round(r.a*100),0)/100;
function drawTx(){const l=filtered(),pages=Math.max(1,Math.ceil(l.length/PER));pageNo=Math.min(pageNo,pages);
 $('#sum').innerHTML=`<div><span>Transactions shown</span><b>${l.length}</b></div><div><span>Money in</span><b style="color:var(--in)">${money(total(l,true),2)}</b></div><div><span>Money out</span><b style="color:var(--out)">${money(total(l,false),2)}</b></div>`;
 $('#rows').innerHTML=l.slice((pageNo-1)*PER,pageNo*PER).map(r=>`<tr><td>${day(r.t)}, ${clock(r.t)}</td><td class="num"><b>${money(r.a,2)}</b></td><td><span class="flow ${r.in?'in':'out'}">${r.in?'In':'Out'}</span> &nbsp;${TX_CATS[r.c]}</td><td class="num"><button class="link-btn" onclick="openTx(${r.id})">View details</button></td></tr>`).join('')||`<tr><td colspan="4">No transactions match these filters.</td></tr>`;
 const btn=(label,to,off,aria)=>`<button aria-label="${aria}" ${off?'disabled':''} onclick="goPage(${to})">${label}</button>`;
 $('#pager').innerHTML=btn('«',1,pageNo===1,'First page')+btn('‹',pageNo-1,pageNo===1,'Previous page')+`<label class="small">Page <select aria-label="Page" onchange="goPage(+this.value)">${Array.from({length:pages},(_,i)=>`<option ${i+1===pageNo?'selected':''}>${i+1}</option>`).join('')}</select> of ${pages}</label>`+btn('›',pageNo+1,pageNo===pages,'Next page')+btn('»',pages,pageNo===pages,'Last page')}
function goPage(n){pageNo=n;drawTx();$('#sum').scrollIntoView()}
function applyF(e){e&&e.preventDefault();const f={from:$('#f-from').value,to:$('#f-to').value,type:$('#f-type').value,cat:$('#f-cat').value};if(f.from&&f.to&&f.from>f.to){toast('The start date is after the end date');return}F=f;pageNo=1;drawTx()}
function resetF(){F={from:'',to:'',type:'',cat:''};pageNo=1;['#f-from','#f-to','#f-type','#f-cat'].forEach(s=>$(s).value='');drawTx()}
function openTx(id){const r=TX[id];modal(`<div class="in-d"><h3>Transaction details</h3><ul class="facts" style="margin-top:18px"><li><span>Date and time</span><span>${day(r.t)}, ${clock(r.t)}</span></li><li><span>Type</span><span>${r.in?'Money in':'Money out'}</span></li><li><span>Amount</span><span>${money(r.a,2)}</span></li><li><span>Category</span><span>${TX_CATS[r.c]}</span></li></ul><p class="small muted" style="margin-top:14px">The category summarises the original description. Names of people are not shown, to protect children and families.</p><div class="ctas"><button class="btn plain" onclick="$('#modal').close()">Close</button></div></div>`)}
function csv(){const text='Date,Time,Type,Amount (GHS),Category\n'+filtered().map(r=>[day(r.t),clock(r.t),r.in?'In':'Out',r.a.toFixed(2),'"'+TX_CATS[r.c]+'"'].join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/csv'}));a.download='wals-transactions.csv';a.click();URL.revokeObjectURL(a.href)}
function yearChart(){const y={};TX.forEach(r=>{const k=new Date(r.t).getUTCFullYear();(y[k]=y[k]||[0,0])[r.in?0:1]+=Math.round(r.a*100)});const max=Math.max(...Object.values(y).flat());
 return `<div class="chart">${Object.keys(y).sort().reverse().map(k=>`<div class="yr"><b>${k}</b><div class="b">${[0,1].map(i=>`<div class="l ${i?'o':''}"><i style="--w:${(y[k][i]/max*62).toFixed(1)}%"></i><span>${i?'Out':'In'} ${money(y[k][i]/100,2)}</span></div>`).join('')}</div></div>`).join('')}</div>`}

/* ---------- Donating ---------- */
const GIVE_TO=[['general','Where it is needed most'],['excursion','Excursion, 4 December'],['onakwase','Onakwase'],['kofi-pare','Kofi Pare'],['leadership','Long-Term Leadership Program'],['numeracy','Numeracy and Literacy Project'],['tunasoma','Tunasoma'],['clinic','Kofi Pare health facility'],['volunteers','Volunteer support']];
const AMTS=[10,15,20];
const G={to:'general',cur:'GHS',amt:10,method:'online',keep:false};
const giveList=()=>GIVE_TO.filter(g=>g[0]!=='excursion'||new Date()<=EXCURSION);
const sym=()=>G.cur==='GHS'?'GHS ':'US$';
function amountChips(){return AMTS.map(a=>`<button type="button" class="chip" aria-pressed="${G.amt===a}" onclick="setAmt(${a})">${sym()}${a}</button>`).join('')}
function setAmt(a,typed){G.amt=a;$$('.amounts').forEach(e=>e.innerHTML=amountChips());if(!typed)$$('.other-amt').forEach(i=>i.value='');drawPay()}
function setCur(c){G.cur=c;if(c==='USD')G.method='online';$$('[data-cur]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cur===c));drawMethods();setAmt(10)}
function setMethod(m){G.method=m;drawMethods();drawPay()}
function drawMethods(){const el=$('#methods');if(el)el.innerHTML=''}
function drawPay(){const el=$('#pay');if(!el)return;el.innerHTML=`<div class="ln"><div><small>Design preview</small><b>Payments are switched off</b></div></div><p class="small muted" style="margin:14px 0">This is not the official website and no money can be given here. To donate, please use the official WALS website.</p><a class="btn" href="https://www.walsfoundation.org/donate" target="_blank" rel="noopener">Go to the official website</a>`}

/* ---------- Forms that open the visitor's email app ---------- */
function sendMail(e,subject){e.preventDefault();const f=e.target;if(!f.reportValidity())return;const body=[...f.querySelectorAll('[data-label]')].filter(i=>i.value.trim()).map(i=>i.dataset.label+': '+i.value.trim()).join('\n');location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);toast('Your email app should open. Press send there.')}
const fld=(id,label,type='text',req=true)=>`<div class="field"><label for="${id}">${label}${req?'':' <span class="muted">(optional)</span>'}</label>${type==='area'?`<textarea id="${id}" class="input" data-label="${label}" ${req?'required':''}></textarea>`:`<input id="${id}" class="input" type="${type}" data-label="${label}" ${req?'required':''}>`}</div>`;
const sel=(id,label,opts)=>`<div class="field"><label for="${id}">${label}</label><select id="${id}" class="input" data-label="${label}">${opts.map(o=>`<option>${o}</option>`).join('')}</select></div>`;
const form=(subject,fields)=>`<form class="box rise" style="display:grid;gap:16px" onsubmit="sendMail(event,'${subject}')">${fields}<button class="btn" style="justify-self:start">Send message</button><p class="small muted" style="margin:0">This opens your email app with the message addressed to ${EMAIL}. This website does not store what you type.</p></form>`;

/* ---------- Pages ---------- */
const SLIDES=[['study','Experience 100% transparency','Trust matters, so all our finances are open for you to see.'],['meeting','Experience effectiveness','Success for us means change that lasts, not quick fixes.'],['llp','Experience efficiency','The smartest path to lasting impact.']];
const PAGES={};
PAGES.home=()=>{G.cur='GHS';G.amt=10;return {t:'Turn your care for others into lasting change',h:`
<section class="hero" aria-label="Introduction"><div class="slides">${SLIDES.map((s,i)=>img(s[0],`class="${i?'':'on'}"`)).join('')}</div>
 <div class="wrap"><div class="hero-copy"><p class="kicker">We Are Liberating Societies Foundation</p><h1>Turn your care for others into lasting change</h1><p class="lede">Your contributions join with others through our platform, supporting communities as they build lasting systems for education, health care and livelihoods.</p><div class="ctas"><a class="btn white" href="#/donate">Make a donation</a><a class="btn glass" href="#/about">Learn about our work</a></div></div>
  <div class="pillars" id="pillars" role="tablist">${SLIDES.map((s,i)=>`<button class="p" role="tab" aria-selected="${!i}" onclick="slide(${i},true)"><b>${s[1]}</b><span>${s[2]}</span></button>`).join('')}<button class="pause" id="pause" onclick="togglePlay()" aria-label="${calm?'Play':'Pause'} slideshow">${calm?'▶':'❚❚'}</button></div></div></section>
<div class="givebar"><div class="wrap"><p class="q" style="margin-bottom:0">Everyone can help<small>Choose an amount to begin</small></p><div class="chips amounts">${amountChips()}</div><input class="input other-amt" inputmode="numeric" aria-label="Another amount in cedis" placeholder="Other amount (GHS)" oninput="this.value=this.value.replace(/\\D/g,'').slice(0,7);setAmt(+this.value||0,true)"><a class="btn" href="#/donate/general" onclick="G.keep=true">Donate</a></div></div>
<section class="band"><div class="wrap"><div class="statement rise"><p class="kicker">Our vision</p><div><p class="big-q">A world where anyone, <i>no matter who they are born to or where they are born,</i> is guaranteed access to effective education, health care and economic opportunities.</p><div class="ctas"><a class="more" href="#/about">About the foundation</a></div></div></div>
 <div class="stats rise">
 <div class="stat"><b>20</b><span>individuals financed from class 1 to various levels of education</span></div>
 <div class="stat"><b>900</b><span>supervised learning minutes a week</span></div>
 <div class="stat"><b>3 hrs</b><span>average daily learning for a child in Kofi Pare, up from almost nothing</span></div>
 <div class="stat"><b>9</b><span>participants whose numeracy and language caught up with their school level</span></div></div></div></section>
<section class="band alt"><div class="wrap">${head('Our causes','Causes we are passionate about','Help us bring education, health care and economic opportunities to underserved communities. Every donation creates lasting change.','<a class="more" href="#/causes">View all causes</a>')}${causeTabs('communities')}</div></section>
<section class="origin"><div class="pic">${img('assess2')}</div><div class="txt rise"><p class="kicker">How it began</p><h2>It started with student allowances</h2><p class="lede">We were just students with little more than our allowances, but we had a simple idea and a deep desire to improve our society.</p><p style="margin-top:18px">Public education in Ghana was then free up to Senior High School. If we supported a child from class one, we had nine years before fees became a barrier. By saving just GHS 20 per month at a 10% interest rate, we could raise enough to fund that child’s high school and even tertiary education. We called it Rising Sun.</p><p class="pull">Everyone can help.</p><div class="ctas"><a class="btn" href="#/about">Read our story</a></div></div></section>
<section class="band deep"><div class="wrap">${head('Long-Term Leadership Program','Raising leaders from within','To stay in a community for at least twenty years, we need trusted leaders from inside it.','<a class="more" href="#/causes/leadership">About the programme</a>')}${pathway()}</div></section>
${appeal()}
<section class="band"><div class="wrap">${head('How can you help','How it works is very simple')}${ways()}</div></section>
<section class="band deep" id="ledger"><div class="wrap">${head('Transparency','Our 2025 expenses, line by line',money(SPENT)+' in total expenses in our audited accounts. Select a line to look closer.','<a class="more" href="#/financials">See all financials</a>')}${ledger()}</div></section>
<section class="band"><div class="wrap">${head('News and updates','Latest from our work','','<a class="more" href="#/news">All updates</a>')}<div class="news">${NEWS.slice(0,3).map(story).join('')}</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap">${head('Gallery','Our work, up close','','<a class="more" href="#/gallery">Open the gallery</a>')}<div class="mosaic">${['assess2','tablet','sponsor','meeting','school','farmer'].map(k=>`<button onclick="openPhoto('${k}')">${img(k)}</button>`).join('')}</div></div></section>`}};

PAGES.about=()=>({t:'About us',h:`${phead({img:'meeting',crumb:'About',title:'Everyone can help',lede:'The problem is too big for one, but never too big for us together. Here, your care for others meets a trusted platform that turns small steps into lasting impact.',after:'<div class="ctas"><a class="btn white" href="#/get-involved">Get involved</a></div>'})}
<section class="band">${MARK('r')}<div class="wrap two top"><div class="rise"><p class="kicker">Our vision</p><p style="font:300 clamp(26px,2.8vw,38px)/1.38 var(--serif)">A world where anyone, no matter who they are born to or where they are born, is <em class="s">guaranteed access</em> to effective education, health care and economic opportunities.</p></div>
 <div class="rise"><p class="kicker">Our mission</p><ul class="ticks"><li>To work with communities and their stakeholders to develop 20-year-plus plans that outline steps to create and strengthen local platforms that work to guarantee access to effective education, health care and job opportunities.</li><li>To provide a platform that pools individual and organisational contributions to support communities in implementing projects in their 20-year-plus plans.</li></ul></div></div></section>
<section class="band alt"><div class="wrap two top"><div class="rise"><p class="kicker">Our story</p><h2>From allowances to a plan</h2><p class="lede">Everyone Can Help. That is how our journey began.</p><p>We were just students with little more than our allowances, but we had a simple idea and a deep desire to improve our society. At the time, public education in Ghana was free up to Senior High School. That gave us a window. If we supported a child from class one, we had nine years before fees became a barrier. By saving just GHS 20 per month at a 10% interest rate, we could raise enough over those nine years to fund that child’s high school and even tertiary education.</p><p>We called it Rising Sun. It was our first lesson in the power of organising and long term thinking. From there, the idea grew. If individuals can change lives this way, what if communities organised the same way? What if they created local systems that could ensure access to education, health care and economic opportunity, permanently lifting people out of poverty? That vision became the We Are Liberating Societies Foundation.</p></div>
 <div class="line-t rise"><div><span class="when">The beginning</span><h4>Rising Sun</h4><p>Students organise to save for a child’s education.</p></div><div><span class="when">2016</span><h4>Leadership programme pupils</h4><p>The programme started with seven children.</p></div><div><span class="when">2018</span><h4>Open books</h4><p>Publicly available external audit reports begin.</p></div><div><span class="when">2024</span><h4>Books for Kofi Pare</h4><p>New story books reach pupils.</p></div><div><span class="when">2025</span><h4>A new logo and online giving</h4><p>Members adopt the new logo in March. Online payment through Paystack follows later in the year.</p></div><div><span class="when">2026</span><h4>Tunasoma and a health project</h4><p>The reading pilot runs in Budu, and planning is under way for a health facility at Kofi Pare.</p></div></div></div></section>
<section class="band"><div class="wrap">${head('Our approach','How we work')}<div class="three">${[['Investigation','We work with communities to uncover the real barriers they face. By listening first and learning from local voices, we design solutions that truly fit their needs.','farmer'],['Long-term thinking','The only way to effectively eliminate extreme poverty is to create institutions that guarantee access to education, health care and economic opportunities. That takes time, hence our 20-year development plans.','school'],['Collaboration','We work with other organisations, government and individuals who have the right skills and experience for certain challenges. This ensures the best use of resources and greater impact.','visit']].map(([a,b,k])=>`<div>${shot(k,'','tall')}<h3 style="margin:22px 0 10px">${a}</h3><p class="muted">${b}</p></div>`).join('')}</div></div></section>
<section class="band deep"><div class="wrap">${head('Our values','What we hold ourselves to')}<div class="three">${[['Transparency','We know trust matters when giving. That is why we show every cedi in and out. You can see it all, line by line, on our website. Nothing hidden, everything open for you.'],['Effectiveness','We aim for lasting impact, not short fixes. By working with communities on twenty year development plans, we help build strong local institutions. Our measure of success is change that endures for generations.'],['Efficiency','We use what we have in the smartest way. We try different ideas, check what works and keep improving. By collaborating, we use the strengths of others so every effort contributes to lasting change.']].map(([a,b])=>`<div class="rise"><h3>${a}</h3><p style="margin:14px 0 0" class="muted">${b}</p></div>`).join('')}</div>
 <p class="lede rise" style="margin-top:40px;max-width:90ch">We Are Liberating Societies Foundation is registered and in good standing with the Registrar General, Social Welfare, the Ablekuma Central Municipal Assembly and the Non-Profit Secretariat. Decisions are voting based.</p></div></section>
<section class="band">${MARK('l')}<div class="wrap">${head('Our impact','Two things we can already point to')}<div class="two top"><div>${shot('sponsor','','wide')}<h3 style="margin-top:20px">20 financed through school</h3><p class="muted">From class 1 to various levels of education.</p></div><div>${shot('minutes','','wide flip')}<h3 style="margin-top:20px">900 supervised learning minutes a week</h3><p class="muted">Guided time to learn, practise and catch up.</p></div></div></div></section>
<section class="band alt"><div class="wrap two"><div class="rise"><p class="kicker">Our logo</p><h2>Three ideas in one mark</h2><div class="rows" style="margin-top:30px"><div><h4>Infinity</h4><p>Long term thinking: our dedication to sustainable impact that endures.</p></div><div><h4>Collaborating individuals</h4><p>Working with communities, and pooling what people and organisations contribute.</p></div><div><h4>The equal sign</h4><p>Our fundamental belief in equity.</p></div></div></div><div class="box rise" style="display:grid;place-items:center;aspect-ratio:1.3;background:#fff"><img src="assets/logos/wals-symbol.svg" alt="The WALS logo" style="width:82%"></div></div></section>`});

PAGES.causes=sub=>({t:'Causes',h:`${phead({img:'llp',crumb:'Causes',title:'Causes we are passionate about',lede:'Help us bring education, health care and economic opportunities to underserved communities. Every donation creates lasting change.'})}
<section class="band"><div class="wrap">${causeTabs(TYPES.some(x=>x[0]===sub)?sub:'communities')}</div></section>${appeal()}<section class="band alt"><div class="wrap">${head('How can you help','Choose your way in')}${ways()}</div></section>`});

function causePage(k){const c=CAUSES[k],acts=ACT.filter(a=>a.causes.includes(k)),g=c.goal;
 return {t:c.name,h:`${phead({img:c.hero||c.img,crumb:c.name,trail:[['#/causes/'+c.type,'Causes']],title:c.name,lede:c.sum,after:`<div class="ctas"><a class="btn white" href="#/donate/${k}">Donate to this cause</a>${c.map?`<a class="btn glass" href="${c.map}" target="_blank" rel="noopener">Get directions</a>`:''}</div>`})}
<section class="band"><div class="wrap detail"><div>
 <section><h2>Introduction</h2>${c.intro.map(p=>`<p>${p}</p>`).join('')}</section>
 <section class="rise"><h2>The problem</h2><ul class="ticks">${c.problem.map(p=>`<li>${p}</li>`).join('')}</ul></section>
 <section class="rise"><h2>${c.type==='communities'?'Solution':'What we do'}</h2>${c.type==='communities'?'<p>As part of our mission, we are implementing and planning several projects. Our ultimate goal is to develop, together with community stakeholders, a 20 year development plan that strengthens local platforms to support education, health care and economic opportunities.</p>':''}<ul class="ticks">${c.solution.map(p=>`<li>${p}</li>`).join('')}</ul></section>
 <section class="rise"><h2>${c.impactTitle}</h2><ul class="ticks">${c.impact.map(p=>`<li>${p}</li>`).join('')}</ul></section>
 ${acts.length?`<section class="rise"><h2>Activities</h2>${acts.map(a=>`<div class="activity"><div class="date"><b>${a.d}</b><span>${a.m} ${a.y}</span></div><h4>${a.t}</h4><a class="btn sm line" href="#/donate/${k}">Donate to activity</a></div>`).join('')}</section>`:''}
 ${c.photos.length?`<section class="rise"><h2>Photographs</h2><div class="strip">${c.photos.map(p=>`<button onclick="openPhoto('${p}','${c.photos.join(',')}')">${img(p)}</button>`).join('')}</div></section>`:''}
 </div><aside class="side">
 ${g?`<div class="box fund"><h3>Funding progress</h3><div class="meter" role="img" aria-label="${g.raised} of ${g.target} US dollars"><i style="width:${g.raised/g.target*100}%"></i></div><div class="money-row"><span><b>US$${g.raised.toLocaleString('en-GB')}</b>donated</span><span style="text-align:right"><b>US$${g.target.toLocaleString('en-GB')}</b>goal</span></div><p class="small muted" style="margin:12px 0 0">As shown on our donation platform on 28 November 2026.</p></div>`:''}
 <div class="box"><h3 style="margin-bottom:14px">At a glance</h3><ul class="facts">${c.facts.map(([a,b])=>`<li class="small"><span>${a}</span><span>${b}</span></li>`).join('')}</ul><div class="ctas" style="margin-top:20px"><a class="btn" href="#/donate/${k}" style="flex:1;justify-content:space-between">Click to donate</a></div><div class="ctas" style="margin-top:10px"><button class="btn plain line sm" style="flex:1" onclick="share()">Share this page</button></div></div></aside></div></section>
<section class="band alt"><div class="wrap">${head('Keep exploring','More causes','','<a class="more" href="#/causes">View all causes</a>')}<div class="cards k3" style="margin:0">${Object.keys(CAUSES).filter(x=>x!==k).slice(0,3).map(causeCard).join('')}</div></div></section>`}}

PAGES.financials=sub=>{const tx=sub==='transactions';return {t:tx?'All transactions':'Financials',h:`${phead({crumb:'Financials',title:tx?'All transactions':'Financials',lede:'Trust matters when giving. See what came in and what went out.',after:`<div class="ctas"><a class="btn ${tx?'glass':'white'}" href="#/financials">2025 audited accounts</a><a class="btn ${tx?'white':'glass'}" href="#/financials/transactions">All transactions</a></div>`})}
${tx?`
<section class="band" style="padding-top:56px"><div class="wrap">
 <form class="filters box" onsubmit="applyF(event)" style="padding:22px">
  <div class="field"><label for="f-from">Start date</label><input type="date" id="f-from" class="input" min="2023-01-01"></div><div class="field"><label for="f-to">End date</label><input type="date" id="f-to" class="input"></div>
  <div class="field"><label for="f-type">Type</label><select id="f-type" class="input"><option value="">All types</option><option value="in">In</option><option value="out">Out</option></select></div>
  <div class="field"><label for="f-cat">Category</label><select id="f-cat" class="input"><option value="">All categories</option>${TX_CATS.map((n,i)=>[n,i]).filter(([,i])=>TX.some(r=>r.c===i)).sort().map(([n,i])=>`<option value="${i}">${n}</option>`).join('')}</select></div>
  <div style="display:flex;gap:8px"><button class="btn plain">Apply filters</button><button type="button" class="btn plain line" onclick="resetF()">Clear</button></div></form>
 <div class="sum" id="sum" aria-live="polite"></div>
 <div class="table"><table class="tx"><thead><tr><th scope="col">Date and time</th><th scope="col" class="num">Amount</th><th scope="col">Type and category</th><th scope="col" class="num">Details</th></tr></thead><tbody id="rows"></tbody></table></div>
 <div class="pager" id="pager"></div>
 <div class="ctas"><button class="btn line" onclick="csv()">Download these as CSV</button><a class="btn line" href="${LIVE}/financials" target="_blank" rel="noopener">Open the live feed</a></div>
 <p class="small muted" style="margin-top:18px;max-width:92ch">This is a copy of the 302 entries on our live transaction feed on 28 November 2026. The feed is not the same as the audited accounts, which are prepared differently, and their totals differ. For annual accounting figures, use the audited accounts.</p></div></section>
<section class="band alt"><div class="wrap">${head('Year by year','Money in and out, as listed on the feed','2026 includes only the entries listed up to 28 October 2026.')}<div class="box rise">${yearChart()}</div></div></section>`:`
<section class="band deep" style="padding-top:64px"><div class="wrap">${head('Year ended 31 December 2025','Expenses, line by line',money(SPENT)+' in total. The colours follow the auditors’ two groups.')}${ledger()}</div></section>
<section class="band"><div class="wrap two top"><div class="rise"><p class="kicker">Two years side by side</p><h2>Income and expenses</h2><div class="table" style="margin-top:26px"><table><thead><tr><th scope="col">Ghana cedis</th><th scope="col" class="num">2025</th><th scope="col" class="num">2024</th></tr></thead><tbody>${[['Donations','26,922','56,456'],['Other income','1,924','2,239'],['Direct costs','14,908','12,906'],['General and administrative expenses','23,360','32,436'],['Surplus or (deficit)','(9,423)','13,353']].map(r=>`<tr><th scope="row">${r[0]}</th><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="rise"><p class="kicker">At 31 December</p><h2>What we hold</h2><div class="table" style="margin-top:26px"><table><thead><tr><th scope="col">Ghana cedis</th><th scope="col" class="num">2025</th><th scope="col" class="num">2024</th></tr></thead><tbody>${[['Equipment (net book value)','10,366','13,821'],['Cash (MTN MoMo)','3,319','11,220'],['Investments','15,414','11,752'],['Accounts payable','6,804','5,076'],['Accumulated fund','22,295','31,717']].map(r=>`<tr><th scope="row">${r[0]}</th><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')}</tbody></table></div><p class="small muted" style="margin-top:14px">Auditor: Aidtrust Consult, Chartered Accountants.</p><div class="ctas"><a class="btn line" href="mailto:${EMAIL}?subject=Audited%20financial%20statements">Ask for the full statements</a></div></div></div></section>`}`}};

PAGES.donate=sub=>{G.to=giveList().some(g=>g[0]===sub)?sub:'general';if(!G.keep){G.cur='GHS';G.amt=10;G.method='online'}else{G.method='online'}G.keep=false;
 return {t:'Make a donation',h:`${phead({crumb:'Donate',title:'Make a donation',lede:'Give what you can. Everyone can help.'})}
<section class="band" style="padding-top:56px">${MARK('r')}<div class="wrap give"><div class="box">
 <fieldset><legend>1. Choose a cause</legend><select class="input" aria-label="Cause" onchange="G.to=this.value;drawPay()">${giveList().map(([k,n])=>`<option value="${k}" ${k===G.to?'selected':''}>${n}</option>`).join('')}</select></fieldset>
 <fieldset><legend>2. Currency and amount</legend><div class="chips" style="margin-bottom:12px">${['GHS','USD'].map(c=>`<button type="button" class="chip" data-cur="${c}" aria-pressed="${G.cur===c}" onclick="setCur('${c}')">${c}</button>`).join('')}</div><div class="chips amounts">${amountChips()}</div><input class="input other-amt" style="margin-top:10px;max-width:280px" inputmode="numeric" aria-label="Enter another amount" placeholder="Enter another amount" value="${AMTS.includes(G.amt)||!G.amt?'':G.amt}" oninput="this.value=this.value.replace(/\\D/g,'').slice(0,7);setAmt(+this.value||0,true)"></fieldset>
 <fieldset style="margin:0"><legend>3. How would you like to pay?</legend><div class="methods" id="methods" role="tablist"></div><div class="pay" id="pay" aria-live="polite"></div></fieldset></div>
 <aside class="side">${shot('study','','tall')}<div class="box"><h3>Give with confidence</h3><ul class="ticks small"><li>This design preview takes no payments.</li><li>This page does not ask for your card number or PIN.</li><li>See what we receive and spend on our <a href="#/financials">financials page</a>.</li></ul></div><div class="box"><h3>Prefer to give regularly?</h3><p class="muted small">Members contribute regularly and have a say in what we do.</p><a class="more" href="#/get-involved">About membership</a></div></aside></div></section>`}};

PAGES['get-involved']=()=>({t:'Get involved',h:`${phead({img:'involved',crumb:'Get involved',title:'Our motto is Everyone Can Help',lede:'That includes you. Give, join, volunteer or partner with us.'})}
<section class="band"><div class="wrap">${ways()}</div></section>
<section class="band alt"><div class="wrap two"><div class="rise"><p class="kicker">Membership</p><h2>Be part of the foundation</h2><p class="lede">Members support the work with regular contributions and take part in decisions. We hold an Annual General Meeting and update meetings, and we vote. Regular giving matters more than the amount.</p><div class="ctas"><a class="btn" href="#/contact/membership">Ask about membership</a></div></div>${shot('meeting','A community meeting in Onakwase','wide flip',true)}</div></section>
<section class="band deep"><div class="wrap">${head('Volunteering','Where your skills fit')}<div class="three">${[['Community operations','Build strong community relationships so that projects are sustainable and communities are carried along.'],['Media','Help raise our visibility so the work gets the support it needs.'],['Administration','Help the foundation run well as the work grows.']].map(([a,b])=>`<div class="rise values"><div><h3>${a}</h3><p>${b}</p></div></div>`).join('')}</div><div class="ctas"><a class="btn white" href="#/volunteer">Offer to volunteer</a><a class="btn glass" href="#/donate/volunteers">Support our volunteers</a></div></div></section>`});

PAGES.volunteer=()=>({t:'Volunteer',h:`${phead({img:'assess2',crumb:'Volunteer',trail:[['#/get-involved','Get involved']],title:'Volunteer with us',lede:'We are looking for volunteers to support us with administration, community operations and media.'})}
<section class="band"><div class="wrap two top"><div class="rise"><p class="kicker">Why we need you</p><h2>Visibility and strong community ties</h2><p class="lede">As we expand Tunasoma and our numeracy and literacy work, volunteers help boost our visibility and build the community relationships that make projects last.</p><ul class="ticks"><li>Community operations</li><li>Media and social media</li><li>Administration</li></ul></div>${form('Volunteering with WALS',fld('v-n','Your name')+fld('v-e','Email','email')+fld('v-p','Phone','tel',false)+sel('v-a','Area of interest',['Community operations','Media','Administration','Not sure yet'])+fld('v-m','Tell us about yourself','area'))}</div></section>`});

PAGES.partner=()=>({t:'Partner with us',h:`${phead({img:'visit',crumb:'Partner with us',trail:[['#/get-involved','Get involved']],title:'Partner with us',lede:'Partner with us in your focus area, as an organisation, group or individual, within the communities.'})}
<section class="band"><div class="wrap two top"><div class="rise"><p class="kicker">Work with us</p><h2>Bring what you know</h2><p class="lede">We work with organisations, government and individuals who have the right skills and experience for particular challenges.</p><ul class="ticks"><li>Education and learning</li><li>Health care</li><li>Farming and livelihoods</li><li>Safe drinking water</li></ul></div>${form('Partnership with WALS',fld('p-n','Your name')+fld('p-o','Organisation or group','text',false)+fld('p-e','Email','email')+sel('p-a','Focus area',['Education','Health care','Farming and livelihoods','Water','Something else'])+fld('p-m','How would you like to work together?','area'))}</div></section>`});

PAGES.contact=sub=>{const topics=['General question','Donations','Membership','Volunteering','Partnership','Media'];if(sub==='membership')topics.unshift(...topics.splice(2,1));return {t:'Contact',h:`${phead({crumb:'Contact',title:'Get in touch',lede:'Could not find the answer you wanted? Write, call or message us.'})}
<section class="band"><div class="wrap two top"><div class="rise"><ul class="facts"><li><span>Email</span><span><a href="mailto:${EMAIL}">${EMAIL}</a></span></li><li><span>WhatsApp</span><span><a href="${WHATSAPP}" target="_blank" rel="noopener">Message us</a></span></li><li><span>LinkedIn</span><span><a href="https://www.linkedin.com/company/walsfoundation" target="_blank" rel="noopener">WALS Foundation</a></span></li><li><span>Facebook</span><span><a href="https://www.facebook.com/walsgh/" target="_blank" rel="noopener">walsgh</a></span></li><li><span>Instagram</span><span><a href="https://www.instagram.com/wals_gh/" target="_blank" rel="noopener">wals_gh</a></span></li><li><span>X</span><span><a href="https://x.com/walsgh" target="_blank" rel="noopener">walsgh</a></span></li></ul></div>
${form('Website enquiry',fld('c-n','Your name')+fld('c-e','Email','email')+sel('c-t','Topic',topics)+fld('c-m','Message','area'))}</div></section>`}};

PAGES.news=()=>({t:'News and updates',h:`${phead({img:'numeracy',crumb:'News',title:'News and updates',lede:'Progress from our communities, programmes and projects.'})}
<section class="band"><div class="wrap"><div class="news">${NEWS.map(story).join('')}</div></div></section>${appeal()}`});

PAGES.gallery=()=>({t:'Gallery',h:`${phead({crumb:'Gallery',title:'Our work in pictures',lede:'Select any photograph to see it larger.'})}<section class="band" style="padding-top:48px"><div class="wrap"><div class="tabs" role="tablist">${['All','Learning','Communities','Team'].map((t,i)=>`<button role="tab" aria-selected="${!i}" onclick="setGal('${t}',this)">${t}</button>`).join('')}</div><div id="gal">${masonry('All')}</div></div></section>`});

const FAQ=[
 ['Why do we do it?',`<p>First, we do it because poverty strips people of their dignity. As shown on the <a href="https://www.gapminder.org/dollar-street" target="_blank" rel="noopener">Gapminder Dollar Street</a> project, there are places where from the moment you are born, life is a battle with no access to good education, health care or economic opportunities. We believe that before anyone can be judged for their choices, everyone must first have access to real opportunity.</p><p>Second, helping others brings real and practical benefits to you. Imagine doing well for yourself but living in a place with no doctors. Whenever you need medical care, you must travel far, spending money and time, and taking risks. Now imagine helping one student become a doctor. They may never thank you, but because of that support, care is now closer, emergencies are safer and your costs are lower. That is what giving people access to education, health care and opportunity does. It creates capable people who make life better for everyone.</p>`],
 ['What do you do?',`<p>We believe extreme poverty is a commitment rather than a resource issue. We therefore focus on closing two major gaps that stop people from helping as much as they want.</p><p><b>First is trust.</b> Many people want to help, but they worry about where their money goes. That is why our platform shows you a <a href="#/financials/transactions">feed of transactions</a>, line by line.</p><p><b>Second is impact.</b> Lasting change needs more than quick fixes. Together with communities and their stakeholders, we investigate the real problems, design long term solutions and collaborate with others to implement them. Our 20 year community plans focus on building local institutions that guarantee lasting access to education, health care and economic opportunities.</p>`],
 ['How are you funded?',`<p>We are funded through regular contributions from our members and donations from people like you. Our mission is to bring these together into one large pool that can support lasting solutions. You can see money coming in and going out on our <a href="#/financials">financials page</a>.</p>`],
 ['How can I give?','<p>This design preview does not take payments. Please give through the <a href="https://www.walsfoundation.org/donate" target="_blank" rel="noopener">official WALS website</a>.</p>'],
 ['Can I give from outside Ghana?','<p>Yes. International payments have been open since December 2025. Choose online payment.</p>'],
 ['Is the foundation registered?','<p>Yes. We Are Liberating Societies Foundation is registered with the Registrar General, Social Welfare, the Ablekuma Central Municipal Assembly and the Non-Profit Secretariat.</p>'],
 ['How can I volunteer or partner with you?','<p>Use the <a href="#/volunteer">volunteer form</a> or the <a href="#/partner">partnership form</a>.</p>']
];
PAGES.faqs=()=>({t:'Frequently asked questions',h:`${phead({crumb:'FAQs',title:'Frequently asked questions',lede:'Answers to the questions people ask most. If you cannot find what you are looking for, simply get in touch.'})}
<section class="band">${MARK('r')}<div class="wrap" style="max-width:940px"><label class="field" style="margin-bottom:22px"><span class="label">Search the questions</span><input class="input" type="search" placeholder="For example: give, registered, volunteer" oninput="findFaq(this.value)"></label><div id="faqs">${FAQ.map(([q,a],i)=>`<details ${i?'':'open'}><summary>${q}</summary><div class="a">${a}</div></details>`).join('')}</div><p id="nofaq" hidden>No question matches. <a href="#/contact">Ask us directly</a>.</p><div class="ctas"><a class="btn" href="#/contact">Get in touch</a></div></div></section>`});
function findFaq(v){const q=v.trim().toLowerCase();let n=0;$$('#faqs details').forEach(d=>{const hit=!q||d.textContent.toLowerCase().includes(q);d.hidden=!hit;if(hit)n++});$('#nofaq').hidden=n>0}

/* ---------- Slideshow ---------- */
let sI=0,timer=null,playing=!calm;
function slide(i,user){sI=(i+SLIDES.length)%SLIDES.length;$$('.slides img').forEach((e,k)=>e.classList.toggle('on',k===sI));$$('.pillars .p').forEach((e,k)=>e.setAttribute('aria-selected',k===sI));if(user)run()}
function run(){clearInterval(timer);const p=$('#pillars');if(!p)return;p.classList.remove('play');void p.offsetWidth;if(playing){p.classList.add('play');timer=setInterval(()=>slide(sI+1),7000)}}
function togglePlay(){playing=!playing;const b=$('#pause');b.textContent=playing?'❚❚':'▶';b.setAttribute('aria-label',(playing?'Pause':'Play')+' slideshow');run()}

/* ---------- Shell, theme and router ---------- */
const NAV=[['home','Home'],['about','About'],['causes','Causes'],['financials','Financials'],['news','News'],['gallery','Gallery'],['get-involved','Get involved'],['faqs','FAQs'],['contact','Contact']];
$('#nav').innerHTML=NAV.map(([k,n])=>`<a href="#/${k}" data-k="${k}" class="nav-${k}">${n}</a>`).join('');
$('#footer').innerHTML=`<div class="cta"><div class="wrap"><div><p class="kicker">Everyone can help</p><h2>Donate towards a worthy cause</h2></div><div class="ctas"><a class="btn white" href="#/donate">Donate</a><a class="btn glass" href="#/get-involved">Get involved</a></div></div></div>
<div class="wrap"><div class="cols"><div><a class="brand" href="#/home"><img src="assets/logos/wals-symbol-white.svg" alt=""><b>WALS<br>Foundation</b></a><p style="margin-top:20px;max-width:34ch">We Are Liberating Societies Foundation. Everyone can help.</p></div>
<div><h4>Links</h4><a href="#/home">Home</a><a href="#/about">About</a><a href="#/causes">Causes</a><a href="#/financials">Financials</a><a href="#/faqs">FAQs</a><a href="#/news">News</a><a href="#/gallery">Gallery</a></div>
<div><h4>Social media</h4><a href="https://www.linkedin.com/company/walsfoundation" target="_blank" rel="noopener">LinkedIn</a><a href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.facebook.com/walsgh/" target="_blank" rel="noopener">Facebook</a><a href="https://www.instagram.com/wals_gh/" target="_blank" rel="noopener">Instagram</a><a href="https://x.com/walsgh" target="_blank" rel="noopener">X</a></div>
<div><h4>Contact</h4><a href="mailto:${EMAIL}">${EMAIL}</a><a href="#/contact">Send a message</a><a href="#/volunteer">Volunteer</a><a href="#/partner">Partner with us</a></div></div>
<div class="end"><span>&copy; 2026 We Are Liberating Societies Foundation. All rights reserved.</span><span>Accra, Ghana</span></div></div>`;
const isDark=()=>document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
function drawTheme(){const b=$('#theme'),d=isDark();b.innerHTML=ic(d?'sun':'moon',21);b.setAttribute('aria-label','Switch to '+(d?'light':'dark')+' mode')}
$('#theme').addEventListener('click',()=>{const t=isDark()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('wals-theme',t)}catch(e){}drawTheme()});
drawTheme();

let io;
function render(){
  const parts=location.hash.replace(/^#\/?/,'').split('/');let key=parts[0]||'home';const sub=parts[1];
  let view;
  if(key==='causes'&&CAUSES[sub])view=causePage(sub);
  else{if(!PAGES[key])key='home';view=PAGES[key](sub)}
  clearInterval(timer);if($('#modal').open)$('#modal').close();
  $('#main').innerHTML=view.h;
  document.title='Design preview: '+(key==='home'?'WALS Foundation | '+view.t:view.t+' | WALS Foundation');
  const navKey={volunteer:'get-involved',partner:'get-involved'}[key]||key;
  $$('#nav a').forEach(a=>a.dataset.k===navKey?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');
  if($('#line'))pickLine(0);
  if($('#rows'))resetF();
  if($('#methods')){drawMethods();drawPay()}
  if($('#pillars')){sI=0;playing=!calm;run()}
  if(io)io.disconnect();
  const els=$$('.rise,.bars');
  if('IntersectionObserver' in window){io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.classList.contains('bars')?'go':'in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -30px 0px',threshold:.01});els.forEach(e=>io.observe(e))}
  else els.forEach(e=>e.classList.add('in'));
}
$('#burger').addEventListener('click',e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
$('#modal').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
$('#modal').addEventListener('keydown',e=>{if(e.currentTarget.classList.contains('photo-d')){if(e.key==='ArrowRight')stepPhoto(1);if(e.key==='ArrowLeft')stepPhoto(-1)}});
$('#up').addEventListener('click',()=>scrollTo({top:0,behavior:calm?'auto':'smooth'}));
addEventListener('scroll',()=>$('#up').classList.toggle('on',scrollY>700),{passive:true});
addEventListener('hashchange',()=>{render();scrollTo({top:0,behavior:'instant'})});
render();
