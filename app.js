
const STORAGE_KEY='blat-al-dia-v4';
const OLD_STORAGE_KEY='blat-al-dia-v3';
const LEGACY_STORAGE_KEY='blat-al-dia-v2';
const DB_NAME='blat-al-dia-files';
const DB_STORE='files';

const todayISO=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const uid=(prefix='id')=>`${prefix}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;

const ICONS={"tablet": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"m6.4 17.6 11.2-11.2M6.5 10a6 6 0 0 1 4-4\"/>", "parasite": "<ellipse cx=\"12\" cy=\"13.5\" rx=\"4\" ry=\"5.5\"/><path d=\"M10 8c-2-3.5 6-3.5 4 0M8 11 4 8M8 13.5H3M8 16l-4 3M16 11l4-3M16 13.5h5M16 16l4 3M12 10v8\"/>", "groom-brush": "<rect x=\"5.5\" y=\"2.5\" width=\"13\" height=\"13\" rx=\"4.5\"/><path d=\"M10 15.5V20a2 2 0 0 0 4 0v-4.5\"/><path d=\"M8.5 6h.1m3.4 0h.1m3.4 0h.1M8.5 9h.1m3.4 0h.1m3.4 0h.1M8.5 12h.1m3.4 0h.1m3.4 0h.1\"/>", "bubbles": "<circle cx=\"8.5\" cy=\"14\" r=\"5.5\"/><circle cx=\"16.5\" cy=\"6.5\" r=\"4\"/><circle cx=\"18\" cy=\"18\" r=\"2.5\"/><path d=\"M6 13a3 3 0 0 1 2-1.6M15 5l1-1M4 3v4M2 5h4\"/>", "comb": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"2\"/><path d=\"M5 9v5M8 9v5M11 9v5M14 9v5M17 9v5M20 9v5M4 19q2.5-3 5 0t5 0t5 0\"/>", "ear": "<path d=\"M7 16c-1-3-4-4-4-8a7 7 0 0 1 14 0c0 3-2 5-4 7s-1 6-5 6c-2 0-3-1-3-3M7 8a3 3 0 0 1 6 0c0 2-3 2-3 4\"/>", "tooth": "<path d=\"M12 5C5 0 1 6 4 13c1 3 1 8 4 8 2 0 1-7 4-7s2 7 4 7c3 0 3-5 4-8 3-7-1-13-8-8Z\"/>", "eye": "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "stethoscope": "<path d=\"M5 3H3v6a5 5 0 0 0 10 0V3h-2M8 14v2a4 4 0 0 0 8 0v-2\"/><circle cx=\"18\" cy=\"12\" r=\"2.5\"/>", "lab": "<path d=\"M8 3h8M9 3v8l-5 8a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-5-8V3M7 15h10\"/>", "scale": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><path d=\"M7 10a5 5 0 0 1 10 0M12 10l2-3\"/>", "activity": "<path d=\"M2 12h5l3-7 4 14 3-7h5\"/>", "bone": "<path d=\"M7 8a3 3 0 1 1-4-4 3 3 0 0 1 5 1l8 8a3 3 0 0 1 5 1 3 3 0 1 1-4 4 3 3 0 0 1-5-1L7 12a3 3 0 0 1-5-1 3 3 0 0 1 5-3Z\"/>",
  paw:'<path d="M7.2 10.2c1.2 0 2.1-1.2 2.1-2.8S8.4 4.5 7.2 4.5 5.1 5.8 5.1 7.4s.9 2.8 2.1 2.8ZM16.8 10.2c1.2 0 2.1-1.2 2.1-2.8s-.9-2.9-2.1-2.9-2.1 1.3-2.1 2.9.9 2.8 2.1 2.8ZM3.8 15.1c1.1.3 2.2-.6 2.6-2s-.1-2.8-1.2-3.1-2.2.6-2.6 2 .1 2.8 1.2 3.1ZM20.2 15.1c1.1-.3 1.6-1.7 1.2-3.1s-1.5-2.3-2.6-2-1.6 1.7-1.2 3.1 1.5 2.3 2.6 2Z"/><path d="M12 11.8c-2.8 0-5.7 3.2-5.7 5.7 0 1.8 1.5 3 3.2 2.4 1.4-.5 1.8-.8 2.5-.8s1.1.3 2.5.8c1.7.6 3.2-.6 3.2-2.4 0-2.5-2.9-5.7-5.7-5.7Z"/>',
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M9.5 20v-6h5v6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 10h8M8 14h8M8 18h5"/>',
  notebook:'<path d="M5 4h13a1 1 0 0 1 1 1v16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M8 2v4M12 2v4M16 2v4M8 10h7M8 14h7"/>',
  dog:'<path d="M7 6.5a8 8 0 0 1 10 0M5.2 12.5c0 5 2.7 7.5 6.8 7.5s6.8-2.5 6.8-7.5M7 6.5C4 3.8 2 6 2 9.5c0 2.5 1.4 4.3 3.2 3 1.2-.9 1.8-3.1 1.8-6ZM17 6.5c3-2.7 5-.5 5 3 0 2.5-1.4 4.3-3.2 3-1.2-.9-1.8-3.1-1.8-6Z"/><path d="M9 11.5h.1m5.9 0h.1M11 14.5h2l-1 1Z"/>',
  'dog-minimal':'<path d="M7.4 9c-1-2.8-2.8-4.2-4.3-4-.5 1-.8 2.3-.8 3.9 0 2.8 1.1 5.4 3 7.3"/><path d="M16.6 9c1-2.8 2.8-4.2 4.3-4 .5 1 .8 2.3.8 3.9 0 2.8-1.1 5.4-3 7.3"/><path d="M7.7 9.2C8.3 5 10 2.9 12 2.9s3.7 2.1 4.3 6.3c.7 4.1-.5 8.5-4.3 10.1-3.8-1.6-5-6-4.3-10.1Z"/><path d="M9.4 10.8h.1M14.5 10.8h.1"/><path d="M10.8 13.7c.6-.5 1.8-.5 2.4 0"/><path d="M9.8 16.1c1.3 1.1 3.1 1.1 4.4 0"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',edit:'<path d="m4 16-.8 4 4-.8L18.5 7.9l-3.2-3.2L4 16Z"/><path d="m13.8 6.2 3.2 3.2"/>',
  bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5"/>',folder:'<path d="M3 6h6l2 2h10v11H3z"/>',
  'chevron-right':'<path d="m9 18 6-6-6-6"/>','arrow-right':'<path d="M5 12h14M13 6l6 6-6 6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
  save:'<path d="M5 4h12l2 2v14H5z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/>',trash:'<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
  camera:'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.2"/>',crop:'<path d="M6 3v12a3 3 0 0 0 3 3h12"/><path d="M3 6h12a3 3 0 0 1 3 3v12"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 14v6h14v-6"/>',
  paperclip:'<path d="m9 12 5.7-5.7a3 3 0 0 1 4.2 4.2L11 18.4a5 5 0 0 1-7.1-7.1l8-8"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  external:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v7H4V6h7"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 15-5-5L5 20"/>',
  pill:'<path d="M8.5 18.5 5.5 15.5a4.2 4.2 0 0 1 0-6l4-4a4.2 4.2 0 0 1 6 0l3 3a4.2 4.2 0 0 1 0 6l-4 4a4.2 4.2 0 0 1-6 0Z"/><path d="m8 8 8 8"/>',
  syringe:'<path d="m14 5 5 5M16 3l5 5M7 12l5 5M11 8l5 5-7 7H4v-5z"/><path d="M3 21l4-4"/>',
  'circle-alert':'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16.5h.01"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  droplet:'<path d="M12 2.5s5.5 6.2 5.5 11A5.5 5.5 0 0 1 6.5 13.5c0-4.8 5.5-11 5.5-11Z"/>',
  bottle:'<path d="M9 3h6M10 3v4l-2 2v11h8V9l-2-2V3"/><path d="M8 12h8"/>',
  bowl:'<path d="M4 13h16c0 4-3.6 7-8 7s-8-3-8-7Z"/><path d="M7 9c.8-2 2.5-3 5-3s4.2 1 5 3"/>',
  sparkles:'<path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z"/><path d="m18.5 14 .7 2.2 2.3.8-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.8.7-2.2Z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  smartphone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 18.5h4"/>',
  send:'<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
  sync:'<path d="M20 7h-5V2"/><path d="M20 7a8 8 0 0 0-14.5-2M4 17h5v5"/><path d="M4 17a8 8 0 0 0 14.5 2"/>',
  settings:'<path d="M9.7 3.5 10.2 2h3.6l.5 1.5a2 2 0 0 0 2.7 1.1l1.5-.7 2.5 2.5-.7 1.5a2 2 0 0 0 1.1 2.7l1.6.5v3.6l-1.6.5a2 2 0 0 0-1.1 2.7l.7 1.5-2.5 2.5-1.5-.7a2 2 0 0 0-2.7 1.1l-.5 1.5h-3.6l-.5-1.5A2 2 0 0 0 7 21.2l-1.5.7L3 19.4l.7-1.5a2 2 0 0 0-1.1-2.7L1 14.7v-3.6l1.6-.5a2 2 0 0 0 1.1-2.7L3 6.4l2.5-2.5 1.5.7a2 2 0 0 0 2.7-1.1Z" transform="translate(1 0) scale(.92)"/><circle cx="12" cy="12" r="3.2"/>',
  cat:'<path d="M4 13V5l6 4h4l6-4v8a8 7 0 0 1-16 0Z"/><path d="M9 13h.1M15 13h.1M11 16h2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>'
};
Object.assign(ICONS,{"pet-ear-clean": "<path d=\"M3 9c2-3.8 5.4-5.5 9.2-5.1 3.5.3 6.1 2.2 6.4 5.5.3 3.4-2.4 7.1-6.1 10.3-1.3 1.1-3.4.3-3.6-1.4l-.6-8.2C8.1 7.2 6.5 6 5 6.8\"/><path d=\"M11.5 8c2.3-.8 4.2.4 4 2.7-.2 2.2-1.7 4.3-3.3 5.7\"/><path d=\"M21 2v4m-2-2h4M3 14v4m-2-2h4\"/>", "pet-training": "<path d=\"M9 5a5.8 5.8 0 0 1 7 0l1.5 4.5M7 11c0 3 2 5 5 5s5-2 5-5M9 5C5 2.5 3 5.1 3.5 8.5c.3 2.1 2.3 3.1 3.7 1.2L9 5ZM16 5c4-2.5 6 0 5.5 3.5-.3 2.1-2.3 3.1-3.7 1.2L16 5Z\"/><path d=\"M10 9h.1m3.9 0h.1M11 12h2l-1 1Z\"/><path d=\"m14 20 2.2 2.2L21 17.4\"/>"});
ICONS.scaleWeight='<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7 10a5 5 0 0 1 10 0M12 10l2-3"/><path d="M9 17h6"/>';
function icon(name,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.file}</svg>`}
function hydrateIcons(root=document){root.querySelectorAll('[data-icon]').forEach(el=>{if(!el.dataset.iconDone){el.innerHTML=icon(el.dataset.icon);el.dataset.iconDone='1'}})}

const seed={profile:blankProfile(),tracking:[],guidelines:[],journal:[],documents:[],notifications:{emailEnabled:false,email:'',ntfyEnabled:false,ntfyServer:'https://ntfy.sh',ntfyTopic:'',lastSync:''},deviceId:'',notified:{}};

let state=normalizePets(loadState());
const petFields=['profile','tracking','guidelines','journal','documents'];
function blankProfile(){return {name:'',species:'dog',breed:'',birthdate:'',weight:'',weightReminder:{enabled:true,day:1,start:todayISO()},microchip:'',vet:'',allergies:'',regularMedication:'',photoX:50,photoY:50,photoZoom:1}}
function normalizePets(data){
  const normalize=p=>{p.profile={...blankProfile(),...p.profile};for(const k of ['tracking','guidelines','journal','documents'])p[k]=Array.isArray(p[k])?p[k]:[];return p};
  normalize(data);data.activePetId=data.activePetId||'legacy';data.otherPets=(Array.isArray(data.otherPets)?data.otherPets:[]).filter(p=>p&&p.id&&p.id!==data.activePetId).map(normalize);data.language=['ca','es','en'].includes(data.language)?data.language:'ca';data.notified=data.notified||{};data.deviceId=data.deviceId|| (crypto.randomUUID?crypto.randomUUID():uid('device'));return data;
}
function snapshotPet(){return {id:state.activePetId,...Object.fromEntries(petFields.map(k=>[k,state[k]]))}}
function pets(){return [snapshotPet(),...state.otherPets].filter(p=>p.profile.name||p.tracking.length||p.guidelines.length||p.journal.length||p.documents.length)}
function orderedPets(){return pets().sort((a,b)=>a.id==='legacy'?-1:b.id==='legacy'?1:a.id.localeCompare(b.id))}
function photoKey(){return state.activePetId==='legacy'?'profile-photo':'profile-photo-'+state.activePetId}
function switchPet(id){if(id===state.activePetId)return;const next=state.otherPets.find(p=>p.id===id);if(!next)return;const prev=snapshotPet();state.otherPets=state.otherPets.filter(p=>p.id!==id);if(prev.profile.name||prev.tracking.length||prev.guidelines.length||prev.journal.length||prev.documents.length)state.otherPets.push(prev);state.activePetId=id;petFields.forEach(k=>state[k]=next[k]);trackingFilter=documentFilter='Tots';saveState();renderAll()}
async function removePet(id){const pet=pets().find(p=>p.id===id);if(!pet)return;if(!confirm(`${pet.profile.name}\n${tr('Vols eliminar aquesta mascota i tot el seu historial? Aquesta acció no es pot desfer.')}`))return;
 const keys=[id==='legacy'?'profile-photo':'profile-photo-'+id,...pet.documents.map(d=>d.id),...pet.guidelines.flatMap(g=>(g.attachments||[]).map(a=>a.id)),...pet.journal.flatMap(j=>(j.attachments||[]).map(a=>a.id))];
 state.otherPets=state.otherPets.filter(p=>p.id!==id);if(id===state.activePetId){const next=state.otherPets.shift();state.activePetId=next?.id||uid('pet');petFields.forEach(k=>state[k]=next?next[k]:(k==='profile'?blankProfile():[]));trackingFilter=documentFilter='Tots'}saveState();renderAll();navigate('configuracio');toast('Mascota eliminada');await Promise.all(keys.map(k=>deleteBlob(k)));syncNotificationBackend({silent:true});}
