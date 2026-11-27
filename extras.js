/* extras.js - add-on for Harikrushna Tenements website.
   Load AFTER the main script: <script src="extras.js"></script> just before </body> */
(()=>{
/* ---- 1. Government links (edit URLs here) ---- */
const LINKS=[
 {n:'Gandhinagar Municipal Corporation (GMC)',d:'Civic services for Gandhinagar: property tax, water, sanitation, certificates and civic complaints.',u:'https://gandhinagarmunicipal.com',i:'landmark'},
 {n:'District Collector Office, Gandhinagar',d:'District administration, revenue services, notices and government schemes.',u:'https://gandhinagar.nic.in',i:'building'}
];
const lc=l=>`<div class="card"><span class="ico">${I(l.i)}</span><h3 style="margin-top:10px">${l.n}</h3><p style="color:var(--mut);font-size:.92rem;margin:6px 0 14px">${l.d}</p><a class="btn" href="${l.u}" target="_blank" rel="noopener noreferrer">${I('external-link')} Visit website</a></div>`;

/* ---- 2. Rename Committee -> Executive Committee, add Govt. Links page ---- */
nv('committee')[1]='Executive Committee';
NAV.push(['links','Govt. Links','landmark']);
GRP[1][1].push('links');
Object.assign(G,{'Executive Committee':'કારોબારી સમિતિ','Govt. Links':'સરકારી લિંક્સ'});
P.links=()=>head('links')+`<p style="color:var(--mut);margin-bottom:16px">Useful official links for residents.</p><div class="grid g2">${LINKS.map(lc).join('')}</div>`;
/* ---- Google Map (location from your share link) ---- */
const MAPLINK='https://maps.app.goo.gl/2y9neB2cL9X6BMx17';
const MAP=`<div style="border-radius:12px;overflow:hidden;border:1px solid var(--bd)"><iframe title="Society location on Google Maps" src="https://maps.google.com/maps?q=23.2594611,72.6165258&z=17&output=embed" style="width:100%;height:100%;min-height:260px;aspect-ratio:16/9;border:0;display:block" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div><p style="margin-top:8px"><a href="${MAPLINK}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></p>`;
const c0=P.contact;
P.contact=()=>c0().replace('<div class="ph" style="margin-top:12px">Google Maps embed placeholder</div>',`<div style="margin-top:12px">${MAP}</div>`);
const h0=P.home;
P.home=()=>h0().replace('<div class="ph" style="aspect-ratio:16/9">Map placeholder (embed Google Maps)</div>',`<div>${MAP}</div>`)+`<section><h2>Government Links</h2><div class="grid g2">${LINKS.map(lc).join('')}</div></section>`;
document.querySelector('footer .grid').insertAdjacentHTML('beforeend',`<div><h4>Government Links</h4>${LINKS.map(l=>`<a href="${l.u}" target="_blank" rel="noopener noreferrer">${l.n.includes('Municipal')?'Gandhinagar Municipal Corporation':'Collector Office, Gandhinagar'}</a>`).join('')}</div>`);

/* ---- 3. Gujarati dictionary (exact text -> Gujarati). Add more lines to translate more. ---- */
const D={
'Home':'મુખ્ય પૃષ્ઠ','About':'અમારા વિશે','About Us':'અમારા વિશે','Executive Committee':'કારોબારી સમિતિ','Facilities':'સુવિધાઓ','Notices':'સૂચનાઓ','Events':'કાર્યક્રમો','Gallery':'ગેલેરી','Complaints':'ફરિયાદ','FAQs':'પ્રશ્નો','Emergency':'કટોકટી','Contact':'સંપર્ક','Society':'સોસાયટી','Services':'સેવાઓ','Information':'માહિતી','Account':'ખાતું','Admin':'એડમિન','Admin Login':'એડમિન લૉગિન','Govt. Links':'સરકારી લિંક્સ','Government Links':'સરકારી લિંક્સ','Quick links':'ઝડપી લિંક્સ',
'Notice Board':'સૂચના પટ્ટ','Complaint Box':'ફરિયાદ પેટી','Latest Notices':'તાજેતરની સૂચનાઓ','About the Society':'સોસાયટી વિશે','Latest Announcements':'તાજેતરની જાહેરાતો','Upcoming Events':'આગામી કાર્યક્રમો','Visit the office':'કચેરીની મુલાકાત લો','Contact us':'અમારો સંપર્ક કરો','Read more':'વધુ વાંચો','Back to top':'ઉપર જાઓ','Important':'મહત્વપૂર્ણ','Print':'પ્રિન્ટ',
'Meeting':'સભા','Maintenance':'જાળવણી','Accounts':'હિસાબ','General':'સામાન્ય','All categories':'બધી શ્રેણીઓ','Search notices':'સૂચનાઓ શોધો','Search FAQs':'પ્રશ્નો શોધો',
'Chairman':'અધ્યક્ષ','Secretary':'મંત્રી','Treasurer':'ખજાનચી','Member':'સભ્ય','Name Surname':'નામ અટક',
'Your name':'તમારું નામ','House number':'મકાન નંબર','Category':'શ્રેણી','Description':'વર્ણન','Photo (optional)':'ફોટો (વૈકલ્પિક)','Submit':'સબમિટ કરો','Water':'પાણી','Electricity':'વીજળી','Cleanliness':'સ્વચ્છતા','Security':'સુરક્ષા','Suggestion':'સૂચન','Name':'નામ','Message':'સંદેશ','Send':'મોકલો',
'Police':'પોલીસ','Fire':'ફાયર બ્રિગેડ','Ambulance':'એમ્બ્યુલન્સ','Nearest hospital':'નજીકની હોસ્પિટલ','Plumber':'પ્લમ્બર','Electrician':'ઇલેક્ટ્રિશિયન',
'Parking':'પાર્કિંગ','Garden & Green Spaces':'બગીચો અને હરિયાળી','Security & CCTV':'સુરક્ષા અને સીસીટીવી','Water Supply':'પાણી પુરવઠો','Waste Management':'કચરા વ્યવસ્થાપન','Children’s Play Area':'બાળકો માટે રમતનું મેદાન','Maintenance & Repairs':'જાળવણી અને સમારકામ','Common Areas':'સામાન્ય વિસ્તારો',
'Annual General Meeting':'વાર્ષિક સાધારણ સભા','Winter Health Camp':'શિયાળુ આરોગ્ય કેમ્પ','Republic Day Flag Hoisting':'પ્રજાસત્તાક દિન ધ્વજવંદન','Festival celebrations':'તહેવાર ઉજવણી','Navratri':'નવરાત્રિ','Diwali':'દિવાળી','Independence & Republic Day':'સ્વતંત્રતા અને પ્રજાસત્તાક દિન',
'All':'બધા','Premises':'પરિસર','Festivals':'તહેવારો','Historical':'ઐતિહાસિક',
'Email':'ઈમેલ','Password':'પાસવર્ડ','Sign in':'સાઇન ઇન','Forgot password?':'પાસવર્ડ ભૂલી ગયા?','Add notice':'સૂચના ઉમેરો','Publish':'પ્રકાશિત કરો','Save':'સાચવો','Cancel':'રદ કરો','Log out':'લૉગ આઉટ','Announcements':'જાહેરાતો','Admin Dashboard':'એડમિન ડૅશબોર્ડ',
'Gandhinagar Municipal Corporation (GMC)':'ગાંધીનગર મહાનગરપાલિકા (GMC)','Gandhinagar Municipal Corporation':'ગાંધીનગર મહાનગરપાલિકા','District Collector Office, Gandhinagar':'જિલ્લા કલેક્ટર કચેરી, ગાંધીનગર','Collector Office, Gandhinagar':'કલેક્ટર કચેરી, ગાંધીનગર',
'Civic services for Gandhinagar: property tax, water, sanitation, certificates and civic complaints.':'ગાંધીનગર માટે નાગરિક સેવાઓ: મિલકત વેરો, પાણી, સ્વચ્છતા, પ્રમાણપત્રો અને નાગરિક ફરિયાદો.',
'District administration, revenue services, notices and government schemes.':'જિલ્લા વહીવટ, મહેસૂલી સેવાઓ, જાહેરનામા અને સરકારી યોજનાઓ.',
'Open in Google Maps':'ગૂગલ મેપ્સમાં ખોલો','Visit website':'વેબસાઇટની મુલાકાત લો','Useful official links for residents.':'રહેવાસીઓ માટે ઉપયોગી સત્તાવાર લિંક્સ.'
};
/* Longer / partial phrases (longest first) */
const S=[
['Harikrushna Tenements Cooperative Housing Service Society','હરિકૃષ્ણ ટેનામેન્ટ્સ સહકારી હાઉસિંગ સર્વિસ સોસાયટી'],
['Cooperative Housing Service Society','સહકારી હાઉસિંગ સર્વિસ સોસાયટી'],
['Harikrushna Tenements','હરિકૃષ્ણ ટેનામેન્ટ્સ'],
['Registered under the Gujarat Cooperative Societies Act, 1961','ગુજરાત સહકારી મંડળીઓ અધિનિયમ, 1961 હેઠળ નોંધાયેલ'],
['Reg. No.','નોંધણી નં.'],
['Kolavada Road, Gandhinagar. The official portal for notices, circulars, events and communication with the Executive Committee.','કોલવડા રોડ, ગાંધીનગર. સૂચનાઓ, પરિપત્રો, કાર્યક્રમો અને કારોબારી સમિતિ સાથે સંવાદ માટેનું સત્તાવાર પોર્ટલ.'],
['Cooperative housing society serving residents of Kolavada Road, Gandhinagar since 1998.','કોલવડા રોડ, ગાંધીનગરના રહેવાસીઓને 1998 થી સેવા આપતી સહકારી હાઉસિંગ સોસાયટી.'],
['All rights reserved.','સર્વાધિકાર સુરક્ષિત.'],
['Kolavada Road, Gandhinagar, Gujarat','કોલવડા રોડ, ગાંધીનગર, ગુજરાત'],
['Mon to Sat','સોમ થી શનિ']
];
/* ---- 4. Translator: walks all text nodes, swaps EN <-> GU on language toggle ---- */
const base=s=>s.split('Managing Committee').join('Executive Committee');
const tr=s=>{const k=s.trim();if(lang!=='gu')return s;if(Object.prototype.hasOwnProperty.call(D,k))return s.replace(k,D[k]);let r=s;S.forEach(p=>r=r.split(p[0]).join(p[1]));return r};
const O=new WeakMap();let ob;
const pass=()=>{ob.disconnect();
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;
  let e=O.get(n);if(!e||n.nodeValue!==e.v)e={o:n.nodeValue};
  e.v=tr(base(e.o));O.set(n,e);if(n.nodeValue!==e.v)n.nodeValue=e.v}
 document.querySelectorAll('[placeholder]').forEach(i=>{i.dataset.en=i.dataset.en||i.placeholder;i.placeholder=lang==='gu'&&D[i.dataset.en]||i.dataset.en});
 ob.observe(document.body,{childList:true,subtree:true})};
ob=new MutationObserver(pass);
$('#lg').addEventListener('click',()=>setTimeout(pass,0));
route();pass();
})();