function addPet(values){const id=uid('pet');state.otherPets.push({id,profile:{...blankProfile(),...values},tracking:[],guidelines:[],journal:[],documents:[]});switchPet(id);navigate('inici');toast('Mascota afegida');syncNotificationBackend({silent:true})}
function speciesLabel(p){return tr(({dog:'Gos',cat:'Gat',other:'Altres'})[p.species]||'Gos')}
function petAge(p){if(!p.birthdate)return '';const b=new Date(p.birthdate+'T12:00:00'),n=new Date();let months=(n.getFullYear()-b.getFullYear())*12+n.getMonth()-b.getMonth()-(n.getDate()<b.getDate()?1:0);if(months<0||!Number.isFinite(months))return '';let v=months>=12?Math.floor(months/12):months;return v+' '+tr(months>=12?(v===1?'any':'anys'):(v===1?'mes':'mesos'))}
function petMeta(p){return [speciesLabel(p),p.breed,petAge(p)].filter(Boolean).join(' · ')}
function renderPets(){const p=state.profile;document.getElementById('heroName').textContent=p.name||tr('La teva mascota');document.getElementById('heroMeta').textContent=petMeta(p);const list=orderedPets();document.querySelector('.pet-overview').classList.toggle('no-pets',!list.length);document.body.classList.toggle('no-active-pet',!list.length);document.getElementById('deleteCurrentPet').hidden=!list.length;document.querySelector('.pet-photo').classList.toggle('cat-avatar',p.species==='cat');document.querySelector('.pet-photo').classList.toggle('other-avatar',p.species==='other');document.getElementById('petSwitcher').innerHTML=list.map((x,i)=>`<button class="pet-chip pet-color-${i%6} ${x.id===state.activePetId?'selected':''}" data-pet="${esc(x.id)}" aria-pressed="${x.id===state.activePetId}"><span class="pet-mini">${icon(x.profile.species==='cat'?'cat':x.profile.species==='dog'?'dog':'paw',15)}</span><span>${esc(x.profile.name||tr('Mascota'))}</span></button>`).join('')+`<button class="pet-chip add-pet" data-add-pet aria-label="${tr('Afegir mascota')}">${icon('plus',18)}</button>`;document.getElementById('settingsPets').innerHTML=list.map(x=>`<div class="settings-pet-row"><button class="settings-pet" data-pet-edit="${esc(x.id)}">${icon(x.profile.species==='cat'?'cat':x.profile.species==='dog'?'dog':'paw')}<span><strong>${esc(x.profile.name||tr('Mascota'))}</strong><small>${esc(petMeta(x.profile))}</small></span>${icon('chevron-right',18)}</button><button type="button" class="delete-pet" data-delete-pet="${esc(x.id)}" aria-label="${tr('Eliminar mascota')}" title="${tr('Eliminar mascota')}">${icon('trash',19)}</button></div>`).join('');document.querySelectorAll('[data-lang]').forEach(x=>{x.classList.toggle('selected',x.dataset.lang===state.language);x.setAttribute('aria-pressed',String(x.dataset.lang===state.language))});const due=state.tracking.filter(x=>x.nextDate&&daysBetween(todayISO(),x.nextDate)<=0).length;document.getElementById('healthDot').classList.toggle('attention',due>0);document.getElementById('healthTitle').textContent=due?`${due} ${tr(due===1?'avís pendent':'avisos pendents')}`:tr('Sense avisos pendents');document.getElementById('healthDetail').textContent=tr('Recordatoris de salut');}

let cloudReady=false;
let cloudSaveTimer=null;
let currentScreen='inici';
let trackingFilter='Tots';
let documentFilter='Tots';
let pendingFiles=[];let pendingFileIndex=0;
let guidelineAttachmentDraft=[];
let journalAttachmentDraft=[];

function clone(x){return JSON.parse(JSON.stringify(x))}
function loadState(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY)||localStorage.getItem(OLD_STORAGE_KEY)||localStorage.getItem(LEGACY_STORAGE_KEY);
    if(!raw){const fresh=clone(seed);fresh.deviceId=(crypto.randomUUID?crypto.randomUUID():uid('device'));return fresh;}
    const saved=JSON.parse(raw);
    backupState("local",saved);
    const savedNotifications=saved.notifications||{};
    const merged={...seed,...saved,profile:{...seed.profile,...saved.profile},notifications:{
      ...seed.notifications,
      ...savedNotifications,
      email:savedNotifications.email??seed.notifications.email,
      ntfyServer:savedNotifications.ntfyServer??seed.notifications.ntfyServer,
      ntfyTopic:savedNotifications.ntfyTopic??seed.notifications.ntfyTopic,
      emailEnabled:typeof savedNotifications.emailEnabled==='boolean'?savedNotifications.emailEnabled:seed.notifications.emailEnabled,
      ntfyEnabled:typeof savedNotifications.ntfyEnabled==='boolean'?savedNotifications.ntfyEnabled:seed.notifications.ntfyEnabled
    }};
    const guidelineTones=['peach','mint','lilac','sky','yellow','rose'];
    merged.guidelines=(merged.guidelines||[]).map((g,i)=>({...g,tone:g.tone||guidelineTones[i%guidelineTones.length],attachments:Array.isArray(g.attachments)?g.attachments:[]}));
    merged.journal=(merged.journal||[]).map(j=>({...j,attachments:Array.isArray(j.attachments)?j.attachments:[]}));
    if(!merged.deviceId)merged.deviceId=(crypto.randomUUID?crypto.randomUUID():uid('device'));
    return merged;
  }catch{window.BLAT_LOCAL_READ_ERROR=true;return clone(seed)}
}
function dataConfig(){return (window.BLAT_CONFIG)||{dataFunctionUrl:'',supabaseAnonKey:'',appId:''}}
function cloudConfigured(){const c=dataConfig();return !!(c.dataFunctionUrl&&c.appId)}
async function dataRequest(payload){
  const cfg=dataConfig();if(!cfg.dataFunctionUrl)throw new Error('Backend de dades no configurat');
  const headers={'Content-Type':'application/json'};
  if(cfg.supabaseAnonKey){headers.apikey=cfg.supabaseAnonKey;headers.Authorization=`Bearer ${cfg.supabaseAnonKey}`}
  const res=await fetch(cfg.dataFunctionUrl,{method:'POST',headers,body:JSON.stringify({...payload,appId:cfg.appId})});
  let data={};try{data=await res.json()}catch{}
  if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
  return data;
}
let remoteFingerprint=null, saveQueue=Promise.resolve(), localRevision=0;
function backupState(kind,data){try{const key='blat-track-v26-backup-'+kind;if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))}catch(err){console.warn('Backup local',err)}}
function fingerprint(r){return r.found?JSON.stringify([r.updatedAt||'',r.data]):null}
function cloudNotice(message){const el=document.getElementById('cloudStatus');if(el){el.textContent=message;el.hidden=!message}}
function lockCloud(message){cloudReady=false;cloudNotice(message);document.getElementById('cloudGateMessage').textContent=message;const gate=document.getElementById('cloudGate');gate.hidden=false;document.querySelector('.app-shell').inert=true;}
function unlockCloud(){document.getElementById('cloudGate').hidden=true;document.querySelector('.app-shell').inert=false;cloudNotice('')}
function exportBackup(){const data={version:26,exportedAt:new Date().toISOString(),state,originalLocal:null,originalCloud:null};for(const [k,p] of [['originalLocal','local'],['originalCloud','cloud']])try{data[k]=JSON.parse(localStorage.getItem('blat-track-v26-backup-'+p)||'null')}catch{};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='blat-track-copia-'+todayISO()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
async function saveStateCloud(){if(!cloudConfigured()||!cloudReady)return false;const snapshot=clone(state);const operation=saveQueue.catch(()=>{}).then(async()=>{if(!cloudReady)return false;const current=await dataRequest({action:'load'});if(fingerprint(current)!==remoteFingerprint){lockCloud('Les dades del núvol han canviat en un altre dispositiu. Descarrega la còpia local i recarrega abans de continuar.');return false}await dataRequest({action:'save',data:snapshot});const saved=await dataRequest({action:'load'});if(!saved.found)throw Error('No s’ha pogut verificar el desament');remoteFingerprint=fingerprint(saved);cloudNotice('');return true});saveQueue=operation;return operation}
function scheduleCloudSave(){if(!cloudReady||!cloudConfigured())return;clearTimeout(cloudSaveTimer);cloudNotice('Desant…');cloudSaveTimer=setTimeout(()=>saveStateCloud().catch(err=>{console.error('Cloud save',err);lockCloud('No s’ha pogut verificar el desament. Descarrega la còpia local abans de recarregar.')}),150)}
function saveState(){localRevision++;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}catch(err){console.error(err);cloudNotice('No s’ha pogut desar la còpia local.')}scheduleCloudSave()}
async function migrateLocalFilesToCloud(){
  if(!cloudConfigured())return;
  const keys=new Set(pets().map(p=>p.id==='legacy'?'profile-photo':'profile-photo-'+p.id));
  for(const p of pets()){for(const g of [...p.guidelines,...p.journal])for(const a of g.attachments||[])keys.add(a.id);for(const d of p.documents)keys.add(d.id);}
  (state.guidelines||[]).forEach(g=>(g.attachments||[]).forEach(a=>a?.id&&keys.add(a.id)));
  (state.journal||[]).forEach(j=>(j.attachments||[]).forEach(a=>a?.id&&keys.add(a.id)));
  (state.documents||[]).forEach(d=>d?.id&&keys.add(d.id));
  for(const key of keys){
    const blob=await getLocalBlob(key).catch(()=>null);
    if(blob){try{await putBlob(key,blob)}catch(err){console.error('File migration',key,err)}}
  }
}
async function bootstrapCloudState(){
  if(!cloudConfigured()){unlockCloud();return;}
  lockCloud('Carregant les dades de Supabase…');
  try{
    const remote=await dataRequest({action:'load'});remoteFingerprint=fingerprint(remote);
    if(remote.found&&remote.data){
      backupState('cloud',remote.data);
      // Cloud is authoritative. Never re-upload cached files over an existing remote state.
      state=normalizePets({...clone(seed),...remote.data,profile:{...blankProfile(),...remote.data.profile},notifications:{...seed.notifications,...remote.data.notifications}});
      localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
      cloudReady=true;renderAll();unlockCloud();
      // Refresh weight reminders after successful cloud load (once per calendar month).
      await refreshWeightReminders();
    }else{
      if(window.BLAT_LOCAL_READ_ERROR)throw Error('No s’ha pogut llegir la còpia local');
      cloudReady=true;await migrateLocalFilesToCloud();
      if(!await saveStateCloud())return;renderAll();if(cloudReady)unlockCloud();await syncNotificationBackend({silent:true});
    }
  }catch(err){console.error('Cloud bootstrap',err);lockCloud('No s’han pogut carregar les dades de Supabase. Recarrega o descarrega una còpia local abans de continuar.');}
}

function esc(s=''){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function lines(s=''){return esc(s).split(/\n+/).filter(Boolean)}
function linkify(s=''){
  const safe=esc(s);
  return safe.replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\n/g,'<br>');
}
function formatDate(iso){if(!iso)return tr('Sense data');return new Intl.DateTimeFormat(({ca:'ca-ES',es:'es-ES',en:'en-GB'})[state.language]||'ca-ES',{day:'numeric',month:'short',year:'numeric'}).format(new Date(iso.slice(0,10)+'T12:00:00'))}
function daysBetween(a,b){return Math.ceil((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000)}
function addInterval(dateStr,value,unit){
  if(!dateStr||!value)return'';
  const [y,m,day]=dateStr.split('-').map(Number);value=Number(value);
  const d=new Date(y,m-1,day,12,0,0);
  if(unit==='days')d.setDate(d.getDate()+value);
  if(unit==='weeks')d.setDate(d.getDate()+value*7);
  if(unit==='months'){
    const originalDay=d.getDate();
    d.setDate(1);d.setMonth(d.getMonth()+value);
    const lastDay=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
    d.setDate(Math.min(originalDay,lastDay));
  }
  if(unit==='years'){
    const originalDay=d.getDate(),originalMonth=d.getMonth();
    d.setDate(1);d.setFullYear(d.getFullYear()+value);d.setMonth(originalMonth);
    const lastDay=new Date(d.getFullYear(),originalMonth+1,0).getDate();
    d.setDate(Math.min(originalDay,lastDay));
  }
  const yy=d.getFullYear(),mm=String(d.getMonth()+1).padStart(2,'0'),dd=String(d.getDate()).padStart(2,'0');
  return `${yy}-${mm}-${dd}`;
}
function dueText(date){if(!date)return tr('Sense data');const diff=daysBetween(todayISO(),date);if(diff===0)return tr('Avui');if(diff===1)return tr('Demà');const n=Math.abs(diff);if(diff<0)return state.language==='en'?`${n} ${n===1?'day':'days'} overdue`:state.language==='es'?`Hace ${n} ${n===1?'día':'días'}`:`Fa ${n} ${n===1?'dia':'dies'}`;return state.language==='en'?`In ${n} days`:state.language==='es'?`En ${n} días`:`D’aquí ${n} dies`}
function unitLabel(unit,val){const one=Number(val)===1;return tr(({days:one?'dia':'dies',weeks:one?'setmana':'setmanes',months:one?'mes':'mesos',years:one?'any':'anys'})[unit]||unit)}
const CARE_META={"Desparasitació interna": ["tablet", "peach"], "Desparasitació externa": ["parasite", "peach"], "Vacuna": ["syringe", "rose"], "Revisió": ["stethoscope", "mint"], "Medicació": ["pill", "mint"], "Analítiques": ["lab", "mint"], "Raspallat": ["groom-brush", "lilac"], "Bany": ["bubbles", "sky"], "Desllanat i perruqueria": ["comb", "lilac"], "Tall d'ungles": ["paw", "sky"], "Neteja d'orelles": ["pet-ear-clean", "sky"], "Higiene dental": ["tooth", "sky"], "Neteja d'ulls": ["eye", "sky"], "Higiene": ["sparkles", "sky"], "Control de pes": ["scale", "mint"], "Alimentació": ["bowl", "yellow"], "Suplements": ["bottle", "yellow"], "Activitat física": ["activity", "mint"], "Educació i entrenament": ["pet-training", "mint"], "Altres": ["file", "neutral"], "Desparasitació": ["tablet", "peach"]};
function careCategory(item){if(item.category==='Desparasitació'){return /extern|puces|paparres|pulgas|garrapatas|fleas|ticks/i.test(item.subtype||'')?'Desparasitació externa':'Desparasitació interna'}return item.category||'Altres'}
function careIcon(item){return (CARE_META[careCategory(item)]||CARE_META.Altres)[0]}
function careTone(item){return (CARE_META[careCategory(item)]||CARE_META.Altres)[1]}
const JOURNAL_META={"Salut": ["Símptomes i malestar", "circle-alert", "peach", "Què has observat?", "Ex. Diarrea, picor, coixesa…", "Com ha evolucionat? Quan ha començat?"], "Visita veterinari": ["Visita veterinària", "stethoscope", "sky", "Motiu de la visita", "Ex. Revisió per picor", "Què ha indicat el veterinari?"], "Diagnòstic": ["Diagnòstic", "stethoscope", "sky", "Títol", "Ex. Otitis", "Afegeix els detalls que vulguis recordar."], "Lesió o accident": ["Lesió o accident", "heart", "rose", "Títol", "Ex. Ferida a la pota", "Afegeix els detalls que vulguis recordar."], "Medicació": ["Tractament i medicació", "pill", "lilac", "Medicament o tractament", "Ex. Tractament de la pell", "Anota la pauta indicada, la resposta o les observacions."], "Proves": ["Proves i resultats", "lab", "rose", "Quina prova?", "Ex. Analítica de sang", "Anota els resultats o adjunta l’informe."], "Alimentació": ["Alimentació i digestió", "bowl", "yellow", "Què ha canviat?", "Ex. Canvi de pinso", "Anota el menjar, la tolerància o altres detalls."], "Comportament": ["Comportament", "activity", "mint", "Títol", "Ex. Canvi de comportament", "Afegeix els detalls que vulguis recordar."], "Cures": ["Higiene i cures", "bubbles", "sky", "Quina cura has fet?", "Ex. Bany o neteja d’orelles", "Afegeix els detalls que vulguis recordar."], "Millora": ["Evolució i recuperació", "activity", "mint", "Què ha canviat?", "Ex. Millora de la pell", "Descriu els canvis que has observat."], "Altres": ["Altres observacions", "notebook", "neutral", "Què vols recordar?", "Ex. Una observació important", "Afegeix els detalls que vulguis recordar."]};
let journalFilter='Tots',journalQuery='',journalEditing=null,journalPetId=null;
function journalCareCategory(j){if(j.careCategory)return j.careCategory;const title=j.title||'',notes=j.notes||'';if(!/ · (fet|hecho|done)$/i.test(title)||!/(proper recordatori|próximo recordatorio|next reminder)/i.test(notes))return '';const name=title.replace(/ · (fet|hecho|done)$/i,'').trim();const recorded=notes.split(' · ')[0].split('. ')[0].trim();if(recorded==='Desparasitació')return careCategory({category:recorded,subtype:notes});if(recorded==='Higiene'){if(/orell|oíd|ear/i.test(name+' '+notes))return "Neteja d'orelles";if(/dutx|bany|baño|bath/i.test(name))return 'Bany';if(/raspall|cepill|brush/i.test(name))return 'Raspallat';}if(CARE_META[recorded])return recorded;const item=state.tracking.find(t=>t.name===name);return item?careCategory(item):''}
function journalMeta(j){const t=JOURNAL_META[j.type]||JOURNAL_META.Altres,c=journalCareCategory(j);return c?[c,careIcon({category:c}),careTone({category:c}),'Què s’ha fet?','Ex. Nom del producte o cura',t[5]]:t}
function journalTone(type=''){return (JOURNAL_META[type]||JOURNAL_META.Altres)[2]}
function journalTitle(j){return (j.title||'').trim()||tr(journalMeta(j)[0])}
function journalGroup(j){return journalCareCategory(j)?'__care':(JOURNAL_META[j.type]?j.type:'Altres')}
function journalGroupLabel(k){return k==='Tots'?'Tots els registres':k==='__care'?'Registres de seguiment':(JOURNAL_META[k]||JOURNAL_META.Altres)[0]}
function journalMonth(d){if(!/^\d{4}-\d{2}/.test(d||''))return tr('Sense data');const date=new Date(d.slice(0,7)+'-01T12:00:00');if(isNaN(date))return tr('Sense data');return new Intl.DateTimeFormat(({ca:'ca-ES',es:'es-ES',en:'en-GB'})[state.language]||'ca-ES',{month:'long',year:'numeric'}).format(date)}
function documentTone(cat=''){return({'Carnet de vacunació':'yellow','Analítiques':'lilac','Receptes':'peach','Informes':'sky','Altres':'orange'})[cat]||'neutral'}
function fileIcon(type=''){if(type.startsWith('image/'))return'image';if(type.includes('pdf'))return'file';return'paperclip'}

function navigate(screen){
  currentScreen=screen;
  document.querySelectorAll('.screen').forEach(el=>el.classList.toggle('active',el.dataset.screen===screen));
  document.querySelectorAll('[data-nav]').forEach(el=>el.classList.toggle('active',el.dataset.nav===screen));
  const titles={inici:'Inici',seguiment:'Seguiment',pes:'Control del pes',pautes:'Pautes',quadern:'Quadern',documents:'Documents',notificacions:'Notificacions',perfil:'Perfil',configuracio:'Configuració'};
  document.getElementById('screenTitle').textContent=screen==='inici'?'':tr(titles[screen]||'Blami');
  document.body.classList.toggle('home-screen',screen==='inici');
  window.scrollTo({top:0,behavior:'smooth'});
}

function photoCropValues(){return {x:Number(state.profile.photoX??50),y:Number(state.profile.photoY??50),zoom:Number(state.profile.photoZoom??1)}}
function applyPhotoCrop(img){if(!img)return;const {x,y,zoom}=photoCropValues();img.style.objectPosition=`${x}% ${y}%`;img.style.transform=`scale(${zoom})`;img.style.transformOrigin=`${x}% ${y}%`}
function applyCropToAllPhotos(){['headerAvatar','sidebarAvatar','heroAvatar','profilePhoto'].forEach(id=>applyPhotoCrop(document.getElementById(id)))}
function renderAll(){renderPets();renderHeaderPhoto();renderHome();renderTracking();renderGuidelines();renderJournal();renderProfile();renderDocuments();renderNotifications();renderWeight();hydrateIcons();translateUI();checkNotifications()}
async function renderHeaderPhoto(){
  await Promise.all([
    loadBlobImage(photoKey(),document.getElementById('headerAvatar'),document.getElementById('avatarFallback')),
    loadBlobImage(photoKey(),document.getElementById('sidebarAvatar'),document.getElementById('sidebarAvatarFallback')),
    loadBlobImage(photoKey(),document.getElementById('heroAvatar'),document.getElementById('heroAvatarFallback'))
  ]);
  applyCropToAllPhotos();
}

function globalAlerts(){return orderedPets().flatMap(p=>[...p.tracking,...weightSchedule(p,1)].filter(t=>t.nextDate&&daysBetween(todayISO(),t.nextDate)<=7).map(t=>({p,t}))).sort((a,b)=>a.t.nextDate.localeCompare(b.t.nextDate))}
let alertPetFilter='all';
function renderAlerts(){const all=globalAlerts(),list=orderedPets();if(alertPetFilter!=='all'&&!list.some(p=>p.id===alertPetFilter))alertPetFilter='all';const visible=all.filter(x=>alertPetFilter==='all'||x.p.id===alertPetFilter);document.getElementById('alertPetFilters').innerHTML=[{id:'all',profile:{name:tr('Totes')}},...list].map(p=>`<button class="filter-btn ${alertPetFilter===p.id?'active':''}" data-alert-filter="${esc(p.id)}">${esc(p.profile.name)} · ${all.filter(x=>(p.id==='all'||x.p.id===p.id)&&x.t.nextDate<=todayISO()).length}</button>`).join('');const due=visible.filter(x=>x.t.nextDate<=todayISO()),upcoming=visible.filter(x=>x.t.nextDate>todayISO());const globalCount=all.filter(x=>x.t.nextDate<=todayISO()).length;const badge=document.getElementById('alertBadge');badge.hidden=globalCount===0;badge.textContent=globalCount>99?'99+':globalCount;document.getElementById('globalDueCount').textContent=due.length;const row=({p,t},pending)=>`<div class="pending-task tone-${careTone(t)}"><button class="task-info" data-alert-pet="${esc(p.id)}" data-alert-item="${esc(t.id)}"><span class="task-icon">${icon(careIcon(t))}</span><span><strong>${esc(t.name||tr('Seguiment'))}</strong><span class="alert-pet-label">${icon(p.profile.species==='cat'?'cat':p.profile.species==='dog'?'dog':'paw',16)} ${esc(p.profile.name||tr('Mascota'))}</span><small>${esc(tr(careCategory(t)))}</small><span class="task-status ${t.nextDate<todayISO()?'late':''}">${esc(dueText(t.nextDate))}</span></span></button>${pending?`<button class="task-done" data-alert-done="${esc(t.id)}" data-alert-owner="${esc(p.id)}">${icon('check',18)}<span>${tr('Fet')}</span></button>`:''}</div>`;document.getElementById('globalDueList').innerHTML=due.length?due.map(x=>row(x,true)).join(''):`<div class="pending-empty">${icon('check',19)} ${tr('No tens tasques pendents')}</div>`;document.getElementById('globalUpcomingList').innerHTML=upcoming.length?upcoming.map(x=>row(x,false)).join(''):`<div class="empty">${tr('Cap avís pròxim')}</div>`;}
function renderHome(){renderAlerts();
  const pending=[...state.tracking].filter(x=>x.nextDate&&x.nextDate<=todayISO()).sort((a,b)=>a.nextDate.localeCompare(b.nextDate));
  const upcoming=[...state.tracking].filter(x=>x.nextDate&&x.nextDate>todayISO()).sort((a,b)=>a.nextDate.localeCompare(b.nextDate)).slice(0,4);
  document.getElementById('pendingCount').textContent=pending.length;
  document.getElementById('pendingList').innerHTML=pending.length?pending.map(item=>`<div class="pending-task tone-${careTone(item)}"><button class="task-info" data-edit-tracking="${esc(item.id)}"><span class="task-icon">${icon(careIcon(item))}</span><span><strong>${esc(item.name||tr('Seguiment'))}</strong><small>${esc(tr(careCategory(item)))} · ${esc(formatDate(item.nextDate))}</small><span class="task-status ${item.nextDate<todayISO()?'late':''}">${esc(dueText(item.nextDate))}</span></span></button><button class="task-done" data-done-tracking="${esc(item.id)}" aria-label="${esc(tr('Marcar com a fet'))}">${icon('check',18)}<span>${tr('Fet')}</span></button></div>`).join(''):`<div class="pending-empty">${icon('check',19)}<span>${tr('No tens tasques pendents')}</span></div>`;
  document.getElementById('summaryUpcoming').textContent=state.tracking.filter(x=>x.nextDate&&daysBetween(todayISO(),x.nextDate)>0&&daysBetween(todayISO(),x.nextDate)<=30).length;
  document.getElementById('summaryGuidelines').textContent=state.guidelines.length;
  document.getElementById('summaryJournal').textContent=state.journal.length;
  document.getElementById('summaryDocuments').textContent=state.documents.length;
  document.getElementById('upcomingList').innerHTML=upcoming.length?upcoming.map(item=>`<button class="card notice-card tone-${careTone(item)}" data-edit-tracking="${item.id}" style="text-align:left;width:100%"><div class="notice-icon">${icon(careIcon(item))}</div><div class="notice-body"><div class="notice-title">${esc(item.name||'Seguiment sense nom')}</div><div class="notice-meta">${esc(item.subtype||tr(item.category))} · ${esc(tr(item.format||''))}</div></div><div class="notice-date">${dueText(item.nextDate)}<span>${formatDate(item.nextDate)}</span></div></button>`).join(''):`<div class="empty"><strong>Cap avís pròxim</strong>Els nous recordatoris apareixeran aquí.</div>`;
  const recent=[...state.journal].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,4);
  document.getElementById('recentJournal').innerHTML=recent.length?recent.map(j=>`<button class="card notice-card tone-${journalMeta(j)[2]}" data-edit-journal="${j.id}" style="text-align:left;width:100%"><div class="notice-icon">${icon(journalMeta(j)[1])}</div><div class="notice-body"><div class="notice-title">${esc(journalTitle(j))}</div><div class="notice-meta">${esc(tr(journalMeta(j)[0]))} · ${formatDate(j.date)}</div></div>${icon('chevron-right',17)}</button>`).join(''):`<div class="empty"><strong>Encara no hi ha anotacions</strong>Quan passi alguna cosa, deixa-la apuntada aquí.</div>`;
}

function renderTracking(){
  const cats=['Tots',...new Set(state.tracking.map(careCategory))];
  document.getElementById('trackingFilters').innerHTML=cats.map(c=>`<button class="filter-btn ${trackingFilter===c?'active':''}" data-track-filter="${esc(c)}">${esc(c)}</button>`).join('');
  const filtered=trackingFilter==='Tots'?state.tracking:state.tracking.filter(x=>careCategory(x)===trackingFilter);const groups={};filtered.forEach(x=>{const cat=careCategory(x);(groups[cat]??=[]).push(x)});
  const keys=Object.keys(groups);
  document.getElementById('trackingGroups').innerHTML=keys.length?keys.map(cat=>`<div><div class="group-head"><h3>${esc(cat)}</h3><span class="group-count">${groups[cat].length} ${tr(groups[cat].length===1?'item':'items')}</span></div><div class="stack">${groups[cat].sort((a,b)=>(a.nextDate||'9999').localeCompare(b.nextDate||'9999')).map(trackingCard).join('')}</div></div>`).join(''):`<div class="empty"><strong>No hi ha res aquí</strong>Pots afegir qualsevol vacuna, pastilla, crema, revisió o el que necessitis.</div>`;
}
function trackingCard(item){return`<div class="card tracking-card tone-${careTone(item)}"><div class="card-icon">${icon(careIcon(item))}</div><div class="tracking-main"><h4>${esc(item.name||'Seguiment sense nom')}</h4><p>${esc(item.subtype||tr(item.category))}${item.format?` · ${esc(tr(item.format))}`:''}</p><div class="inline-tags"><span class="pill">${esc(tr(careCategory(item)))}</span>${item.intervalValue?`<span class="pill">${tr('Cada')} ${item.intervalValue} ${unitLabel(item.intervalUnit,item.intervalValue)}</span>`:''}</div>${item.notes?`<p style="margin-top:9px">${esc(item.notes)}</p>`:''}</div><div class="tracking-actions"><div class="due">${item.nextDate?dueText(item.nextDate):item.completedAt?tr('Fet'):tr('Sense data')}<br><span style="color:var(--muted);font-weight:600">${item.nextDate?formatDate(item.nextDate):''}</span></div><div><button class="tiny-btn" data-edit-tracking="${item.id}">Editar</button> ${item.nextDate||!item.completedAt?`<button class="done-btn" data-done-tracking="${item.id}">${tr('Fet ✓')}</button>`:''}</div></div></div>`}

function renderGuidelines(){
  const list=document.getElementById('guidelinesList');
  list.innerHTML=state.guidelines.length?state.guidelines.map(g=>{
    const tone=g.tone||['peach','mint','lilac','sky','yellow','rose'][state.guidelines.indexOf(g)%6];
    return `<article class="card guideline-card guideline-card-full tone-${tone}">
      <div class="guideline-top">
        <div><span class="pill">Pauta habitual</span><h4 style="margin-top:8px">${esc(g.title||'Pauta sense títol')}</h4></div>
        <button class="card-menu" data-edit-guideline="${g.id}" aria-label="Editar pauta">${icon('edit',17)}</button>
      </div>
      ${g.when?`<section class="guideline-card-section"><span class="guideline-section-label">Quan la faig servir?</span><div class="guideline-card-text">${linkify(g.when)}</div></section>`:''}
      ${g.instructions?`<section class="guideline-card-section"><span class="guideline-section-label">Indicacions</span><div class="guideline-card-text">${linkify(g.instructions)}</div></section>`:''}
      ${g.products?`<section class="guideline-card-section"><span class="guideline-section-label">Productes / menjar</span><div class="guideline-card-text">${linkify(g.products)}</div></section>`:''}
      ${g.notes?`<section class="guideline-card-section"><span class="guideline-section-label">Notes</span><div class="guideline-card-text">${linkify(g.notes)}</div></section>`:''}
      ${(g.attachments||[]).length?`<section class="guideline-card-section guideline-card-files"><span class="guideline-section-label">Fotos i documents</span><div class="guideline-media-grid">${g.attachments.map(a=>`<button class="guideline-media" data-open-guideline-file="${a.id}"><div class="guideline-media-preview" data-guideline-preview="${a.id}">${icon(fileIcon(a.type))}</div><div class="guideline-media-copy"><strong>${esc(a.name)}</strong>${a.description?`<span>${esc(a.description)}</span>`:''}</div></button>`).join('')}</div></section>`:''}
    </article>`
  }).join(''):`<div class="empty"><strong>Cap pauta encara</strong>Afegeix aquelles indicacions que et dona el veterinari i vols recordar.</div>`;
  hydrateGuidelinePreviews();
}

function guidelineDetailSection(label,content){
  if(!content)return'';
  return `<section class="guideline-detail-section"><span class="eyebrow">${label}</span><div class="guideline-detail-text">${linkify(content)}</div></section>`;
}

async function openGuidelineView(item){
  if(!item)return;
  const dlg=document.getElementById('guidelineViewDialog');
  document.getElementById('guidelineViewTitle').textContent=item.title||'Pauta';
  const body=document.getElementById('guidelineViewBody');
  body.innerHTML=`
    ${item.when?guidelineDetailSection('QUAN LA FAIG SERVIR?',item.when):''}
    ${item.instructions?guidelineDetailSection('INDICACIONS',item.instructions):''}
    ${item.products?guidelineDetailSection('PRODUCTES / MENJAR',item.products):''}
    ${item.notes?guidelineDetailSection('NOTES',item.notes):''}
    ${(item.attachments||[]).length?`<section class="guideline-detail-section"><span class="eyebrow">FOTOS I DOCUMENTS</span><div class="guideline-detail-media">${item.attachments.map(a=>`<button class="guideline-detail-file" data-open-guideline-file="${a.id}"><div class="guideline-detail-file-preview" data-guideline-view-preview="${a.id}">${icon(fileIcon(a.type))}</div><div><strong>${esc(a.name)}</strong>${a.description?`<span>${esc(a.description)}</span>`:''}</div></button>`).join('')}</div></section>`:''}
  `;
  document.getElementById('guidelineViewEdit').dataset.editGuideline=item.id;
  dlg.showModal();
  const previews=[...body.querySelectorAll('[data-guideline-view-preview]')];
  await Promise.all(previews.map(async node=>{
    const id=node.dataset.guidelineViewPreview;
    const meta=(item.attachments||[]).find(a=>a.id===id);
    if(!meta?.type?.startsWith('image/'))return;
    const blob=await getBlob(id);if(!blob)return;
    const url=URL.createObjectURL(blob);node.innerHTML=`<img src="${url}" alt="">`;setTimeout(()=>URL.revokeObjectURL(url),120000);
  }));
}

async function hydrateGuidelinePreviews(){
  const nodes=[...document.querySelectorAll('[data-guideline-preview]')];
  await Promise.all(nodes.map(async node=>{const id=node.dataset.guidelinePreview;const meta=state.guidelines.flatMap(g=>g.attachments||[]).find(a=>a.id===id);if(!meta||!meta.type?.startsWith('image/'))return;const blob=await getBlob(id);if(!blob)return;const url=URL.createObjectURL(blob);node.innerHTML=`<img src="${url}" alt="">`;setTimeout(()=>URL.revokeObjectURL(url),120000)}));
}

function renderJournal(){
  if(journalPetId!==state.activePetId){journalPetId=state.activePetId;journalFilter='Tots';journalQuery='';document.getElementById('journalSearch').value=''}
  const all=[...state.journal].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const filters=['Tots',...new Set(all.map(journalGroup))];if(!filters.includes(journalFilter))journalFilter='Tots';
  document.getElementById('journalFilters').innerHTML=filters.map(k=>`<button type="button" class="filter-btn ${journalFilter===k?'active':''}" data-journal-filter="${esc(k)}" aria-pressed="${journalFilter===k}">${esc(tr(journalGroupLabel(k)))}</button>`).join('');
  const normal=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const items=all.filter(j=>(journalFilter==='Tots'||journalGroup(j)===journalFilter)&&normal([j.title,j.notes,tr(journalMeta(j)[0]),...(j.attachments||[]).map(a=>a.name)].join(' ')).includes(normal(journalQuery)));
  document.getElementById('journalTimeline').innerHTML=items.length?items.map(j=>{const m=journalMeta(j);return `<article class="card journal-card journal-entry journal-tone-${m[2]}"><div class="journal-date">${esc(formatDate(j.date))}</div><div class="journal-entry-head"><div class="journal-entry-icon">${icon(m[1],23)}</div><div class="journal-entry-main"><h4>${esc(journalTitle(j))}</h4><div class="journal-entry-meta"><span>${esc(tr(m[0]))}</span></div>${journalCareCategory(j)?`<span class="journal-origin">${esc(tr('Registre de seguiment'))}</span>`:''}</div><button class="card-menu" data-edit-journal="${esc(j.id)}" aria-label="Editar">${icon('more')}</button></div>${j.notes?`<p class="journal-entry-notes">${esc(j.notes)}</p>`:''}${j.attachments?.length?`<div class="journal-media-grid">${j.attachments.map(a=>`<button class="journal-media" data-open-journal-file="${esc(a.id)}"><div class="journal-media-preview" data-journal-preview="${esc(a.id)}">${icon(fileIcon(a.type))}</div><span>${esc(a.description||a.name||'')}</span></button>`).join('')}</div>`:''}</article>`}).join(''):`<div class="empty"><strong>${esc(tr(all.length?'Sense coincidències':'Quadern buit'))}</strong>${esc(tr(all.length?'Prova amb una altra cerca o categoria.':'Afegeix visites, símptomes, millores o qualsevol cosa que vulguis recordar.'))}</div>`;
  hydrateJournalPreviews();
}
function updateJournalFields(){const f=document.getElementById('journalForm'),m=journalEditing&&journalCareCategory(journalEditing)?journalMeta(journalEditing):(JOURNAL_META[f.elements.type.value]||JOURNAL_META.Altres);f.elements.title.placeholder=tr(m[4]||'Breu descripció');f.elements.notes.placeholder=tr(m[5]||'Afegeix els detalls que vulguis recordar.');}
function populateJournalTypes(item){const field=document.getElementById('journalType');const current=item?.type||'Salut';const options=item&&journalCareCategory(item)?[[current,journalMeta(item)[0]]]:Object.entries(JOURNAL_META).map(([k,v])=>[k,v[0]]);if(!options.some(([k])=>k===current))options.push([current,current]);field.innerHTML=options.map(([k,label])=>`<option value="${esc(k)}">${esc(tr(label))}</option>`).join('');field.value=current;}
async function hydrateJournalPreviews(){
  const nodes=[...document.querySelectorAll('[data-journal-preview]')];
  await Promise.all(nodes.map(async node=>{const id=node.dataset.journalPreview;const meta=state.journal.flatMap(j=>j.attachments||[]).find(a=>a.id===id);if(!meta||!meta.type?.startsWith('image/'))return;const blob=await getBlob(id);if(!blob)return;const url=URL.createObjectURL(blob);node.innerHTML=`<img src="${url}" alt="">`;setTimeout(()=>URL.revokeObjectURL(url),120000)}));
}


function renderProfile(){const f=document.getElementById('profileForm');f.elements.weight.readOnly=weightHistory(state.profile).length>0;Object.entries(state.profile).forEach(([k,v])=>{if(f.elements[k])f.elements[k].value=v||''});document.getElementById('profileNameTitle').textContent=state.profile.name||tr('Mascota');document.getElementById('profileSummary').textContent=[state.profile.breed,state.profile.weight?`${state.profile.weight} kg`:null].filter(Boolean).join(' · ');document.getElementById('sidebarDogName').textContent=state.profile.name||tr('Mascota');document.getElementById('sidebarDogMeta').textContent=petMeta(state.profile);loadBlobImage(photoKey(),document.getElementById('profilePhoto'),document.getElementById('profilePhotoFallback')).then(()=>applyPhotoCrop(document.getElementById('profilePhoto')))}
function renderDocuments(){
  const cats=['Tots','Carnet de vacunació','Analítiques','Receptes','Informes','Altres'];document.getElementById('documentFilters').innerHTML=cats.map(c=>`<button class="filter-btn ${documentFilter===c?'active':''}" data-doc-filter="${esc(c)}">${esc(c)}</button>`).join('');
  const docs=(documentFilter==='Tots'?state.documents:state.documents.filter(d=>d.category===documentFilter)).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  document.getElementById('documentsList').innerHTML=docs.length?docs.map(d=>`<div class="card doc-card tone-${documentTone(d.category)}"><div class="doc-icon">${icon(fileIcon(d.type))}</div><div><div class="doc-title">${esc(d.name)}</div><div class="doc-meta">${esc(tr(d.category))} · ${formatDate(d.createdAt.slice(0,10))}${d.note?` · ${esc(d.note)}`:''}</div></div><div class="doc-actions"><button data-open-doc="${d.id}" title="Obrir">${icon('external')}</button><button data-delete-doc="${d.id}" title="Eliminar">${icon('trash')}</button></div></div>`).join(''):`<div class="empty"><strong>Encara no hi ha arxius</strong>Puja el carnet de vacunació, analítiques, receptes, informes o qualsevol altre document.</div>`;
}

let trackingNextDateManual=false;
function calculatedTrackingNextDate(){
  const f=document.getElementById('trackingForm');
  return addInterval(f.elements.lastDate.value,f.elements.intervalValue.value,f.elements.intervalUnit.value);
}
function refreshTrackingNextDate({force=false}={}){
  const f=document.getElementById('trackingForm'),next=f.elements.nextDate;
  const calculated=calculatedTrackingNextDate();
  if(!calculated)return;
  if(force||!trackingNextDateManual||!next.value)next.value=calculated;
}
function openTracking(item=null){
  const dlg=document.getElementById('trackingDialog'),f=document.getElementById('trackingForm');
  f.reset();f.elements.notifyBefore.value=15;f.elements.notifySameDay.checked=true;f.elements.intervalUnit.value='months';f.elements.id.value='';
  document.getElementById('trackingModalTitle').textContent=item?'Editar seguiment':'Nou seguiment';
  f.querySelector('[data-action="delete-tracking"]').classList.toggle('hidden',!item);
  if(item)Object.entries(item).forEach(([k,v])=>{if(f.elements[k])f.elements[k].type==='checkbox'?f.elements[k].checked=!!v:f.elements[k].value=v??''});
  if(item)f.elements.category.value=careCategory(item);
  const calculated=calculatedTrackingNextDate();
  trackingNextDateManual=!!(item?.nextDate&&calculated&&item.nextDate!==calculated);
  if(!item)trackingNextDateManual=false;
  refreshTrackingNextDate();
  updateCareFields(item?.format||'');updateCarePreview();translateUI();dlg.showModal();
}
function openGuideline(item=null){
  const dlg=document.getElementById('guidelineDialog'),f=document.getElementById('guidelineForm');f.reset();f.elements.id.value='';document.getElementById('guidelineModalTitle').textContent=item?'Editar pauta':'Nova pauta';f.querySelector('[data-action="delete-guideline"]').classList.toggle('hidden',!item);
  if(item)Object.entries(item).forEach(([k,v])=>{if(f.elements[k]&&k!=='attachments')f.elements[k].value=v??''});
  guidelineAttachmentDraft=(item?.attachments||[]).map(a=>({...a,isNew:false,file:null,deleted:false}));renderGuidelineAttachmentEditor();dlg.showModal();
}
function openJournal(item=null){const dlg=document.getElementById('journalDialog'),f=document.getElementById('journalForm');f.reset();f.elements.id.value='';f.elements.date.value=todayISO();journalEditing=item;populateJournalTypes(item);document.getElementById('journalModalTitle').textContent=item?'Editar anotació':'Nova anotació';f.querySelector('[data-action="delete-journal"]').classList.toggle('hidden',!item);if(item)Object.entries(item).forEach(([k,v])=>{if(f.elements[k]&&k!=='attachments')f.elements[k].value=v??''});journalAttachmentDraft=(item?.attachments||[]).map(a=>({...a,isNew:false,file:null,deleted:false}));renderJournalAttachmentEditor();updateJournalFields();dlg.showModal()}

function markDone(id){const item=state.tracking.find(x=>x.id===id);if(!item)return;const doneDate=todayISO();if(!confirm(tr('Confirmes que has fet aquesta tasca avui?')))return;item.lastDate=doneDate;item.nextDate=item.intervalValue?addInterval(doneDate,item.intervalValue,item.intervalUnit):'';item.completedAt=doneDate;state.journal.push({id:uid('j'),date:doneDate,type:careCategory(item)==='Alimentació'?'Alimentació':['Desparasitació interna','Desparasitació externa','Medicació','Suplements'].includes(careCategory(item))?'Medicació':careCategory(item)==='Revisió'?'Visita veterinari':'Salut',careCategory:careCategory(item),title:`${item.name||'Seguiment'} · ${tr('Fet')}`,notes:`${item.category||'Altres'}${item.subtype?` · ${item.subtype}`:''}. Proper recordatori: ${item.nextDate?formatDate(item.nextDate):'sense data'}.`,attachments:[]});saveState();syncNotificationBackend({silent:true});renderAll();toast(`${item.name||tr('Seguiment')} · ${tr('Fet')}`)}

async function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(DB_STORE))db.createObjectStore(DB_STORE)};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function putLocalBlob(key,blob){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,'readwrite');tx.objectStore(DB_STORE).put(blob,key);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)})}
async function getLocalBlob(key){const db=await openDB();return new Promise((resolve,reject)=>{const req=db.transaction(DB_STORE,'readonly').objectStore(DB_STORE).get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function deleteLocalBlob(key){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,'readwrite');tx.objectStore(DB_STORE).delete(key);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)})}
async function putBlob(key,blob){
  if(cloudConfigured()&&!cloudReady)throw Error('Supabase no està disponible');
  await putLocalBlob(key,blob);
  if(!cloudConfigured())return;
  const cfg=dataConfig();const form=new FormData();form.append('action','upload');form.append('appId',cfg.appId);form.append('key',key);form.append('file',blob,key);
  const headers={};if(cfg.supabaseAnonKey){headers.apikey=cfg.supabaseAnonKey;headers.Authorization=`Bearer ${cfg.supabaseAnonKey}`}
  const res=await fetch(cfg.dataFunctionUrl,{method:'POST',headers,body:form});let data={};try{data=await res.json()}catch{};if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
}
async function getBlob(key){
  const local=await getLocalBlob(key).catch(()=>null);if(local)return local;
  if(!cloudConfigured())return null;
  try{const data=await dataRequest({action:'download',key});const res=await fetch(data.url);if(!res.ok)throw new Error(`Error ${res.status}`);const blob=await res.blob();await putLocalBlob(key,blob);return blob}catch(err){console.error('Cloud file download',err);return null}
}
async function deleteBlob(key){
  // Retain original files in storage for recovery; removing metadata hides them in the app.
}
async function loadBlobImage(key,img,fallback){if(!img||!fallback)return;const request=uid('photo');img.dataset.request=request;if(img.dataset.objectUrl){URL.revokeObjectURL(img.dataset.objectUrl);delete img.dataset.objectUrl}img.style.display='none';fallback.style.display='grid';fallback.innerHTML=icon(state.profile.species==='cat'?'cat':state.profile.species==='dog'?'dog':'paw',32);try{const blob=await getBlob(key);if(img.dataset.request!==request)return;if(blob){const url=URL.createObjectURL(blob);img.dataset.objectUrl=url;img.src=url;img.style.display='block';fallback.style.display='none';applyPhotoCrop(img)}}catch{}}
let cropDraft=null;
async function handleProfilePhoto(file){if(!file)return;const url=URL.createObjectURL(file),img=new Image();try{img.src=url;await img.decode();cropDraft={img,url,pet:state.activePetId,key:photoKey(),x:0.5,y:0.5,zoom:1};document.getElementById('cropZoom').value=1;document.getElementById('photoCropDialog').showModal();drawCrop()}catch{URL.revokeObjectURL(url);toast('No s’ha pogut obrir la foto')}}
function drawCrop(){if(!cropDraft)return;const c=document.getElementById('cropCanvas'),ctx=c.getContext('2d'),d=cropDraft;const z=Math.max(c.width/d.img.naturalWidth,c.height/d.img.naturalHeight)*d.zoom,w=d.img.naturalWidth*z,h=d.img.naturalHeight*z;ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(d.img,-(w-c.width)*d.x,-(h-c.height)*d.y,w,h);document.getElementById('cropZoomOut').value=d.zoom.toFixed(2)+'×';document.getElementById('cropZoom').value=d.zoom;}

function renderGuidelineAttachmentEditor(){
  const el=document.getElementById('guidelineAttachmentEditor');const visible=guidelineAttachmentDraft.map((a,i)=>({...a,_i:i})).filter(a=>!a.deleted);
  el.innerHTML=visible.length?visible.map(a=>`<div class="attachment-edit-row"><div class="attachment-edit-preview" data-edit-preview="${a._i}">${icon(fileIcon(a.type))}</div><div class="attachment-edit-main"><strong>${esc(a.name)}</strong><input type="text" value="${esc(a.description||'')}" placeholder="Descripció, ex. crema per quan està infectat" data-attachment-desc="${a._i}" /></div><button type="button" class="attachment-remove" data-remove-attachment="${a._i}" aria-label="Eliminar adjunt">${icon('trash')}</button></div>`).join(''):`<div class="empty"><strong>Cap adjunt</strong>Afegeix fotos, PDFs o altres arxius. Cada adjunt pot tenir la seva descripció.</div>`;
  hydrateDraftPreviews();
}
async function hydrateDraftPreviews(){
  const nodes=[...document.querySelectorAll('[data-edit-preview]')];
  await Promise.all(nodes.map(async node=>{const a=guidelineAttachmentDraft[Number(node.dataset.editPreview)];if(!a||!a.type?.startsWith('image/'))return;let blob=a.file;if(!blob)blob=await getBlob(a.id);if(!blob)return;const url=URL.createObjectURL(blob);node.innerHTML=`<img src="${url}" alt="">`;setTimeout(()=>URL.revokeObjectURL(url),120000)}));
}
function addGuidelineFiles(files){[...files].forEach(file=>guidelineAttachmentDraft.push({id:uid('gfile'),name:file.name,type:file.type||'application/octet-stream',description:'',isNew:true,file,deleted:false}));renderGuidelineAttachmentEditor()}
async function saveGuidelineAttachments(){
  document.querySelectorAll('[data-attachment-desc]').forEach(inp=>{const a=guidelineAttachmentDraft[Number(inp.dataset.attachmentDesc)];if(a)a.description=inp.value.trim()});
  for(const a of guidelineAttachmentDraft){if(a.deleted&&!a.isNew)await deleteBlob(a.id);if(a.isNew&&!a.deleted&&a.file)await putBlob(a.id,a.file)}
  return guidelineAttachmentDraft.filter(a=>!a.deleted).map(({id,name,type,description})=>({id,name,type,description}));
}
async function openGuidelineFile(id){const blob=await getBlob(id);if(!blob)return;const url=URL.createObjectURL(blob);window.open(url,'_blank','noopener');setTimeout(()=>URL.revokeObjectURL(url),60000)}

function renderJournalAttachmentEditor(){
  const el=document.getElementById('journalAttachmentEditor');const visible=journalAttachmentDraft.map((a,i)=>({...a,_i:i})).filter(a=>!a.deleted);
  el.innerHTML=visible.length?visible.map(a=>`<div class="attachment-edit-row"><div class="attachment-edit-preview" data-journal-edit-preview="${a._i}">${icon(fileIcon(a.type))}</div><div class="attachment-edit-main"><strong>${esc(a.name)}</strong><input type="text" value="${esc(a.description||'')}" placeholder="Descripció, ex. aspecte de l'èczema el primer dia" data-journal-attachment-desc="${a._i}" /></div><button type="button" class="attachment-remove" data-remove-journal-attachment="${a._i}" aria-label="Eliminar adjunt">${icon('trash')}</button></div>`).join(''):`<div class="empty"><strong>Cap foto o arxiu</strong>Pots guardar fotos de la pell, evolució d'una ferida, receptes o qualsevol document relacionat.</div>`;
  hydrateJournalDraftPreviews();
}
async function hydrateJournalDraftPreviews(){
  const nodes=[...document.querySelectorAll('[data-journal-edit-preview]')];
  await Promise.all(nodes.map(async node=>{const a=journalAttachmentDraft[Number(node.dataset.journalEditPreview)];if(!a||!a.type?.startsWith('image/'))return;let blob=a.file;if(!blob)blob=await getBlob(a.id);if(!blob)return;const url=URL.createObjectURL(blob);node.innerHTML=`<img src="${url}" alt="">`;setTimeout(()=>URL.revokeObjectURL(url),120000)}));
}
function addJournalFiles(files){[...files].forEach(file=>journalAttachmentDraft.push({id:uid('jfile'),name:file.name,type:file.type||'application/octet-stream',description:'',isNew:true,file,deleted:false}));renderJournalAttachmentEditor()}
async function saveJournalAttachments(){
  document.querySelectorAll('[data-journal-attachment-desc]').forEach(inp=>{const a=journalAttachmentDraft[Number(inp.dataset.journalAttachmentDesc)];if(a)a.description=inp.value.trim()});
  for(const a of journalAttachmentDraft){if(a.deleted&&!a.isNew)await deleteBlob(a.id);if(a.isNew&&!a.deleted&&a.file)await putBlob(a.id,a.file)}
  return journalAttachmentDraft.filter(a=>!a.deleted).map(({id,name,type,description})=>({id,name,type,description}));
}
async function openJournalFile(id){const blob=await getBlob(id);if(!blob)return;const url=URL.createObjectURL(blob);window.open(url,'_blank','noopener');setTimeout(()=>URL.revokeObjectURL(url),60000)}

function queueDocuments(files){pendingFiles=[...files];pendingFileIndex=0;if(!pendingFiles.length)return;showNextDocDialog()}
function showNextDocDialog(){if(pendingFileIndex>=pendingFiles.length){pendingFiles=[];renderDocuments();renderHome();toast('Arxius pujats');return}const f=pendingFiles[pendingFileIndex];document.getElementById('pendingDocName').textContent=f.name;document.getElementById('docCategoryForm').reset();document.getElementById('docCategoryDialog').showModal()}
async function savePendingDocument(category,note){const file=pendingFiles[pendingFileIndex];const id=uid('doc');await putBlob(id,file);state.documents.push({id,name:file.name,type:file.type||'application/octet-stream',size:file.size,category,note,createdAt:new Date().toISOString()});saveState();pendingFileIndex++;document.getElementById('docCategoryDialog').close();showNextDocDialog()}
async function openDocument(id){const blob=await getBlob(id);if(!blob)return;const url=URL.createObjectURL(blob);window.open(url,'_blank','noopener');setTimeout(()=>URL.revokeObjectURL(url),60000)}
async function deleteDocument(id){if(!confirm('Vols eliminar aquest arxiu?'))return;await deleteBlob(id);state.documents=state.documents.filter(x=>x.id!==id);saveState();renderDocuments();renderHome();toast('Arxiu eliminat')}


function notificationConfig(){return (window.BLAT_CONFIG)||{notificationFunctionUrl:'',supabaseAnonKey:''}}
function backendConfigured(){return !!notificationConfig().notificationFunctionUrl}
function notificationSettingsFromForm(){
  const f=document.getElementById('notificationForm');
  if(!f)return state.notifications;
  return {
    emailEnabled:f.elements.emailEnabled.checked,
    email:(f.elements.email.value||'').trim(),
    ntfyEnabled:f.elements.ntfyEnabled.checked,
    ntfyServer:(f.elements.ntfyServer.value||'https://ntfy.sh').trim().replace(/\/$/,''),
    ntfyTopic:(f.elements.ntfyTopic.value||'').trim()
  };
}
function renderNotifications(){
  const f=document.getElementById('notificationForm');if(!f)return;
  const n=state.notifications||seed.notifications;
  f.elements.emailEnabled.checked=!!n.emailEnabled;
  f.elements.email.value=n.email||'';
  f.elements.ntfyEnabled.checked=!!n.ntfyEnabled;
  f.elements.ntfyServer.value=n.ntfyServer||'https://ntfy.sh';
  f.elements.ntfyTopic.value=n.ntfyTopic||'';
  const status=document.getElementById('notificationBackendStatus');
  if(status){
    status.className='backend-status '+(backendConfigured()?'connected':'pending');
    status.innerHTML=backendConfigured()?`${icon('check',14)} Backend connectat${n.lastSync?` · ${new Intl.DateTimeFormat(({ca:'ca-ES',es:'es-ES',en:'en-GB'})[state.language]||'ca-ES',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(n.lastSync))}`:''}`:`${icon('info',14)} Falta connectar Supabase per als avisos automàtics`;
  }
  const upcoming=[...state.tracking,...weightSchedule(snapshotPet(),1)].filter(x=>x.nextDate&&x.nextDate>=todayISO()).sort((a,b)=>a.nextDate.localeCompare(b.nextDate)).slice(0,6);
  const el=document.getElementById('notificationUpcoming');
  el.innerHTML=upcoming.length?upcoming.map(item=>`<div class="notification-reminder tone-${careTone(item)}"><span class="notification-reminder-icon">${icon(careIcon(item))}</span><span><strong>${esc(item.name||'Seguiment')}</strong><small>${esc(tr(item.format||item.category||'Altres'))} · ${dueText(item.nextDate)}</small></span><span class="notification-channels">${n.emailEnabled?`<i title="Email">${icon('mail',14)}</i>`:''}${n.ntfyEnabled?`<i title="ntfy">${icon('smartphone',14)}</i>`:''}</span></div>`).join(''):`<div class="empty"><strong>Cap avís programat</strong>Quan afegeixis dates a Seguiment, apareixeran aquí.</div>`;
}
async function backendRequest(payload){
  const cfg=notificationConfig();if(!cfg.notificationFunctionUrl)throw new Error('Backend no configurat');
  const headers={'Content-Type':'application/json'};
  if(cfg.supabaseAnonKey){headers.apikey=cfg.supabaseAnonKey;headers.Authorization=`Bearer ${cfg.supabaseAnonKey}`}
  const res=await fetch(cfg.notificationFunctionUrl,{method:'POST',headers,body:JSON.stringify(payload)});
  let data={};try{data=await res.json()}catch{}
  if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
  return data;
}
async function syncNotificationBackend({silent=false}={}){
  if(cloudConfigured()&&!cloudReady)return false;
  if(!backendConfigured()){if(!silent)toast('Configura Supabase a config.js per activar avisos automàtics');renderNotifications();return false}
  try{
    if(cloudConfigured()){clearTimeout(cloudSaveTimer);if(!await saveStateCloud())return false;}
    await backendRequest({action:'sync',deviceId:state.deviceId,settings:state.notifications,tracking:pets().flatMap(p=>[...p.tracking,...weightSchedule(p,24)].map(({id,name,category,format,subtype,nextDate,notifyBefore,notifySameDay})=>({id,name:`${p.profile.name||'Mascota'} · ${name||'Seguiment'}`,category,format,subtype,nextDate,notifyBefore,notifySameDay})))});
    state.notifications.lastSync=new Date().toISOString();state.notifications.weightScheduleMonth=todayISO().slice(0,7);saveState();renderNotifications();if(!silent)toast('Avisos sincronitzats');return true;
  }catch(err){console.error(err);toast(`No s'ha pogut sincronitzar els avisos: ${err.message}`);renderNotifications();return false}
}
async function testNotificationChannel(channel){
  const current=notificationSettingsFromForm();state.notifications={...state.notifications,...current};saveState();renderNotifications();
  if(channel==='ntfy'&&!backendConfigured()){
    if(!current.ntfyTopic){toast('Escriu primer el topic de ntfy');return}
    try{
      const res=await fetch(current.ntfyServer||'https://ntfy.sh',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:current.ntfyTopic,title:'Pet care · prova',message:'Les notificacions ntfy funcionen correctament 🐾',priority:3,tags:['dog','white_check_mark']})});
      if(!res.ok)throw new Error(`Error ${res.status}`);toast('Notificació ntfy enviada');
    }catch(err){console.error(err);toast(`No s'ha pogut enviar ntfy: ${err.message}`)}
    return;
  }
  if(!backendConfigured()){toast('L’email necessita el backend Supabase + Resend');return}
  try{await backendRequest({action:'test',channel,deviceId:state.deviceId,settings:current});toast(channel==='email'?'Email de prova enviat':'Notificació ntfy enviada')}catch(err){console.error(err);toast(`Error de prova: ${err.message}`)}
}

async function checkNotifications(){if(cloudConfigured()&&!cloudReady)return;if(!('Notification'in window)||Notification.permission!=='granted')return;const today=todayISO();for(const p of pets())for(const item of [...p.tracking,...weightSchedule(p,1)]){if(!item.nextDate)continue;const diff=daysBetween(today,item.nextDate);const should=(item.notifySameDay&&diff===0)||(Number(item.notifyBefore)===diff);const key=`${item.id}-${today}-${diff}`;if(should&&!state.notified[key]){try{new Notification(p.profile.name||'Pet care',{body:diff===0?`${item.name||'Seguiment'} toca avui`:`${item.name||'Seguiment'} toca d’aquí ${diff} dies`,icon:'icons/icon-192.png'});state.notified[key]=true;saveState()}catch{}}}}
function requestNotifications(){if('Notification'in window&&Notification.permission==='default')Notification.requestPermission().then(()=>checkNotifications())}
function toast(msg){msg=tr(msg);const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(window.__toast);window.__toast=setTimeout(()=>el.classList.remove('show'),2200)}

// UI events
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-export-backup]'))return exportBackup();
  if(e.target.closest('[data-reload-cloud]'))return location.reload();
  const af=e.target.closest('[data-alert-filter]');if(af){alertPetFilter=af.dataset.alertFilter;renderAlerts();translateUI();return}
  if(e.target.closest('[data-open-alerts]')){renderAlerts();translateUI();document.getElementById('alertsDialog').showModal();return}
  if(e.target.closest('[data-alert-settings]')){document.getElementById('alertsDialog').close();navigate('notificacions');return}
  const alertItem=e.target.closest('[data-alert-item]');if(alertItem){document.getElementById('alertsDialog').close();switchPet(alertItem.dataset.alertPet);if(alertItem.dataset.alertItem.startsWith('weight-reminder-')){navigate('pes');return openWeight()}navigate('seguiment');return openTracking(state.tracking.find(x=>x.id===alertItem.dataset.alertItem))}
  const alertDone=e.target.closest('[data-alert-done]');if(alertDone){const id=alertDone.dataset.alertDone;switchPet(alertDone.dataset.alertOwner);if(id.startsWith('weight-reminder-')){document.getElementById('alertsDialog').close();navigate('pes');return openWeight()}markDone(id);return}

  const del=e.target.closest('[data-delete-pet]');if(del)return removePet(del.dataset.deletePet);if(e.target.closest('[data-delete-current-pet]'))return removePet(state.activePetId);
  const pet=e.target.closest('[data-pet]');if(pet){switchPet(pet.dataset.pet);return}
  const petEdit=e.target.closest('[data-pet-edit]');if(petEdit){switchPet(petEdit.dataset.petEdit);navigate('perfil');return}
  if(e.target.closest('[data-add-pet]')){document.getElementById('petForm').reset();document.getElementById('petDialog').showModal();return}
  const lang=e.target.closest('[data-lang]');if(lang){state.language=lang.dataset.lang;saveState();renderAll();navigate(currentScreen);return}
  const go=e.target.closest('[data-go]');if(go){navigate(go.dataset.go);return}
  const nav=e.target.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return}
  const q=e.target.closest('[data-quick]');if(q){if(q.dataset.quick==='tracking')openTracking();if(q.dataset.quick==='note')openJournal();return}
  if(e.target.closest('[data-action="add-tracking"]'))return openTracking();
  if(e.target.closest('[data-action="add-guideline"]'))return openGuideline();
  if(e.target.closest('[data-action="add-journal"]'))return openJournal();
  if(e.target.closest('[data-action="sync-notifications"]'))return syncNotificationBackend();
  if(e.target.closest('[data-action="test-email"]'))return testNotificationChannel('email');
  if(e.target.closest('[data-action="test-ntfy"]'))return testNotificationChannel('ntfy');
  const et=e.target.closest('[data-edit-tracking]');if(et)return openTracking(state.tracking.find(x=>x.id===et.dataset.editTracking));
  const vg=e.target.closest('[data-view-guideline]');if(vg)return openGuidelineView(state.guidelines.find(x=>x.id===vg.dataset.viewGuideline));
  const eg=e.target.closest('[data-edit-guideline]');if(eg){document.getElementById('guidelineViewDialog')?.close();return openGuideline(state.guidelines.find(x=>x.id===eg.dataset.editGuideline))}
  const ej=e.target.closest('[data-edit-journal]');if(ej)return openJournal(state.journal.find(x=>x.id===ej.dataset.editJournal));
  const done=e.target.closest('[data-done-tracking]');if(done)return markDone(done.dataset.doneTracking);
  const tf=e.target.closest('[data-track-filter]');if(tf){trackingFilter=tf.dataset.trackFilter;renderTracking();return}
  const df=e.target.closest('[data-doc-filter]');if(df){documentFilter=df.dataset.docFilter;renderDocuments();return}
  const openDoc=e.target.closest('[data-open-doc]');if(openDoc)return openDocument(openDoc.dataset.openDoc);
  const delDoc=e.target.closest('[data-delete-doc]');if(delDoc)return deleteDocument(delDoc.dataset.deleteDoc);
  const openGF=e.target.closest('[data-open-guideline-file]');if(openGF)return openGuidelineFile(openGF.dataset.openGuidelineFile);
  const openJF=e.target.closest('[data-open-journal-file]');if(openJF)return openJournalFile(openJF.dataset.openJournalFile);
  const remove=e.target.closest('[data-remove-attachment]');if(remove){guidelineAttachmentDraft[Number(remove.dataset.removeAttachment)].deleted=true;renderGuidelineAttachmentEditor();return}
  const removeJ=e.target.closest('[data-remove-journal-attachment]');if(removeJ){journalAttachmentDraft[Number(removeJ.dataset.removeJournalAttachment)].deleted=true;renderJournalAttachmentEditor();return}
  const close=e.target.closest('[data-close]');if(close)return close.closest('dialog').close();
  if(e.target.closest('[data-action="delete-tracking"]')){const id=document.getElementById('trackingForm').elements.id.value;if(id&&confirm('Vols eliminar aquest seguiment?')){state.tracking=state.tracking.filter(x=>x.id!==id);saveState();syncNotificationBackend({silent:true});document.getElementById('trackingDialog').close();renderAll()}return}
  if(e.target.closest('[data-action="delete-guideline"]')){const id=document.getElementById('guidelineForm').elements.id.value;if(id&&confirm('Vols eliminar aquesta pauta i els seus adjunts?')){const g=state.guidelines.find(x=>x.id===id);for(const a of(g?.attachments||[]))await deleteBlob(a.id);state.guidelines=state.guidelines.filter(x=>x.id!==id);saveState();document.getElementById('guidelineDialog').close();renderAll()}return}
  if(e.target.closest('[data-action="delete-journal"]')){const id=document.getElementById('journalForm').elements.id.value;if(id&&confirm('Vols eliminar aquesta anotació?')){const j=state.journal.find(x=>x.id===id);for(const a of(j?.attachments||[]))await deleteBlob(a.id);state.journal=state.journal.filter(x=>x.id!==id);saveState();document.getElementById('journalDialog').close();renderAll()}return}
});

const trackingForm=document.getElementById('trackingForm');
function updateCarePreview(){const item={category:trackingForm.elements.category.value};const el=document.getElementById('careCategoryIcon');el.innerHTML=icon(careIcon(item),22);el.style.background=`var(--tone-${careTone(item)}-soft,#eee)`;el.style.color=`var(--tone-${careTone(item)}-ink,#333)`}
const CARE_FIELDS={"Desparasitació interna": {"example": "Ex. Milbemax", "label": "Presentació (opcional)", "options": ["Pastilla", "Pasta oral", "Líquid oral", "Pipeta", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": "Ex. Cucs intestinals"}, "Desparasitació externa": {"example": "Ex. Bravecto", "label": "Presentació (opcional)", "options": ["Pastilla", "Pipeta", "Collar", "Esprai", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": "Ex. Puces i paparres"}, "Vacuna": {"example": "Ex. Vacuna de la ràbia", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": "Ex. Recordatori anual"}, "Revisió": {"example": "Ex. Revisió anual", "label": "Tipus (opcional)", "options": ["Revisió rutinària", "Consulta específica", "Control postoperatori", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Medicació": {"example": "Ex. Nom del medicament", "label": "Presentació (opcional)", "options": ["Pastilla", "Càpsula", "Líquid oral", "Gotes", "Pipeta", "Crema", "Injecció", "Pols", "Esprai", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": "Ex. Indicació veterinària"}, "Analítiques": {"example": "Ex. Analítica anual", "label": "Tipus (opcional)", "options": ["Sang", "Orina", "Femta", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Raspallat": {"example": "Ex. Raspallat setmanal", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Bany": {"example": "Ex. Bany mensual", "label": "On? (opcional)", "options": ["A casa", "Perruqueria", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Desllanat i perruqueria": {"example": "Ex. Desllanat", "label": "On? (opcional)", "options": ["A casa", "Perruqueria", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Tall d'ungles": {"example": "Ex. Tall d’ungles", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Neteja d'orelles": {"example": "Ex. Neteja d’orelles", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Higiene dental": {"example": "Ex. Raspallat dental", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Neteja d'ulls": {"example": "Ex. Neteja d’ulls", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Higiene": {"example": "Ex. Neteja de potes", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Control de pes": {"example": "Ex. Pes mensual", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Alimentació": {"example": "Ex. Canvi de pinso", "label": "Tipus (opcional)", "options": ["Pinso", "Menjar humit", "Dieta casolana", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Suplements": {"example": "Ex. Omega 3", "label": "Presentació (opcional)", "options": ["Pastilla", "Càpsula", "Líquid oral", "Pols", "Pasta oral", "Altres"], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}, "Activitat física": {"example": "Ex. Passeig llarg", "label": "Tipus (opcional)", "options": ["Passeig", "Joc", "Esport", "Altres"], "detailLabel": "Objectiu (opcional)", "detailPlaceholder": "Ex. 30 minuts"}, "Educació i entrenament": {"example": "Ex. Practicar la crida", "label": "Tipus de sessió (opcional)", "options": ["Sessió a casa", "Classe amb educador", "Classe grupal", "Socialització", "Altres"], "detailLabel": "Objectiu (opcional)", "detailPlaceholder": "Ex. Millorar la crida"}, "Altres": {"example": "Ex. Nom del seguiment", "label": null, "options": [], "detailLabel": "Detalls (opcional)", "detailPlaceholder": ""}};
function updateCareFields(previous=''){
 const f=trackingForm, r=CARE_FIELDS[f.elements.category.value]||CARE_FIELDS.Altres;
 const values=[...r.options]; if(previous&&!values.includes(previous))values.push(previous);
 const field=document.getElementById('careFormatField'), select=f.elements.format;
 field.classList.toggle('hidden',!values.length);
 document.getElementById('careFormatLabel').textContent=r.label||'Format anterior (opcional)';
 select.replaceChildren(new Option('—',''),...values.map(v=>new Option(v,v)));
 select.value=previous||'';
 f.elements.name.placeholder=r.example;
 document.getElementById('careDetailLabel').textContent=r.detailLabel;
 f.elements.subtype.placeholder=r.detailPlaceholder;
 translateUI();
}
trackingForm.elements.category.addEventListener('change',()=>{updateCareFields();updateCarePreview()});
['lastDate','intervalValue','intervalUnit'].forEach(name=>trackingForm.elements[name].addEventListener('input',()=>refreshTrackingNextDate({force:true})));
trackingForm.elements.intervalUnit.addEventListener('change',()=>refreshTrackingNextDate({force:true}));
trackingForm.elements.nextDate.addEventListener('input',()=>{
  const calculated=calculatedTrackingNextDate();
  trackingNextDateManual=!!trackingForm.elements.nextDate.value&&trackingForm.elements.nextDate.value!==calculated;
});

document.getElementById('trackingForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;const obj=Object.fromEntries(new FormData(f));obj.notifySameDay=f.elements.notifySameDay.checked;obj.notifyBefore=Number(obj.notifyBefore||0);obj.intervalValue=obj.intervalValue?Number(obj.intervalValue):'';if(!obj.nextDate&&obj.lastDate&&obj.intervalValue)obj.nextDate=addInterval(obj.lastDate,obj.intervalValue,obj.intervalUnit);if(obj.id){const i=state.tracking.findIndex(x=>x.id===obj.id);state.tracking[i]={...state.tracking[i],...obj}}else{obj.id=uid('t');state.tracking.push(obj)}saveState();syncNotificationBackend({silent:true});f.closest('dialog').close();renderAll();toast('Seguiment desat');requestNotifications()});

document.getElementById('guidelineForm').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget;const obj=Object.fromEntries(new FormData(f));obj.attachments=await saveGuidelineAttachments();if(obj.id){const i=state.guidelines.findIndex(x=>x.id===obj.id);state.guidelines[i]={...state.guidelines[i],...obj}}else{obj.id=uid('g');obj.tone=['peach','mint','lilac','sky','yellow','rose'][state.guidelines.length%6];state.guidelines.push(obj)}saveState();f.closest('dialog').close();renderAll();toast('Pauta desada')});

document.getElementById('journalType').addEventListener('change',updateJournalFields);
document.getElementById('journalFilters').addEventListener('click',e=>{const b=e.target.closest('[data-journal-filter]');if(!b)return;journalFilter=b.dataset.journalFilter;renderJournal()});
document.getElementById('journalSearch').addEventListener('input',e=>{journalQuery=e.target.value;renderJournal()});
document.getElementById('journalForm').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,obj=Object.fromEntries(new FormData(f));if(!obj.title.trim()&&!obj.notes.trim()&&!journalAttachmentDraft.some(a=>!a.deleted)){toast(tr('Afegeix una descripció o un arxiu.'));return}obj.attachments=await saveJournalAttachments();if(obj.id){const i=state.journal.findIndex(x=>x.id===obj.id);state.journal[i]={...state.journal[i],...obj}}else{obj.id=uid('j');state.journal.push(obj)}saveState();f.closest('dialog').close();renderAll();toast('Anotació desada')});
document.getElementById('profileForm').addEventListener('submit',e=>{e.preventDefault();state.profile={...state.profile,...Object.fromEntries(new FormData(e.currentTarget))};saveState();renderAll();toast('Fitxa desada');syncNotificationBackend({silent:true})});
const cropZoomControl=document.getElementById('cropZoom'),cropViewport=document.getElementById('cropViewport'),cropPointers=new Map();
cropZoomControl.addEventListener('input',()=>{if(cropDraft){cropDraft.zoom=Number(cropZoomControl.value);drawCrop()}});
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
cropViewport.addEventListener('pointerdown',e=>{if(!cropDraft)return;cropViewport.setPointerCapture(e.pointerId);cropPointers.set(e.pointerId,{x:e.clientX,y:e.clientY})});
cropViewport.addEventListener('pointermove',e=>{if(!cropDraft||!cropPointers.has(e.pointerId))return;const old=cropPointers.get(e.pointerId),other=[...cropPointers].find(([id])=>id!==e.pointerId)?.[1],d=cropDraft;cropPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(other){const a=Math.hypot(old.x-other.x,old.y-other.y),b=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(a>0)d.zoom=clamp(d.zoom*b/a,1,3)}else{const size=cropViewport.clientWidth,z=Math.max(size/d.img.naturalWidth,size/d.img.naturalHeight)*d.zoom;d.x=clamp(d.x-(e.clientX-old.x)/Math.max(1,d.img.naturalWidth*z-size));d.y=clamp(d.y-(e.clientY-old.y)/Math.max(1,d.img.naturalHeight*z-size));}drawCrop()});
['pointerup','pointercancel','lostpointercapture'].forEach(t=>cropViewport.addEventListener(t,e=>cropPointers.delete(e.pointerId)));
cropViewport.addEventListener('wheel',e=>{if(cropDraft){e.preventDefault();cropDraft.zoom=clamp(cropDraft.zoom*Math.exp(-e.deltaY*.002),1,3);drawCrop()}},{passive:false});
document.getElementById('photoCropForm').addEventListener('submit',async e=>{e.preventDefault();if(!cropDraft)return;const d=cropDraft;const blob=await new Promise(r=>document.getElementById('cropCanvas').toBlob(r,'image/jpeg',.92));if(!blob||state.activePetId!==d.pet)return;await putBlob(d.key,blob);state.profile.photoX=50;state.profile.photoY=50;state.profile.photoZoom=1;saveState();document.getElementById('photoCropDialog').close();renderAll();toast('Foto actualitzada')});
document.getElementById('photoCropDialog').addEventListener('close',()=>{if(cropDraft)URL.revokeObjectURL(cropDraft.url);cropDraft=null;cropPointers.clear()});
document.getElementById('profilePhotoInput').addEventListener('change',e=>{const file=e.target.files[0];e.target.value='';handleProfilePhoto(file)});
document.getElementById('documentInput').addEventListener('change',e=>{queueDocuments(e.target.files);e.target.value=''});
document.getElementById('guidelineFiles').addEventListener('change',e=>{addGuidelineFiles(e.target.files);e.target.value=''});
document.getElementById('guidelineAttachmentEditor').addEventListener('input',e=>{const inp=e.target.closest('[data-attachment-desc]');if(!inp)return;const a=guidelineAttachmentDraft[Number(inp.dataset.attachmentDesc)];if(a)a.description=inp.value});
document.getElementById('journalFiles').addEventListener('change',e=>{addJournalFiles(e.target.files);e.target.value=''});
document.getElementById('journalAttachmentEditor').addEventListener('input',e=>{const inp=e.target.closest('[data-journal-attachment-desc]');if(!inp)return;const a=journalAttachmentDraft[Number(inp.dataset.journalAttachmentDesc)];if(a)a.description=inp.value});
document.getElementById('docCategoryForm').addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));savePendingDocument(d.category,d.note||'')});

document.getElementById('notificationForm').addEventListener('submit',async e=>{e.preventDefault();state.notifications={...state.notifications,...notificationSettingsFromForm()};saveState();renderNotifications();const synced=await syncNotificationBackend({silent:true});toast(synced?'Notificacions desades i sincronitzades':'Notificacions desades');});

document.getElementById('petForm').addEventListener('submit',e=>{e.preventDefault();const obj=Object.fromEntries(new FormData(e.currentTarget));if(!obj.name.trim())return;obj.name=obj.name.trim();e.currentTarget.closest('dialog').close();if(!state.profile.name&&!state.tracking.length&&!state.guidelines.length&&!state.journal.length&&!state.documents.length){state.profile={...blankProfile(),...obj};saveState();renderAll();navigate('inici');syncNotificationBackend({silent:true})}else addPet(obj)});
// Blami V34 · Weight tracking. Data is stored inside the existing per-pet profile.
async function refreshWeightReminders(){if(!backendConfigured()||(cloudConfigured()&&!cloudReady)||!pets().length||!(state.notifications.emailEnabled||state.notifications.ntfyEnabled))return;if(state.notifications.weightScheduleMonth===todayISO().slice(0,7))return;await syncNotificationBackend({silent:true});}
function weightHistory(p){return (Array.isArray(p?.weightHistory)?p.weightHistory:[]).filter(x=>x&&Number.isFinite(Number(x.kg))&&Number(x.kg)>0&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)).sort((a,b)=>a.date.localeCompare(b.date)||(a.createdAt||'').localeCompare(b.createdAt||''));}
function weightConfig(p){return {enabled:p?.weightReminder?.enabled!==false,day:Math.max(1,Math.min(28,Math.trunc(Number(p?.weightReminder?.day)||1))),start:p?.weightReminder?.start||''};}
function weightSchedule(p,limit=1){if(!p?.profile?.name)return [];const cfg=weightConfig(p.profile);if(!cfg.enabled)return [];const now=todayISO(),base=new Date(now+'T12:00:00'),history=weightHistory(p.profile),result=[];for(let i=0;i<limit+2&&result.length<limit;i++){const d=new Date(base.getFullYear(),base.getMonth()+i,cfg.day,12);const iso=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(cfg.day).padStart(2,'0')}`;if(cfg.start&&iso<cfg.start)continue;if(history.some(x=>x.date.slice(0,7)===iso.slice(0,7)))continue;result.push({id:`weight-reminder-${p.id}-${iso.slice(0,7)}`,name:tr('Toca pesar la mascota'),category:'Altres',format:'Altres',subtype:tr('Control del pes'),nextDate:iso,notifyBefore:0,notifySameDay:true,weightReminder:true});}return result;}
function weightNum(v){return new Intl.NumberFormat(({ca:'ca-ES',es:'es-ES',en:'en-GB'})[state.language]||'ca-ES',{maximumFractionDigits:2}).format(Number(v));}
function weightTarget(p){const a=Number(p?.weightTarget?.min),b=Number(p?.weightTarget?.max);return Number.isFinite(a)&&Number.isFinite(b)&&a>0&&b>a?{min:a,max:b}:null;}
function weightChart(items,target){
 if(!items.length)return `<div class="weight-empty">${esc(tr('Registra el primer pes quan vulguis.'))}</div>`;
 const W=Math.max(340,76+items.length*49),H=186,L=35,R=16,T=22,B=30,base=H-B,right=W-R,vs=items.map(x=>Number(x.kg)),all=target?[...vs,target.min,target.max]:vs,low=Math.min(...all),high=Math.max(...all),pad=Math.max((high-low)*.12,high*.025,.05),rawStep=(high-low+2*pad)/4,power=10**Math.floor(Math.log10(rawStep)),step=([1,2,2.5,5,10].find(v=>v*power>=rawStep)||10)*power,lo=Math.max(0,Math.floor((low-pad)/step)*step),hi=Math.ceil((high+pad)/step)*step,x=i=>items.length===1?(L+right)/2:L+20+(right-L-40)*i/(items.length-1),y=v=>T+(base-T)*(hi-v)/(hi-lo),pts=vs.map((v,i)=>[x(i),y(v)]),line=pts.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '),ticks=Array.from({length:Math.round((hi-lo)/step)+1},(_,i)=>hi-i*step),locale=({ca:'ca-ES',es:'es-ES',en:'en-GB'})[state.language]||'ca-ES';
 const label=d=>new Intl.DateTimeFormat(locale,{day:'numeric',month:'short'}).format(new Date(d+'T12:00:00'));
 const band=target?`<rect x="${L}" y="${y(target.max)}" width="${right-L}" height="${y(target.min)-y(target.max)}" rx="3" fill="#e0eee2"/><path d="M${L} ${y(target.min)}H${right} M${L} ${y(target.max)}H${right}" stroke="#a4c6a9" stroke-width=".8" stroke-dasharray="3 4"/>`:'';
 return `<div class="weight-chart-wrap"><div class="weight-chart-scroll" tabindex="0" aria-label="${esc(tr('Evolució del pes'))}"><svg class="weight-chart" style="min-width:${Math.max(0, W>340?W*.93:0)}px" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tr('Evolució del pes'))}"><defs><linearGradient id="weightArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d89d8a" stop-opacity=".16"/><stop offset="100%" stop-color="#d89d8a" stop-opacity="0"/></linearGradient></defs>${band}${ticks.map(v=>`<line x1="${L}" y1="${y(v)}" x2="${right}" y2="${y(v)}" stroke="#dedee1" stroke-dasharray="2 4"/><text x="${L-7}" y="${y(v)+3}" text-anchor="end" font-size="9" fill="#777">${esc(weightNum(v))}</text>`).join('')}<text x="${L-7}" y="10" text-anchor="end" font-size="9" fill="#777">kg</text>${items.length>1?`<path d="${line} L${pts.at(-1)[0]} ${base} L${pts[0][0]} ${base} Z" fill="url(#weightArea)"/><path d="${line}" fill="none" stroke="#a65f4b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`:''}${pts.map((p,i)=>`<g><circle cx="${p[0]}" cy="${p[1]}" r="${i===pts.length-1?3.9:3}" fill="${i===pts.length-1?'#a65f4b':'#fff'}" stroke="#a65f4b" stroke-width="1.3"/><text x="${p[0]}" y="${p[1]-8}" text-anchor="middle" font-size="10" font-weight="${i===pts.length-1?'700':'550'}" fill="#89503e" paint-order="stroke" stroke="white" stroke-width="2.5" stroke-linejoin="round">${esc(weightNum(vs[i]))}</text><title>${esc(formatDate(items[i].date))}: ${esc(weightNum(vs[i]))} kg</title></g>`).join('')}<line x1="${L}" x2="${right}" y1="${base}" y2="${base}" stroke="#dedee1"/>${items.map((item,i)=>`<text x="${pts[i][0]}" y="${H-12}" text-anchor="middle" font-size="9" fill="#777">${esc(label(item.date))}</text>`).join('')}</svg></div><div class="weight-chart-legend"><span><i></i>${esc(tr('Pes registrat'))}</span>${target?`<span><i class="goal"></i>${esc(tr('Rang objectiu'))} · ${esc(weightNum(target.min))}–${esc(weightNum(target.max))} kg</span>`:''}</div></div>`;
}
function weightGoalMarkup(target){return `<div class="weight-goal ${target?'':'unset'}"><div><small>${esc(tr('Rang de pes objectiu'))}</small><strong>${target?esc(weightNum(target.min))+'–'+esc(weightNum(target.max))+' kg':esc(tr('Sense objectiu definit'))}</strong></div><button type="button" data-weight-target>${icon(target?'edit':'plus',14)} ${esc(tr(target?'Editar objectiu':'Definir objectiu'))}</button></div><p class="weight-vet">${icon('info',15)}<span>${esc(tr('Consulta amb el teu veterinari quin és el rang de pes adequat per a la teva mascota.'))}</span></p>`;}
function renderWeight(){const host=document.getElementById('weightPanel'),home=document.getElementById('weightHome'),p=state.profile,items=weightHistory(p),last=items.at(-1),prev=items.at(-2),legacy=Number(String(p.weight||'').replace(',','.')),current=last?.kg??(legacy>0?legacy:null),cfg=weightConfig(p),next=weightSchedule(snapshotPet(),1)[0],delta=last&&prev?Number(last.kg)-Number(prev.kg):null;const target=weightTarget(p);document.getElementById('weightContext').innerHTML=p.name?`<strong>${esc(tr('Mascota activa'))}: ${esc(p.name)}</strong>`:'';home.hidden=!p.name;home.innerHTML=`<span class="weight-icon">${icon('scaleWeight')}</span><span><strong>${esc(tr('Control del pes'))}${current!==null?' · '+esc(weightNum(current))+' kg':''}</strong><small>${next?esc(tr(next.nextDate<=todayISO()?'Avís pendent':'Pròxim avís'))+' · '+esc(formatDate(next.nextDate)):esc(tr('Recordatori desactivat'))}</small></span>${icon('chevron-right',17)}`;if(!p.name){host.innerHTML=`<div class="weight-card weight-empty">${esc(tr('Afegeix una mascota abans de registrar el pes.'))}</div>`;return}host.innerHTML=`<div class="weight-stats"><div class="weight-stat"><small>${esc(tr('Pes actual'))}</small><div class="weight-value">${current===null?'—':esc(weightNum(current))} <em>kg</em></div><p>${last?esc(formatDate(last.date)):esc(tr(current===null?'Sense registre':'Pes de la fitxa (sense data)'))}</p></div><div class="weight-stat"><small>${esc(tr('Última variació'))}</small><div class="weight-value">${delta===null?'—':(delta>0?'+':'')+esc(weightNum(delta))} <em>kg</em></div><p>${esc(tr('Respecte a l’anterior registre'))}</p></div></div><div class="weight-card weight-evolution"><div class="weight-card-head"><h3>${esc(tr('Evolució del pes'))}</h3><span class="weight-icon">${icon('scaleWeight')}</span></div>${weightChart(items,target)}${weightGoalMarkup(target)}</div><div class="weight-card weight-reminder"><label class="weight-setting"><span class="weight-icon">${icon('bell')}</span><span><strong>${esc(tr('Recordatori mensual'))}</strong><p>${esc(tr('Rep un avís per pesar la mascota cada mes.'))}</p></span><input id="weightEnabled" type="checkbox" ${cfg.enabled?'checked':''} aria-label="${esc(tr('Recordatori mensual'))}"/></label>${cfg.enabled?`<label class="weight-day">${esc(tr('Dia del mes'))}<select id="weightDay">${Array.from({length:28},(_,i)=>`<option value="${i+1}" ${cfg.day===i+1?'selected':''}>${i+1}</option>`).join('')}</select></label><div class="weight-next">${next?esc(tr(next.nextDate<=todayISO()?'Avís pendent':'Pròxim avís'))+' · '+esc(formatDate(next.nextDate)):''}</div>`:''}</div><div class="weight-card weight-history"><div class="weight-card-head"><h3>${esc(tr('Registres de pes'))}</h3><span class="muted">${items.length}</span></div>${items.length?[...items].reverse().map(v=>`<div class="weight-entry"><span class="weight-icon">${icon('scaleWeight',18)}</span><div class="weight-entry-main"><strong>${esc(weightNum(v.kg))} kg</strong><small>${esc(formatDate(v.date))}</small>${v.note?`<p class="weight-history-note">${esc(v.note)}</p>`:''}</div><button type="button" data-weight-edit="${esc(v.id)}" aria-label="${esc(tr('Editar registre'))}">${icon('edit')}</button><button type="button" data-weight-delete="${esc(v.id)}" aria-label="${esc(tr('Eliminar'))}">${icon('trash')}</button></div>`).join(''):`<div class="weight-empty">${esc(tr('Encara no hi ha pesades'))}</div>`}</div>`;}
function openWeight(item=null){if(!state.profile.name){toast(tr('Afegeix una mascota abans de registrar el pes.'));return}const f=document.getElementById('weightForm');f.reset();f.dataset.pet=state.activePetId;f.elements.id.value=item?.id||'';f.elements.date.max=todayISO();f.elements.date.value=item?.date||todayISO();f.elements.kg.value=item?weightNum(item.kg):'';f.elements.note.value=item?.note||'';document.getElementById('weightDialogTitle').textContent=tr(item?'Editar registre':'Registrar pes');document.getElementById('weightDialogPet').textContent=state.profile.name;document.getElementById('weightDialog').showModal();translateUI();}
function updateWeightHistory(items){state.profile.weightHistory=items;const last=weightHistory(state.profile).at(-1);if(last)state.profile.weight=String(last.kg);else if(state.profile.weightHistoryManaged)state.profile.weight=state.profile.weightBeforeHistory||'';saveState();renderAll();syncNotificationBackend({silent:true});}
document.getElementById('weightForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget,kg=Number(f.elements.kg.value.trim().replace(',','.')),date=f.elements.date.value;if(!Number.isFinite(kg)||kg<=0||kg>10000){toast(tr('Introdueix un pes vàlid superior a zero.'));return}if(!date||date>todayISO()||f.dataset.pet!==state.activePetId)return;const items=weightHistory(state.profile),id=f.elements.id.value,existing=items.find(v=>v.id===id);if(!state.profile.weightHistoryManaged){state.profile.weightBeforeHistory=state.profile.weight||'';state.profile.weightHistoryManaged=true;}const entry={id:id||uid('weight'),date,kg:Math.round(kg*100)/100,note:f.elements.note.value.trim(),createdAt:existing?.createdAt||new Date().toISOString()};if(entry.kg<=0){toast(tr('Introdueix un pes vàlid superior a zero.'));return}f.closest('dialog').close();updateWeightHistory([...items.filter(v=>v.id!==id),entry]);toast(tr('Pes registrat'));});
document.addEventListener('click',e=>{if(e.target.closest('[data-weight-add]'))return openWeight();const edit=e.target.closest('[data-weight-edit]');if(edit)return openWeight(weightHistory(state.profile).find(v=>v.id===edit.dataset.weightEdit));const del=e.target.closest('[data-weight-delete]');if(del&&confirm(tr('Vols eliminar aquest registre de pes?'))){updateWeightHistory(weightHistory(state.profile).filter(v=>v.id!==del.dataset.weightDelete));toast(tr('Pes eliminat'));}});
document.addEventListener('change',e=>{if(!['weightEnabled','weightDay'].includes(e.target.id))return;const cfg=weightConfig(state.profile);if(e.target.id==='weightEnabled')cfg.enabled=e.target.checked;else cfg.day=Number(e.target.value);cfg.start=todayISO();state.profile.weightReminder=cfg;saveState();renderAll();syncNotificationBackend({silent:true});});

function openWeightTarget(){if(!state.profile.name)return;const d=document.getElementById('weightTargetDialog'),f=document.getElementById('weightTargetForm'),target=weightTarget(state.profile);f.reset();f.dataset.pet=state.activePetId;f.elements.min.value=target?weightNum(target.min):'';f.elements.max.value=target?weightNum(target.max):'';document.getElementById('weightTargetPet').textContent=state.profile.name;document.getElementById('weightTargetError').hidden=true;document.getElementById('weightTargetRemove').hidden=!target;d.showModal();translateUI();}
document.addEventListener('click',e=>{if(e.target.closest('[data-weight-target]'))openWeightTarget();});
document.getElementById('weightTargetForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget,parse=v=>Math.round(Number(v.trim().replace(',','.'))*100)/100,min=parse(f.elements.min.value),max=parse(f.elements.max.value),err=document.getElementById('weightTargetError');if(!Number.isFinite(min)||!Number.isFinite(max)||min<=0||max<=min||max>10000){err.textContent=tr('Introdueix dos pesos vàlids. El mínim ha de ser inferior al màxim.');err.hidden=false;return;}if(f.dataset.pet!==state.activePetId)return;state.profile.weightTarget={min,max};saveState();f.closest('dialog').close();renderAll();toast(tr('Objectiu desat'));});
document.getElementById('weightTargetRemove').addEventListener('click',()=>{const f=document.getElementById('weightTargetForm');if(f.dataset.pet!==state.activePetId)return;delete state.profile.weightTarget;saveState();f.closest('dialog').close();renderAll();toast(tr('Objectiu eliminat'));});

const translationObserver=new MutationObserver(()=>{translationObserver.disconnect();translateUI();translationObserver.observe(document.body,{subtree:true,childList:true,characterData:true})});
translationObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
hydrateIcons();navigate('inici');
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
if(cloudConfigured()){bootstrapCloudState()}else{renderAll();checkNotifications();unlockCloud();refreshWeightReminders()}

let lastRenderedDay=todayISO(); setInterval(()=>{if(todayISO()!==lastRenderedDay){lastRenderedDay=todayISO();renderPets();renderHome();renderTracking();renderWeight();translateUI();checkNotifications();refreshWeightReminders()}},60000);


window.addEventListener("unhandledrejection",e=>{console.error(e.reason);toast("No s’ha pogut completar l’acció. Comprova la connexió i torna-ho a provar.")});
