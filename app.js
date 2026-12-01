/* Nexus — Organização · v2 (dez/2026) */
'use strict';
const CFG=window.NEXUS_CONFIG||{};

/* ============ CONFIG ============ */
const MEMBERS=[
  {id:'joao',name:'João',color:'#A78BFA',roles:['CEO','Cobrança','Parceiros','Fornecedores','Automação IA','Orquestra o acompanhamento']},
  {id:'paula',name:'Paula',color:'#F472B6',roles:['Financeiro','Sites']},
  {id:'bruno',name:'Bruno',color:'#22D3EE',roles:['Comercial','Prospecção','Vendas presenciais','Follow-up','Jurídico']},
  {id:'antonio',name:'Antonio',color:'#FBBF24',roles:['Marketing','Instagram']},
];
// quem já saiu: só para mostrar o nome em históricos antigos
const FORMER={enzo:{id:'enzo',name:'Enzo',color:'#4B4560'}};
const M=Object.fromEntries(MEMBERS.map(m=>[m.id,m]));
const who=id=>M[id]||FORMER[id];
const STAGES=[
  {id:'prospeccao',name:'Prospecção',owner:'bruno',task:c=>`Primeiro contato — ${c}`},
  {id:'venda',name:'Venda presencial',owner:'bruno',task:c=>`Venda presencial — ${c}`},
  {id:'followup',name:'Follow-up',owner:'bruno',task:c=>`Follow-up — ${c}`},
  {id:'fechado',name:'Fechado',owner:'joao',task:c=>`Organizar entrega — ${c}`},
  {id:'cobranca',name:'Cobrança',owner:'joao',task:c=>`Cobrar ${c}`},
  {id:'acompanhamento',name:'Acompanhamento',owner:'joao',task:null},
];
const ST=Object.fromEntries(STAGES.map((s,i)=>[s.id,{...s,i}]));
const ARCH={concluido:'Concluído',perdido:'Perdido'};
const WON=['fechado','cobranca','acompanhamento','concluido'];
const SERVICES={site:{name:'Site',owner:'paula'},instagram:{name:'Instagram',owner:'antonio',paused:true},ia:{name:'Automação IA',owner:'joao'}};
const PRODUCTS={nfc:'Cartão NFC',totem:'Totem/placa NFC',google:'Google Meu Negócio',diagnostico:'Diagnóstico Instagram IA',site:'Site / landing page',ia:'Automação IA',instagram:'Gestão Instagram',trafego:'Tráfego pago'};
const PAUSED=['instagram','trafego'];
const AREAS=['Comercial','Financeiro','Jurídico','Marketing','Cobrança','Parceiros','Fornecedores','Sites','Instagram','Automação IA'];
const MCATS={receita:['Cliente — avulso','Cliente — mensalidade','Outra receita'],despesa:['Material NFC','Ferramentas/assinaturas','Tráfego/anúncios','Transporte','Impostos','Outra despesa']};
const PRIOS={urgente:{name:'Urgente',c:'#F87171',r:0},alta:{name:'Alta',c:'#FBBF24',r:1},normal:{name:'Normal',c:'#A79BC4',r:2}};
const MONTHS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const WD=['dom','seg','ter','qua','qui','sex','sáb'];
const ICON={
  hoje:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  painel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  funil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z"/></svg>',
  equipe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.5c2.3 0 4 1.5 4.6 4"/></svg>',
  geral:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9.5h18M3 15h18M9 9.5V20"/></svg>',
  agenda:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  x:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};
let _lg=0;const LOGO=(s=34)=>{const u=++_lg;return`<svg width="${s}" height="${s}" viewBox="0 0 64 64"><defs><linearGradient id="lga${u}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#5B21B6"/><stop offset=".55" stop-color="#8B5CF6"/><stop offset="1" stop-color="#DDD6FE"/></linearGradient><linearGradient id="lgb${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C4B5FD"/><stop offset="1" stop-color="#6D28D9"/></linearGradient></defs><path d="M8 48 L20 20 Q23 13 29 18 L36 30" fill="none" stroke="url(#lga${u})" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 34 L35 46 Q41 51 44 44 L56 16" fill="none" stroke="url(#lgb${u})" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`};

/* ============ STATE & HELPERS ============ */
const S={me:null,view:'hoje',tasks:[],clients:[],geral:[],money:[],goals:[],pinSet:[],openGeral:null,imp:null,fresh:{},readOnly:false,cal:null,calSel:null,showArch:false,openClient:null,draft:null,stale:false,ptab:'geral',pym:null};
const $=s=>document.querySelector(s);
const app=$('#app'),mroot=$('#modal-root');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad2=n=>String(n).padStart(2,'0');
const ds=d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const TODAY=()=>ds(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return ds(d)};
const iso=()=>new Date().toISOString();
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function fmtDue(s){const t=TODAY();if(s===t)return'Hoje';if(s===addDays(t,1))return'Amanhã';if(s===addDays(t,-1))return'Ontem';const d=new Date(s+'T12:00:00');const base=`${WD[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0,3)}`;return s<t?`Atrasada · ${d.getDate()}/${d.getMonth()+1}`:base}
const daysSince=isoS=>isoS?Math.max(0,Math.floor((Date.now()-new Date(isoS).getTime())/864e5)):0;
const avatar=(id,cls='')=>{const m=who(id);if(!m)return'';return`<span class="av ${cls}" style="background:${m.color}" title="${esc(m.name)}">${esc(m.name[0])}</span>`};
let tt;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
const clientById=id=>S.clients.find(c=>c.id===id);
const isVisible=t=>t.general||t.owner===S.me||(t.shared||[]).includes(S.me)||(!t.owner&&t.createdBy===S.me);
const isMine=t=>t.owner===S.me||(t.shared||[]).includes(S.me);
const prioR=t=>(PRIOS[t.priority]||PRIOS.normal).r;
const byDue=(a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||prioR(a)-prioR(b)||(a.createdAt||'').localeCompare(b.createdAt||'');
const byPrio=(a,b)=>prioR(a)-prioR(b)||(a.due||'9999').localeCompare(b.due||'9999');
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const num=v=>{const n=parseFloat(String(v??'').replace(/\s|R\$/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return isNaN(n)?null:n};
const money=v=>num(v)||0;
const brl=(n,dec)=>{n=+n||0;return'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:dec===false?0:(Number.isInteger(n)?0:2),maximumFractionDigits:2})};
const ymNow=()=>TODAY().slice(0,7);
const ymLabel=ym=>{const[y,m]=ym.split('-').map(Number);return`${MONTHS[m-1]} ${y}`};
const ymAdd=(ym,n)=>{const[y,m]=ym.split('-').map(Number);const d=new Date(y,m-1+n,1);return`${d.getFullYear()}-${pad2(d.getMonth()+1)}`};
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);

/* ============ API (Apps Script) ============ */
async function call(fn,...args){
  if(!CFG.API_URL)throw new Error('API_URL vazio em config.js');
  const r=await fetch(CFG.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args,me:S.me,tok:lsGet('nexus_tok')})});
  const j=await r.json();
  if(!j.ok){if(j.error==='SESSAO'){sessionExpired();}throw new Error(j.error)}
  return j.data;
}
function sessionExpired(){if(!S.me)return;lsSet('nexus_tok',null);S.me=null;closeModal();toast('Entre de novo com seu PIN');loginShown=true;renderLogin()}
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
S.wseq=0;S.pending=0;
function handleErr(e){if(String(e&&e.message)==='SESSAO')return;toast('Não deu para salvar na planilha. Tente de novo.');console.warn(e);refresh()}
function split(path){const i=path.indexOf('/');return[path.slice(0,i),path.slice(i+1)]}
function localApply(col,id,data,mode){
  const arr=[...S[col]];const i=arr.findIndex(x=>x.id===id);
  if(mode==='del'){if(i>=0)arr.splice(i,1)}
  else if(mode==='upd'){if(i>=0)arr[i]={...arr[i],...data}}
  else{const doc={id,...data};if(i>=0)arr[i]=doc;else arr.push(doc)}
  S[col]=arr;
}
async function write(col,id,data,mode,fn,args){
  localApply(col,id,data,mode);S.wseq++;S.pending++;rerenderSoft();
  try{await call(fn,...args);return true}catch(e){handleErr(e);return false}finally{S.pending--}
}
function rerenderSoft(){if(S.me&&$('#view'))rerender()}
async function setDoc(path,data){const[c,id]=split(path);return write(c,id,data,'set','set',[c,id,data])}
async function updDoc(path,data){const[c,id]=split(path);return write(c,id,data,'upd','update',[c,id,data])}
async function delDoc(path){const[c,id]=split(path);return write(c,id,null,'del','delete',[c,id])}
async function setIfMissing(col,id,data){if(S[col].some(x=>x.id===id))return false;localApply(col,id,data,'set');S.wseq++;S.pending++;rerenderSoft();try{await call('setIfMissing',col,id,data);return true}catch(e){handleErr(e);return false}finally{S.pending--}}
function taskDefaults(){return{title:'',owner:S.me,shared:[],general:false,due:'',priority:'normal',clientId:'',stage:'',area:'',checklist:[],comments:[],done:false,completedAt:'',recurring:'',auto:false,createdBy:S.me,createdAt:iso()}}
async function newTask(p,id){id=id||newId();const ok=await setDoc('tasks/'+id,{...taskDefaults(),...p});return ok?id:null}

/* ============ INIT ============ */
function renderCenter(html){app.innerHTML=`<div class="center-msg">${html}</div>`}
let polling=false,loginShown=false;
async function refresh(){
  if(polling||!S.me)return;polling=true;const seq=S.wseq;
  try{const d=await call('getAll');
    if(seq===S.wseq&&S.pending===0){S.tasks=d.tasks;S.clients=d.clients;S.geral=d.geral||[];S.money=d.money||[];S.goals=d.goals||[];S.pinSet=d.members||[];S.fresh={tasks:true,clients:true};S.stale=false;onData()}
  }catch(e){console.warn(e);if(String(e.message)==='SESSAO')return;if(!S.loaded)renderCenter(`${LOGO(54)}<h2>Não consegui abrir a planilha</h2><p>Verifique a internet e tente de novo.</p><button class="btn pri" onclick="location.reload()">Tentar de novo</button>`);else{S.stale=true;rerenderSoft()}}
  finally{polling=false}
}
async function init(){
  renderCenter(`${LOGO(54)}<div class="spin"></div><p>Abrindo a Nexus…</p>`);
  const saved=lsGet('nexus_me');
  if(saved&&M[saved]&&lsGet('nexus_tok')){S.me=saved;await refresh();}
  if(!S.me||!S.loaded){
    S.me=null;
    try{const st=await call('status');S.pinSet=st.members||[]}catch(e){renderCenter(`${LOGO(54)}<h2>Sem conexão</h2><p>Verifique a internet e tente de novo.</p><button class="btn pri" onclick="location.reload()">Tentar de novo</button>`);return}
    loginShown=true;renderLogin();
  }
  setInterval(()=>{if(document.visibilityState==='visible')refresh()},20000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
}
function onData(){
  const first=!S.loaded;S.loaded=true;
  if(!S.me)return;
  if(!$('#view'))buildShell();
  rerender();
  if(first){routeHash();initPush()}
  maybeRecurring();
}

/* ============ LOGIN ============ */
let pinState=null;
function renderLogin(){
  pinState=null;
  app.innerHTML=`<div class="login">
    <div class="lg">${LOGO(52)}<b>nexus</b></div><div class="tag">MARKETING &amp; TECNOLOGIA</div>
    <h2>Quem está entrando?</h2>
    <div class="people">${MEMBERS.map(m=>`<button class="person" data-a="pick" data-id="${m.id}">${avatar(m.id,'lg')}${esc(m.name)}</button>`).join('')}</div>
  </div>`;
}
function renderPin(){
  const m=M[pinState.id];const creating=!S.pinSet.includes(m.id);
  const label=creating?(pinState.first?'Confirme seu PIN':'Crie seu PIN de 4 dígitos'):'Digite seu PIN';
  app.innerHTML=`<div class="login"><div class="pin">
    ${avatar(m.id,'lg')}<h2 style="margin:0;color:var(--tx);font-family:Sora">Oi, ${esc(m.name)}</h2>
    <div class="muted">${label}</div>
    <div class="pdots" id="pdots">${[0,1,2,3].map(i=>`<i class="${i<pinState.v.length?'f':''}"></i>`).join('')}</div>
    <div class="perr">${esc(pinState.err||'')}</div>
    <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-a="pk" data-id="${n}">${n}</button>`).join('')}<button data-a="pback" style="font-size:14px;color:var(--mu)">Voltar</button><button data-a="pk" data-id="0">0</button><button data-a="pdel" style="font-size:18px">⌫</button></div>
    ${creating?'<p class="note" style="max-width:280px">É só pra você ver as suas tarefas. Não use a senha do banco 😉</p>':''}
  </div></div>`;
}
async function pinKey(n){
  if(!pinState||pinState.busy)return;
  if(pinState.v.length>=4)return;
  pinState.v+=n;pinState.err='';renderPin();
  if(pinState.v.length<4)return;
  pinState.busy=true;
  const id=pinState.id,h=await sha('nexus:'+id+':'+pinState.v);
  const fail=msg=>{pinState={id,v:'',err:msg};renderPin();$('#pdots').classList.add('err')};
  if(S.pinSet.includes(id)){
    try{const ok=await call('login',id,h);if(ok)return login(id,h);fail('PIN incorreto')}catch(e){fail(e.message||'Sem conexão')}
    return;
  }
  if(!pinState.first){pinState={id,v:'',first:h};renderPin();return}
  if(pinState.first!==h)return fail('Os PINs não batem. Tente de novo.');
  try{const ok=await call('createPin',id,h);if(ok)return login(id,h);S.pinSet.push(id);fail('Já existe um PIN. Digite o seu.')}catch(e){fail(e.message||'Sem conexão')}
}
async function login(id,h){
  S.me=id;lsSet('nexus_me',id);lsSet('nexus_tok',h);pinState=null;
  renderCenter(`${LOGO(54)}<div class="spin"></div><p>Carregando…</p>`);
  S.loaded=false;await refresh();
  if(S.me)toast(`Bem-vindo, ${M[id].name}!`);
}
function logout(){try{window.OneSignal&&OneSignal.logout&&OneSignal.logout()}catch(e){}lsSet('nexus_me',null);lsSet('nexus_tok',null);S.me=null;closeModal();loginShown=true;renderLogin()}
document.addEventListener('keydown',e=>{
  if(pinState){if(/^\d$/.test(e.key))pinKey(e.key);else if(e.key==='Backspace'){pinState.v=pinState.v.slice(0,-1);renderPin()}else if(e.key==='Escape')renderLogin();return}
  if(e.key==='Escape'&&mroot.innerHTML)closeModal();
});

/* ============ SHELL ============ */
const VIEWS=[['hoje','Hoje'],['painel','Painel'],['funil','Funil'],['geral','Clientes Geral','Clientes'],['equipe','Equipe'],['agenda','Agenda']];
function buildShell(){
  const m=M[S.me];
  app.innerHTML=`<div class="shell">
   <aside class="side">
     <div class="brand">${LOGO(34)}<div><b>nexus</b><small>ORGANIZAÇÃO</small></div></div>
     ${VIEWS.map(([k,l])=>`<button class="nav" data-a="nav" data-id="${k}">${ICON[k]}${l}</button>`).join('')}
     <button class="nav" data-a="push" style="margin-top:10px">${ICON.bell}Notificações</button>
     <div class="me">${avatar(m.id)}<div><b>${esc(m.name)}</b><button data-a="logout">Trocar de pessoa</button></div></div>
   </aside>
   <div class="main">
     <div class="mtop">${LOGO(28)}<b>nexus</b><button class="iconbtn" data-a="push" title="Notificações">${ICON.bell}<span class="dot" id="pushdot" style="display:none"></span></button><button data-a="logout" title="Trocar de pessoa">${avatar(m.id)}</button></div>
     <div class="view" id="view"></div>
   </div>
  </div>
  <div class="qa"><form id="qa-form" autocomplete="off"><input id="qa" placeholder="Nova tarefa… (ex.: Ligar pro Gilberto amanhã @bruno !)" maxlength="200"><button class="btn pri" type="submit">${ICON.plus}<span>Criar</span></button></form>
  <div class="hint">Atalhos: <code>@nome</code> passa pra alguém · <code>hoje</code> / <code>amanhã</code> / <code>15/11</code> define prazo · <code>!</code> urgente · <code>#geral</code> aparece pra todos</div></div>
  <nav class="bnav">${VIEWS.map(([k,l,sh])=>`<button data-a="nav" data-id="${k}">${ICON[k]}${sh||l}</button>`).join('')}</nav>`;
}
function routeHash(){
  const h=(location.hash||'').slice(1);
  if(h.startsWith('t=')){const id=decodeURIComponent(h.slice(2));if(S.tasks.some(t=>t.id===id)){S.view='hoje';rerender();openTask(id)}return}
  if(VIEWS.some(v=>v[0]===h)&&h!==S.view){S.view=h;rerender()}
}
window.addEventListener('hashchange',()=>{if(S.me)routeHash()});
function rerender(){
  if(!S.me||!$('#view'))return;
  document.querySelectorAll('[data-a="nav"]').forEach(b=>b.classList.toggle('on',b.dataset.id===S.view));
  const v=$('#view');
  const banner=(S.stale?`<div class="banner">Os dados podem estar desatualizados. Tentando reconectar…</div>`:'');
  const fa=document.activeElement,fid=fa&&v.contains(fa)&&fa.id,fsel=fid&&fa.selectionStart;
  v.innerHTML=banner+({hoje:viewHoje,painel:viewPainel,funil:viewFunil,geral:viewGeral,equipe:viewEquipe,agenda:viewAgenda}[S.view])();
  if(fid){const n=document.getElementById(fid);if(n){n.focus();try{if(fsel!=null)n.setSelectionRange(fsel,fsel)}catch(e){}}}
  const ae=document.activeElement;if(S.openClient&&$('#cl-sheet')&&!(mroot.contains(ae)&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)))renderClient();
  const dot=$('#pushdot');if(dot)dot.style.display=pushState()==='on'?'none':'block';
}

/* ============ TASK ROW ============ */
function taskRow(t,o={}){
  const od=t.due&&t.due<TODAY()&&!t.done;const cl=t.clientId&&clientById(t.clientId);
  const ck=t.checklist||[],ckd=ck.filter(x=>x.done).length,pr=PRIOS[t.priority];
  return`<div class="task ${t.done?'done':''}" data-a="open" data-id="${esc(t.id)}">
    <button class="chk" data-a="toggle" data-id="${esc(t.id)}" aria-label="Concluir">${t.done?ICON.check:''}</button>
    <div class="tbody"><div class="ttitle">${pr&&t.priority!=='normal'?`<span class="pdot" style="background:${pr.c}" title="${pr.name}"></span>`:''}<span>${esc(t.title)}</span></div>
    <div class="tmeta">${t.due?`<span class="chip ${od?'red':''}">${fmtDue(t.due)}</span>`:''}${cl?`<span class="chip cl">${esc(cl.name)}</span>`:''}${t.general?'<span class="chip gen">Geral</span>':''}${t.area&&!o.noArea?`<span class="chip">${esc(t.area)}</span>`:''}${t.recurring?'<span class="chip">↻ mensal</span>':''}${ck.length?`<span class="chip">☑ ${ckd}/${ck.length}</span>`:''}${(t.comments||[]).length?`<span class="chip">💬 ${t.comments.length}</span>`:''}</div></div>
    ${o.owner!==false&&t.owner&&t.owner!==S.me?avatar(t.owner,'sm'):''}
  </div>`;
}
const list=(arr,o)=>arr.map(t=>taskRow(t,o)).join('');
function section(title,arr,o={}){if(!arr.length&&!o.empty)return'';return`<div class="sec"><div class="sech ${o.red?'red':''}">${title}<span class="n">${arr.length}</span></div>${arr.length?list(arr,o):`<div class="empty">${o.empty}</div>`}</div>`}

/* ============ VIEW: HOJE ============ */
function pushBanner(){
  const st=pushState();if(st==='on'||lsGet('nexus_pushhide')===TODAY())return'';
  if(st==='off')return'';
  const txt=st==='install'?'Coloque o app na tela do iPhone para receber notificações.':st==='denied'?'As notificações estão bloqueadas neste celular.':'Ative as notificações para saber na hora quando chegar tarefa pra você.';
  return`<div class="banner pu">${ICON.bell.replace('<svg','<svg width="22" height="22"')}<span>${txt}</span><button class="btn pri sm" data-a="push">${st==='install'?'Como fazer':'Ativar'}</button><button class="x" data-a="pushhide" title="Agora não">${ICON.x}</button></div>`;
}
function goalStrip(){
  const f=fin(ymNow()),g=goalOf(ymNow());if(!money(g.revenue))return'';
  const pct=Math.min(100,Math.round(f.received/money(g.revenue)*100));
  return`<div class="card sec" data-a="nav" data-id="painel" style="cursor:pointer"><div class="sech" style="margin-bottom:6px">Meta de ${MONTHS[+ymNow().slice(5)-1]}</div>
   <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap"><b style="font:800 24px Sora">${brl(f.received)}</b><span class="muted">de ${brl(money(g.revenue))} · ${pct}%</span></div>
   <div class="bar" style="height:10px;margin:10px 0 6px"><i class="sold" style="width:${Math.min(100,f.sold/money(g.revenue)*100)}%"></i><i class="paid" style="width:${pct}%"></i></div>
   <p class="note" style="margin:0">Vendido no mês: <b style="color:var(--tx)">${brl(f.sold)}</b> · toque para abrir o Painel</p></div>`;
}
function viewHoje(){
  const t=TODAY(),wk=addDays(t,7);const m=M[S.me];
  const open=S.tasks.filter(x=>!x.done&&isMine(x));
  const over=open.filter(x=>x.due&&x.due<t).sort(byDue),today=open.filter(x=>x.due===t).sort(byPrio),
        next=open.filter(x=>x.due>t&&x.due<=wk).sort(byDue),later=open.filter(x=>x.due>wk).sort(byDue),nodue=open.filter(x=>!x.due).sort(byPrio);
  const gen=S.tasks.filter(x=>x.general&&!x.done&&!isMine(x)).sort(byDue);
  const doneRecent=S.tasks.filter(x=>x.done&&isMine(x)&&x.completedAt&&daysSince(x.completedAt)<=3).sort((a,b)=>b.completedAt.localeCompare(a.completedAt));
  const h=new Date().getHours(),greet=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
  const d=new Date();
  const week=[...Array(7)].map((_,i)=>{const s=addDays(t,i),dd=new Date(s+'T12:00:00');const n=S.tasks.filter(x=>!x.done&&isVisible(x)&&x.due===s).length;return`<div class="day ${i===0?'today':''}" data-a="gocal" data-id="${s}"><small>${i===0?'hoje':WD[dd.getDay()]}</small><b>${dd.getDate()}</b><div class="dots">${'<i></i>'.repeat(Math.min(n,4))}</div></div>`}).join('');
  const total=over.length+today.length;
  const subtitle=total?`Você tem <b style="color:var(--tx)">${total}</b> ${total===1?'coisa':'coisas'} pra resolver hoje${over.length?`, ${over.length} atrasada${over.length>1?'s':''}`:''}.`:'Nada pendente pra hoje. 🎉';
  const active=S.clients.filter(c=>ST[c.stage]);
  const funnel=STAGES.map(s=>{const n=active.filter(c=>c.stage===s.id).length;return`<div class="frow ${s.owner===S.me?'mine':''}" data-a="nav" data-id="funil"><span>${s.name}</span>${avatar(s.owner,'sm')}<b>${n}</b></div>`}).join('');
  return`${pushBanner()}<div class="top"><div><h1>${greet}, ${esc(m.name)}</h1><p>${WD[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]} · ${subtitle}</p></div></div>
  <div class="week">${week}</div>
  <div class="grid2"><div>
    ${section('Atrasadas',over,{red:true})}
    ${section('Hoje',today,{empty:'Nada com prazo pra hoje.'})}
    ${section('Próximos 7 dias',next)}
    ${section('Sem prazo',nodue)}
    ${section('Mais pra frente',later)}
    ${doneRecent.length?`<details class="sec"><summary class="sech">Feitas recentemente <span class="n">${doneRecent.length}</span></summary>${list(doneRecent)}</details>`:''}
  </div><div>
    ${goalStrip()}
    <div class="card sec"><div class="sech" style="margin-bottom:12px">Funil agora</div><div class="fmini">${funnel}</div><p class="note">A barra roxa marca as etapas que são suas.</p></div>
    ${section('Gerais da equipe',gen,{empty:'Nenhuma tarefa geral aberta.'})}
  </div></div>`;
}

/* ============ NÚMEROS (metas e dinheiro) ============ */
const dealValue=c=>money(c.oneTime)+money(c.monthly);
function goalOf(ym){return S.goals.find(g=>g.id===ym)||{id:ym}}
function fin(ym,from,to){
  // from/to (aaaa-mm-dd) opcionais para recortes de semana
  const inR=d=>d&&(from?(d>=from&&d<=to):String(d).slice(0,7)===ym);
  const closed=S.clients.filter(c=>c.stage!=='perdido'&&inR(c.closedAt));
  const sold=closed.reduce((s,c)=>s+dealValue(c),0);
  const mv=S.money.filter(x=>inR(x.date));
  const received=mv.filter(x=>x.type==='receita').reduce((s,x)=>s+money(x.amount),0);
  const spent=mv.filter(x=>x.type==='despesa').reduce((s,x)=>s+money(x.amount),0);
  const active=S.clients.filter(c=>['fechado','cobranca','acompanhamento'].includes(c.stage)&&money(c.monthly));
  const mrr=active.reduce((s,c)=>s+money(c.monthly),0);
  let visits=0;S.geral.forEach(g=>{const vs=g.visits||[];if(vs.length)vs.forEach(v=>{if(inR(v.date))visits++});else if(inR(g.firstVisit))visits++});
  const nfc=closed.filter(c=>(c.products||[]).some(p=>p==='nfc'||p==='totem')).length;
  return{closed,sold,received,spent,profit:received-spent,mrr,active,visits,nfc,newClients:closed.length,moves:mv};
}
function receivables(){
  const ym=ymNow(),t=TODAY();
  const items=[];
  S.clients.filter(c=>c.stage==='cobranca').forEach(c=>items.push({c,v:dealValue(c),what:'Cobrança do fechamento',late:daysSince(c.stageSince)>7}));
  S.tasks.filter(x=>!x.done&&x.recurring&&/^Cobran/.test(x.title)&&x.clientId).forEach(x=>{const c=clientById(x.clientId);if(c)items.push({c,v:money(c.monthly),what:'Mensalidade',late:x.due<t,task:x})});
  return items;
}
function paidThisMonth(c){const ym=ymNow();return S.tasks.some(t=>t.id===`rec_${c.id}_cobranca_${ym.replace('-','')}`&&t.done)||S.money.some(x=>x.type==='receita'&&x.clientId===c.id&&x.category==='Cliente — mensalidade'&&String(x.date).slice(0,7)===ym)}

/* ============ VIEW: PAINEL (visão CEO) ============ */
function viewPainel(){
  const ym=S.pym||ymNow();
  const tabs=[['geral','Visão geral'],['semana','Resumo da semana'],['dinheiro','Lançamentos']];
  const body=S.ptab==='semana'?painelSemana():S.ptab==='dinheiro'?painelDinheiro(ym):painelGeral(ym);
  return`<div class="top"><div><h1>Painel da Nexus</h1><p>Metas, dinheiro, clientes de acompanhamento e a semana. Todo mundo vê.</p></div>
   ${S.ptab!=='semana'?`<div style="display:flex;gap:8px;align-items:center"><button class="btn gh sm" data-a="pym" data-id="-1">‹</button><b style="font-family:Sora;min-width:130px;text-align:center;text-transform:capitalize">${ymLabel(ym)}</b><button class="btn gh sm" data-a="pym" data-id="1">›</button></div>`:`<button class="btn gh sm noprint" onclick="window.print()">Imprimir</button>`}</div>
  <div class="tabs">${tabs.map(([k,l])=>`<button data-a="ptab" data-id="${k}" class="${S.ptab===k?'on':''}">${l}</button>`).join('')}</div>${body}`;
}
function kpiGoal(label,val,goal,fmt=x=>x,sub=''){
  const g=num(goal);const pct=g?Math.min(100,Math.round(val/g*100)):null;
  return`<div class="kpi"><small>${label}</small><b>${fmt(val)}</b><span>${g?`meta ${fmt(g)} · ${pct}%`:(sub||'sem meta')}</span>${g?`<div class="mini"><i style="width:${pct}%;background:${pct>=100?'var(--grn)':'var(--p2)'}"></i></div>`:''}</div>`;
}
function painelGeral(ym){
  const f=fin(ym),g=goalOf(ym),goal=money(g.revenue);
  const pct=goal?Math.round(f.received/goal*100):0;
  const [y,m]=ym.split('-').map(Number);const last=new Date(y,m,0).getDate();
  const daysLeft=ym===ymNow()?last-new Date().getDate()+1:0;
  const missing=Math.max(0,goal-f.received);
  const rec=receivables();const recTotal=rec.reduce((s,x)=>s+x.v,0);
  const acomp=S.clients.filter(c=>c.stage==='acompanhamento'||(['fechado','cobranca'].includes(c.stage)&&money(c.monthly))).sort((a,b)=>money(b.monthly)-money(a.monthly)||a.name.localeCompare(b.name));
  const active=S.clients.filter(c=>ST[c.stage]);
  const stalled=active.filter(c=>!['acompanhamento'].includes(c.stage)&&daysSince(c.stageSince||c.createdAt)>=7).sort((a,b)=>(a.stageSince||'').localeCompare(b.stageSince||''));
  const t=TODAY();
  const team=MEMBERS.map(mm=>{const op=S.tasks.filter(x=>!x.done&&x.owner===mm.id);return{m:mm,open:op.length,over:op.filter(x=>x.due&&x.due<t).length,done7:S.tasks.filter(x=>x.done&&x.owner===mm.id&&x.completedAt&&daysSince(x.completedAt)<7).length}});
  return`<div class="goal">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start"><div><small>Meta de faturamento · ${ymLabel(ym)}</small>
     <div class="big">${brl(f.received)} <span>${goal?`de ${brl(goal)}`:'recebidos'}</span></div></div>
     <button class="btn gh sm" data-a="goals">${goal?'Editar metas':'Definir metas'}</button></div>
    ${goal?`<div class="bar"><i class="sold" style="width:${Math.min(100,f.sold/goal*100)}%"></i><i class="paid" style="width:${Math.min(100,pct)}%"></i></div>`:''}
    <div class="legend"><span><i style="background:linear-gradient(90deg,#8B5CF6,#34D399)"></i>Recebido <b>${brl(f.received)}</b>${goal?` (${pct}%)`:''}</span><span><i style="background:rgba(167,139,250,.5)"></i>Vendido no mês <b>${brl(f.sold)}</b></span>
    ${goal&&daysLeft>0?`<span>${missing?`Faltam <b>${brl(missing)}</b> em ${daysLeft} dia${daysLeft>1?'s':''}`:'<b style="color:var(--grn)">Meta batida! 🏆</b>'}</span>`:''}</div>
  </div>
  <div class="kpis">
    ${kpiGoal('Recorrente ativo (mensal)',f.mrr,g.mrr,brl,`${f.active.length} cliente${f.active.length===1?'':'s'} pagando por mês`)}
    ${kpiGoal('Clientes novos fechados',f.newClients,g.newClients)}
    ${kpiGoal('Visitas feitas',f.visits,g.visits)}
    ${kpiGoal('Cartões/placas NFC vendidos',f.nfc,g.nfc)}
  </div>
  <div class="kpis">
    <div class="kpi g"><small>Recebido no mês</small><b>${brl(f.received)}</b><span>lançado pela Paula</span></div>
    <div class="kpi r"><small>Despesas do mês</small><b>${brl(f.spent)}</b><span>${f.moves.filter(x=>x.type==='despesa').length} lançamento(s)</span></div>
    <div class="kpi ${f.profit>=0?'g':'r'}"><small>Resultado (recebido − despesas)</small><b>${brl(f.profit)}</b><span>lucro do mês</span></div>
    <div class="kpi" data-a="ptab" data-id="dinheiro" style="cursor:pointer"><small>A receber agora</small><b>${brl(recTotal)}</b><span>${rec.filter(x=>x.late).length?`<b style="color:var(--red)">${rec.filter(x=>x.late).length} atrasada(s)</b>`:`${rec.length} cobrança(s) aberta(s)`}</span></div>
  </div>
  <div class="sec"><div class="sech">Clientes de acompanhamento <span class="n">${acomp.length}</span></div>
   ${acomp.length?`<div class="acgrid">${acomp.map(acCard).join('')}</div>`:'<div class="empty">Nenhum cliente em acompanhamento ainda.</div>'}
   <p class="note">Toque num cliente para escrever o resumo dele (o que está acontecendo, próximos passos, ideias).</p></div>
  <div class="grid2"><div>
   <div class="sec"><div class="sech">Funil agora</div><div class="card"><table class="tbl"><tr><th>Etapa</th><th>Clientes</th><th style="text-align:right">Valor</th></tr>
    ${STAGES.map(s=>{const cs=active.filter(c=>c.stage===s.id);return`<tr data-a="nav" data-id="funil" style="cursor:pointer"><td>${s.name}</td><td>${cs.length}</td><td class="n">${cs.some(c=>dealValue(c))?brl(cs.reduce((a,c)=>a+dealValue(c),0)):'—'}</td></tr>`}).join('')}</table></div></div>
   ${stalled.length?`<div class="sec"><div class="sech red">Parados há 7 dias ou mais <span class="n">${stalled.length}</span></div>${stalled.map(c=>`<div class="mrow" data-a="client" data-id="${esc(c.id)}" style="cursor:pointer"><span><b style="font-weight:600">${esc(c.name)}</b><small>${ST[c.stage].name} · ${esc(M[ST[c.stage].owner]?.name||'')}</small></span><b class="out">${daysSince(c.stageSince||c.createdAt)}d</b></div>`).join('')}</div>`:''}
  </div><div>
   <div class="sec"><div class="sech">Equipe (só números)</div><div class="card"><table class="tbl"><tr><th></th><th>Abertas</th><th>Atrasadas</th><th>Feitas 7d</th></tr>
    ${team.map(r=>`<tr><td style="display:flex;gap:8px;align-items:center">${avatar(r.m.id,'sm')}${esc(r.m.name)}</td><td>${r.open}</td><td style="color:${r.over?'var(--red)':'inherit'}">${r.over}</td><td>${r.done7}</td></tr>`).join('')}</table></div></div>
  </div></div>`;
}
function acCard(c){
  const svcs=(c.services||[]).filter(s=>SERVICES[s]).map(s=>`<span class="chip cl">${SERVICES[s].name}</span>`).join('');
  const prods=(c.products||[]).filter(p=>PRODUCTS[p]&&!(c.services||[]).includes(p)).map(p=>`<span class="chip">${PRODUCTS[p]}</span>`).join('');
  const open=S.tasks.filter(t=>t.clientId===c.id&&!t.done).length;
  const paid=paidThisMonth(c);const t=TODAY();
  const pay=!money(c.monthly)?'':paid?'<span class="chip gen">Mês pago ✓</span>':t.slice(8)>'10'?'<span class="chip red">Mensalidade em aberto</span>':'<span class="chip yel">Cobrar dia 10</span>';
  return`<div class="ac" data-a="client" data-id="${esc(c.id)}"><div class="hd"><h4>${esc(c.name)}</h4>${money(c.monthly)?`<span class="mv">${brl(money(c.monthly))}<small class="muted" style="font:500 11px Inter">/mês</small></span>`:''}</div>
   <div class="tmeta" style="margin:0">${svcs}${prods}${pay}</div>
   <div class="sum ${c.summary?'':'no'}">${c.summary?esc(c.summary):'Sem resumo ainda. Toque para escrever.'}</div>
   <div class="tmeta" style="margin:0"><span class="chip">${c.closedAt?`cliente desde ${fmtDM(c.closedAt)}`:`${daysSince(c.stageSince||c.createdAt)}d na etapa`}</span>${open?`<span class="chip">${open} tarefa${open>1?'s':''} aberta${open>1?'s':''}</span>`:''}</div></div>`;
}
const fmtDM=s=>{const d=new Date(String(s).slice(0,10)+'T12:00:00');return isNaN(d)?esc(s):`${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${String(d.getFullYear()).slice(2)}`};
function painelSemana(){
  const t=TODAY(),from=addDays(t,-6),nextTo=addDays(t,7);
  const f=fin(null,from,t);
  const advanced=S.clients.filter(c=>c.stageSince&&String(c.stageSince).slice(0,10)>=from&&ST[c.stage]&&c.stage!=='prospeccao');
  const newIn=S.clients.filter(c=>c.createdAt&&String(c.createdAt).slice(0,10)>=from);
  const lost=S.clients.filter(c=>c.stage==='perdido'&&c.stageSince&&String(c.stageSince).slice(0,10)>=from);
  const team=MEMBERS.map(m=>({m,done:S.tasks.filter(x=>x.done&&x.owner===m.id&&x.completedAt&&String(x.completedAt).slice(0,10)>=from).length,over:S.tasks.filter(x=>!x.done&&x.owner===m.id&&x.due&&x.due<t).length,open:S.tasks.filter(x=>!x.done&&x.owner===m.id).length}));
  const genOver=S.tasks.filter(x=>x.general&&!x.done&&x.due&&x.due<t);
  const upcoming=S.tasks.filter(x=>!x.done&&x.due&&x.due>=t&&x.due<=nextTo&&(x.general||(x.recurring&&/^Cobran/.test(x.title)))).sort(byDue);
  const stalled=S.clients.filter(c=>ST[c.stage]&&c.stage!=='acompanhamento'&&daysSince(c.stageSince||c.createdAt)>=7);
  const rec=receivables().filter(x=>x.late);
  const goal=money(goalOf(ymNow()).revenue),fm=fin(ymNow());
  const pauta=[
    goal?`Meta do mês: ${brl(fm.received)} de ${brl(goal)} (${Math.round(fm.received/goal*100)}%). ${fm.received<goal?`Faltam ${brl(goal-fm.received)}.`:'Batida!'}`:'Definir a meta do mês no Painel.',
    f.closed.length?`Comemorar: ${f.closed.map(c=>c.name).join(', ')}.`:'Nenhum fechamento na semana: o que travou?',
    rec.length?`Cobranças atrasadas: ${rec.map(x=>x.c.name).join(', ')}.`:null,
    stalled.length?`Clientes parados: ${stalled.slice(0,5).map(c=>c.name).join(', ')}${stalled.length>5?'…':''}. Decidir próximo passo ou marcar como perdido.`:null,
    team.some(r=>r.over)?`Tarefas atrasadas: ${team.filter(r=>r.over).map(r=>`${r.m.name} ${r.over}`).join(', ')}.`:null,
    'Metas e foco de cada um para a próxima semana.',
  ].filter(Boolean);
  const li=(arr,fn,empty)=>arr.length?`<ul>${arr.map(fn).join('')}</ul>`:`<div class="empty">${empty}</div>`;
  return`<p class="muted" style="margin:-6px 0 16px">Semana de <b style="color:var(--tx)">${fmtDM(from)}</b> a <b style="color:var(--tx)">${fmtDM(t)}</b> · pronto pra reunião de quarta às 9h.</p>
  <div class="kpis">
   <div class="kpi g"><small>Recebido na semana</small><b>${brl(f.received)}</b><span>despesas ${brl(f.spent)}</span></div>
   <div class="kpi"><small>Vendido na semana</small><b>${brl(f.sold)}</b><span>${f.closed.length} fechamento(s)</span></div>
   <div class="kpi"><small>Visitas na semana</small><b>${f.visits}</b><span>${newIn.length} cliente(s) novo(s) no funil</span></div>
   <div class="kpi"><small>Tarefas feitas</small><b>${team.reduce((s,r)=>s+r.done,0)}</b><span>${team.reduce((s,r)=>s+r.over,0)} atrasada(s) hoje</span></div>
  </div>
  <div class="grid2"><div class="wk">
   <div class="sec"><h3>Pauta sugerida</h3><ul class="pauta">${pauta.map(p=>`<li><span>${esc(p)}</span></li>`).join('')}</ul></div>
   <div class="sec"><h3>Fechados na semana</h3>${li(f.closed,c=>`<li data-a="client" data-id="${esc(c.id)}" style="cursor:pointer"><span>${esc(c.name)}</span><b class="ok">${dealValue(c)?brl(dealValue(c)):'—'}</b></li>`,'Nenhum fechamento nesta semana.')}</div>
   <div class="sec"><h3>Clientes que andaram no funil</h3>${li(advanced,c=>`<li data-a="client" data-id="${esc(c.id)}" style="cursor:pointer"><span>${esc(c.name)}</span><span class="chip cl">${ST[c.stage].name}</span></li>`,'Nenhum cliente mudou de etapa.')}</div>
   ${lost.length?`<div class="sec"><h3>Perdidos</h3>${li(lost,c=>`<li><span>${esc(c.name)}</span></li>`)}</div>`:''}
   <div class="sec"><h3>Próximos 7 dias (gerais e cobranças)</h3>${li(upcoming,x=>`<li data-a="open" data-id="${esc(x.id)}" style="cursor:pointer"><span>${esc(x.title)}</span><b>${fmtDue(x.due)}</b></li>`,'Nada geral marcado.')}</div>
  </div><div class="wk">
   <div class="sec"><h3>Equipe na semana</h3><div class="card"><table class="tbl"><tr><th></th><th>Feitas</th><th>Abertas</th><th>Atrasadas</th></tr>${team.map(r=>`<tr><td style="display:flex;gap:8px;align-items:center">${avatar(r.m.id,'sm')}${esc(r.m.name)}</td><td>${r.done}</td><td>${r.open}</td><td style="color:${r.over?'var(--red)':'inherit'}">${r.over}</td></tr>`).join('')}</table></div></div>
   ${genOver.length?`<div class="sec"><h3 style="color:var(--red)">Gerais atrasadas</h3>${li(genOver,x=>`<li data-a="open" data-id="${esc(x.id)}" style="cursor:pointer"><span>${esc(x.title)}</span><b class="out" style="color:var(--red)">${fmtDue(x.due)}</b></li>`)}</div>`:''}
   ${rec.length?`<div class="sec"><h3 style="color:var(--red)">Cobranças atrasadas</h3>${li(rec,x=>`<li data-a="client" data-id="${esc(x.c.id)}" style="cursor:pointer"><span>${esc(x.c.name)} <small class="muted">${x.what}</small></span><b>${brl(x.v)}</b></li>`)}</div>`:''}
   ${stalled.length?`<div class="sec"><h3>Parados há 7+ dias</h3>${li(stalled,c=>`<li data-a="client" data-id="${esc(c.id)}" style="cursor:pointer"><span>${esc(c.name)} <small class="muted">${ST[c.stage].name}</small></span><b>${daysSince(c.stageSince||c.createdAt)}d</b></li>`)}</div>`:''}
  </div></div>`;
}
function painelDinheiro(ym){
  const f=fin(ym);const mv=[...f.moves].sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.createdAt||'').localeCompare(a.createdAt||''));
  const rec=receivables();
  return`<div class="kpis">
   <div class="kpi g"><small>Entradas</small><b>${brl(f.received)}</b><span>${mv.filter(x=>x.type==='receita').length} lançamento(s)</span></div>
   <div class="kpi r"><small>Saídas</small><b>${brl(f.spent)}</b><span>${mv.filter(x=>x.type==='despesa').length} lançamento(s)</span></div>
   <div class="kpi ${f.profit>=0?'g':'r'}"><small>Resultado</small><b>${brl(f.profit)}</b><span>${ymLabel(ym)}</span></div>
   <div class="kpi"><small>A receber</small><b>${brl(rec.reduce((s,x)=>s+x.v,0))}</b><span>${rec.length} cobrança(s)</span></div>
  </div>
  <div class="grid2"><div>
   <div class="sec"><div class="sech">Lançamentos de ${ymLabel(ym)} <span class="n">${mv.length}</span><button class="btn pri sm" data-a="mnew" data-id="receita" style="margin-left:auto">+ Entrada</button><button class="btn gh sm" data-a="mnew" data-id="despesa">− Saída</button></div>
    ${mv.length?mv.map(x=>{const c=x.clientId&&clientById(x.clientId);return`<div class="mrow" data-a="medit" data-id="${esc(x.id)}" style="cursor:pointer"><span class="d">${fmtDM(x.date).slice(0,5)}</span><span><b style="font-weight:600">${esc(x.desc||(c&&c.name)||x.category||'Lançamento')}</b><small>${esc([x.category,c&&c.name,who(x.createdBy)?.name].filter(Boolean).join(' · '))}</small></span><b class="${x.type==='receita'?'in':'out'}">${x.type==='receita'?'+':'−'} ${brl(money(x.amount))}</b></div>`}).join(''):'<div class="empty">Nada lançado neste mês. A Paula lança aqui o que entrou e o que saiu.</div>'}
   </div></div><div>
   <div class="sec"><div class="sech">A receber</div>${rec.length?rec.map(x=>`<div class="mrow" data-a="client" data-id="${esc(x.c.id)}" style="cursor:pointer"><span><b style="font-weight:600">${esc(x.c.name)}</b><small>${x.what}${x.task?` · vence ${fmtDue(x.task.due)}`:''}</small></span><b class="${x.late?'out':''}">${brl(x.v)}</b></div>`).join(''):'<div class="empty">Nenhuma cobrança aberta.</div>'}
   <p class="note">Quando alguém marca "Pago" no funil ou conclui a tarefa de cobrança mensal, a entrada é lançada sozinha aqui.</p></div>
  </div></div>`;
}
function openMoney(id,type){
  const x=id?S.money.find(m=>m.id===id):{type,date:TODAY(),amount:'',desc:'',clientId:'',category:MCATS[type][0]};if(!x)return;
  S.mdraft={...x};
  const cls=[...S.clients].sort((a,b)=>a.name.localeCompare(b.name));
  openModal(`<div class="sh-top"><h2>${id?'Lançamento':x.type==='receita'?'Nova entrada':'Nova saída'}</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <form data-form="money">
   <div class="fld"><label>Tipo</label><div class="seg"><button type="button" data-a="mtype" data-id="receita" class="${x.type==='receita'?'on':''}">+ Entrada</button><button type="button" data-a="mtype" data-id="despesa" class="${x.type==='despesa'?'on':''}">− Saída</button></div></div>
   <div class="row2 keep"><div class="fld"><label>Valor (R$)</label><input name="amount" inputmode="decimal" value="${esc(x.amount)}" placeholder="Ex.: 199,90" required></div><div class="fld"><label>Data</label><input name="date" type="date" value="${esc(x.date)}" required></div></div>
   <div class="fld"><label>Descrição</label><input name="desc" value="${esc(x.desc)}" placeholder="${x.type==='receita'?'Ex.: Cartão NFC Barber Club':'Ex.: Lote de 50 cartões'}" maxlength="120"></div>
   <div class="row2"><div class="fld"><label>Categoria</label><select name="category">${MCATS[x.type].map(c=>`<option ${x.category===c?'selected':''}>${c}</option>`).join('')}</select></div>
   <div class="fld"><label>Cliente</label><select name="clientId"><option value="">—</option>${cls.map(c=>`<option value="${esc(c.id)}" ${x.clientId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div></div>
   <div class="foot">${id?`<button type="button" class="btn dg" data-a="mdel">${S._mdel?'Confirmar exclusão':'Excluir'}</button>`:'<span></span>'}<button class="btn pri" type="submit">Salvar</button></div></form>`,true);
}
function openGoals(){
  const ym=S.pym||ymNow(),g=goalOf(ym);
  openModal(`<div class="sh-top"><h2>Metas de ${ymLabel(ym)}</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <form data-form="goals"><p class="note" style="margin:-8px 0 14px">Metas da empresa. Deixe em branco o que não quiser acompanhar.</p>
   <div class="fld"><label>Faturamento (R$ recebidos no mês)</label><input name="revenue" inputmode="decimal" value="${esc(g.revenue||'')}" placeholder="Ex.: 4000"></div>
   <div class="row2 keep"><div class="fld"><label>Recorrente ativo (R$/mês)</label><input name="mrr" inputmode="decimal" value="${esc(g.mrr||'')}"></div><div class="fld"><label>Clientes novos</label><input name="newClients" inputmode="numeric" value="${esc(g.newClients||'')}"></div></div>
   <div class="row2 keep"><div class="fld"><label>Visitas</label><input name="visits" inputmode="numeric" value="${esc(g.visits||'')}"></div><div class="fld"><label>Cartões/placas NFC</label><input name="nfc" inputmode="numeric" value="${esc(g.nfc||'')}"></div></div>
   <div class="fld"><label>Observações</label><input name="notes" value="${esc(g.notes||'')}" maxlength="200"></div>
   <div class="foot"><span></span><button class="btn pri" type="submit">Salvar metas</button></div></form>`,true);
}

/* ============ VIEW: FUNIL ============ */
function clientCard(c){
  const tasks=S.tasks.filter(t=>t.clientId===c.id&&!t.done);const vis=tasks.filter(isVisible).sort(byDue);
  const nx=vis[0];const svcs=(c.services||[]).map(s=>SERVICES[s]?`<span class="chip cl">${SERVICES[s].name}</span>`:'').join('');
  const v=[money(c.oneTime)?brl(money(c.oneTime)):'',money(c.monthly)?brl(money(c.monthly))+'/mês':''].filter(Boolean).join(' + ');
  return`<div class="ccard" data-a="client" data-id="${esc(c.id)}"><h4>${esc(c.name)}</h4>
   <div class="tmeta">${svcs}<span class="chip">${daysSince(c.stageSince||c.createdAt)}d na etapa</span>${tasks.length?`<span class="chip">${tasks.length} pendente${tasks.length>1?'s':''}</span>`:''}</div>
   ${v?`<div class="val">${v}</div>`:''}
   ${nx?`<div class="nx">${nx.owner?avatar(nx.owner,'sm'):''}<div><b>${esc(nx.title)}</b>${nx.due?` · <span style="color:${nx.due<TODAY()?'var(--red)':'inherit'}">${fmtDue(nx.due)}</span>`:''}</div></div>`:''}
  </div>`;
}
function viewFunil(){
  const cols=STAGES.map((s,i)=>{const cs=S.clients.filter(c=>c.stage===s.id).sort((a,b)=>(a.stageSince||'').localeCompare(b.stageSince||''));
    return`<div class="col"><div class="colh"><span class="step">${i+1}</span><h3>${s.name}</h3><span class="ct">${cs.length}</span></div>
     <div class="colh-sub">${avatar(s.owner,'sm')} ${s.id==='acompanhamento'?'João orquestra · Paula, Antonio, João entregam':esc(M[s.owner].name)}</div>
     ${cs.map(clientCard).join('')}
     ${i===0?`<button class="addc" data-a="newclient">+ Novo cliente</button>`:''}</div>`}).join('');
  const arch=S.clients.filter(c=>ARCH[c.stage]);
  return`<div class="top"><div><h1>Funil de clientes</h1><p>Cada cliente anda da esquerda pra direita. Ao avançar, a tarefa da próxima etapa vai sozinha pro responsável, com notificação no celular.</p></div>
   <button class="btn pri" data-a="newclient">${ICON.plus}Novo cliente</button></div>
  <div class="board">${cols}</div>
  ${arch.length?`<div class="arch"><button class="btn gh sm" data-a="arch">${S.showArch?'Esconder':'Ver'} concluídos e perdidos (${arch.length})</button>
   ${S.showArch?`<div class="mgrid" style="margin-top:12px">${arch.map(c=>`<div class="ccard" data-a="client" data-id="${esc(c.id)}"><h4>${esc(c.name)}</h4><span class="chip ${c.stage==='perdido'?'red':'gen'}">${ARCH[c.stage]}</span></div>`).join('')}</div>`:''}</div>`:''}`;
}

/* ============ VIEW: EQUIPE ============ */
function viewEquipe(){
  const t=TODAY();
  const gen=S.tasks.filter(x=>x.general&&!x.done).sort(byDue);
  const shared=S.tasks.filter(x=>!x.done&&!x.general&&(x.shared||[]).includes(S.me)&&x.owner!==S.me).sort(byDue);
  const cards=MEMBERS.map(m=>{const op=S.tasks.filter(x=>!x.done&&x.owner===m.id);const od=op.filter(x=>x.due&&x.due<t).length;const td=op.filter(x=>x.due===t).length;
    return`<div class="card mcard"><div class="hd">${avatar(m.id)}<b style="font-family:Sora">${esc(m.name)}${m.id===S.me?' <span class="muted" style="font:500 12px Inter">(você)</span>':''}</b></div>
     <div class="roles">${m.roles.map(r=>`<span class="chip">${esc(r)}</span>`).join('')}</div>
     <div class="st"><div><b>${op.length}</b>abertas</div><div><b>${td}</b>hoje</div><div class="r"><b>${od}</b>atrasadas</div></div>
     ${S.me==='joao'&&S.pinSet.includes(m.id)?`<button class="btn gh sm" data-a="resetpin" data-id="${m.id}">Redefinir PIN</button>`:''}</div>`}).join('');
  return`<div class="top"><div><h1>Equipe</h1><p>Tarefas gerais e quem cuida de quê. As tarefas individuais de cada sócio ficam só com ele, aqui aparecem apenas os números.</p></div></div>
  <div class="grid2"><div>
    <div class="sec"><div class="sech">Tarefas gerais <span class="n">${gen.length}</span></div>
     <form class="inl" data-form="addgen" style="margin-bottom:10px"><input name="t" placeholder="Nova tarefa geral (todos veem)…" maxlength="200"><button class="btn gh" type="submit">${ICON.plus}</button></form>
     ${gen.length?list(gen):'<div class="empty">Nenhuma tarefa geral aberta.</div>'}</div>
    ${section('Compartilhadas comigo',shared)}
  </div><div><div class="mgrid" style="grid-template-columns:1fr">${cards}</div></div></div>`;
}

/* ============ VIEW: AGENDA ============ */
function viewAgenda(){
  const t=TODAY();if(!S.cal)S.cal=t.slice(0,7);if(!S.calSel)S.calSel=t;
  const [y,mo]=S.cal.split('-').map(Number);const first=new Date(y,mo-1,1);const start=new Date(first);start.setDate(1-first.getDay());
  const vis=S.tasks.filter(x=>x.due&&isVisible(x));
  let cells='';for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const s=ds(d);const ts=vis.filter(x=>x.due===s).sort(byPrio);
    cells+=`<div class="cell ${d.getMonth()!==mo-1?'out':''} ${s===t?'td':''} ${s===S.calSel?'sel':''}" data-a="calday" data-id="${s}"><span class="dn">${d.getDate()}</span>
     ${ts.slice(0,3).map(x=>`<span class="pill ${x.done?'dn2':x.due<t?'od':''}">${esc(x.title)}</span>`).join('')}${ts.length>3?`<span class="more">+${ts.length-3}</span>`:''}
     <span class="cdot">${ts.slice(0,6).map(x=>`<i class="${!x.done&&x.due<t?'od':''}"></i>`).join('')}</span></div>`;
    if(i===34&&new Date(start.getTime()+35*864e5).getMonth()!==mo-1)break;}
  const sel=vis.filter(x=>x.due===S.calSel).sort((a,b)=>a.done-b.done||prioR(a)-prioR(b));const sd=new Date(S.calSel+'T12:00:00');
  return`<div class="top"><div><h1>Agenda</h1><p>Prazos das suas tarefas, das gerais e das compartilhadas com você.</p></div>
   <div style="display:flex;gap:8px;align-items:center"><button class="btn gh sm" data-a="calnav" data-id="-1">‹</button><b style="font-family:Sora;min-width:150px;text-align:center;text-transform:capitalize">${MONTHS[mo-1]} ${y}</b><button class="btn gh sm" data-a="calnav" data-id="1">›</button><button class="btn gh sm" data-a="calnav" data-id="0">Hoje</button></div></div>
  <div class="grid2"><div class="cal">${WD.map(w=>`<div class="wd">${w}</div>`).join('')}${cells}</div>
  <div><div class="sec"><div class="sech">${S.calSel===t?'Hoje':`${WD[sd.getDay()]}, ${sd.getDate()} de ${MONTHS[sd.getMonth()]}`} <span class="n">${sel.length}</span></div>
   <form class="inl" data-form="addday" style="margin-bottom:10px"><input name="t" placeholder="Nova tarefa pra esse dia…" maxlength="200"><button class="btn gh" type="submit">${ICON.plus}</button></form>
   ${sel.length?list(sel):'<div class="empty">Nada marcado nesse dia.</div>'}</div></div></div>`;
}

/* ============ QUICK ADD PARSER ============ */
function parseQuick(raw){
  let due='',owner=S.me,priority='normal',general=false;const words=[];
  for(const w of raw.trim().split(/\s+/)){
    const n=norm(w);
    if(/^@/.test(w)){const k=n.slice(1);const m=MEMBERS.find(x=>norm(x.name).startsWith(k)||x.id.startsWith(k));if(m&&k){owner=m.id;continue}}
    if(n==='hoje'){due=TODAY();continue}
    if(n==='amanha'){due=addDays(TODAY(),1);continue}
    if(/^\d{1,2}\/\d{1,2}$/.test(n)){const[d,m]=n.split('/').map(Number);if(d>=1&&d<=31&&m>=1&&m<=12){let y=new Date().getFullYear();let s=`${y}-${pad2(m)}-${pad2(d)}`;if(s<addDays(TODAY(),-60))s=`${y+1}-${pad2(m)}-${pad2(d)}`;due=s;continue}}
    if(/^!+$/.test(w)){priority='urgente';continue}
    if(n==='#geral'){general=true;continue}
    words.push(w);
  }
  return{title:words.join(' '),due,owner,priority,general};
}

/* ============ TASK MODAL ============ */
function openModal(html,center){mroot.innerHTML=`<div class="bd ${center?'c':''}" data-a="bd"><div class="sheet ${center?'center':''}" id="sheet">${html}</div></div>`}
function closeModal(){mroot.innerHTML='';S.draft=null;S.openClient=null;S.openGeral=null;S.imp=null;S.mdraft=null;S._mdel=false;S.flow=null}
function openTask(id,preset){
  const t=id?S.tasks.find(x=>x.id===id):null;
  S.draft=t?JSON.parse(JSON.stringify(t)):{...taskDefaults(),...preset,id:null};S.draft._del=false;
  renderTask();
}
function renderTask(){
  const d=S.draft;if(!d)return;
  const cls=[...S.clients].sort((a,b)=>a.name.localeCompare(b.name));
  const owners=[...MEMBERS];if(d.owner&&!M[d.owner]&&FORMER[d.owner])owners.push(FORMER[d.owner]);
  openModal(`<div class="sh-top"><h2>${d.id?'Tarefa':'Nova tarefa'}</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <div class="fld" style="display:flex;gap:12px;align-items:flex-start"><button class="chk" style="margin-top:9px;${d.done?'background:var(--p);border-color:var(--p)':''}" data-a="mdone">${d.done?ICON.check:''}</button><textarea class="ttl" rows="2" data-f="title" placeholder="O que precisa ser feito?">${esc(d.title)}</textarea></div>
   <div class="row2"><div class="fld"><label>Responsável</label><select data-f="owner"><option value="">Ninguém ainda</option>${owners.map(m=>`<option value="${m.id}" ${d.owner===m.id?'selected':''}>${esc(m.name)}${m.id===S.me?' (eu)':''}${FORMER[m.id]?' (saiu)':''}</option>`).join('')}</select></div>
   <div class="fld"><label>Prazo</label><input type="date" data-f="due" value="${esc(d.due)}"></div></div>
   <div class="fld"><label>Prioridade</label><div class="seg">${Object.entries(PRIOS).reverse().map(([k,p])=>`<button data-a="prio" data-id="${k}" class="${d.priority===k?'on':''}"><span class="pdot" style="background:${p.c}"></span>${p.name}</button>`).join('')}</div></div>
   <div class="row2"><div class="fld"><label>Cliente</label><select data-f="clientId"><option value="">— Interno —</option>${cls.map(c=>`<option value="${esc(c.id)}" ${d.clientId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div>
   <div class="fld"><label>Área</label><select data-f="area"><option value="">—</option>${AREAS.map(a=>`<option ${d.area===a?'selected':''}>${a}</option>`).join('')}</select></div></div>
   <div class="fld"><label class="tg"><input type="checkbox" data-f="general" ${d.general?'checked':''}><span>Tarefa geral</span><small>todos os sócios veem</small></label></div>
   <div class="fld"><label>Compartilhar com</label><div class="seg">${MEMBERS.filter(m=>m.id!==d.owner).map(m=>`<button data-a="share" data-id="${m.id}" class="${(d.shared||[]).includes(m.id)?'on':''}">${avatar(m.id,'sm')}${esc(m.name)}</button>`).join('')}</div><p class="note">Quem estiver aqui também vê, pode editar e recebe notificação.</p></div>
   <div class="fld"><label>Checklist</label>${(d.checklist||[]).map((c,i)=>`<div class="ck ${c.done?'dn':''}"><input type="checkbox" data-a="ckt" data-id="${i}" ${c.done?'checked':''}><span>${esc(c.t)}</span><button class="rm" data-a="ckrm" data-id="${i}">×</button></div>`).join('')}
    <form class="inl" data-form="ck" style="margin-top:6px"><input name="t" placeholder="Adicionar item…" maxlength="140"><button class="btn gh" type="submit">${ICON.plus}</button></form></div>
   <div class="fld"><label>Comentários</label>${(d.comments||[]).map(c=>`<div class="cm"><div class="w">${avatar(c.by,'sm')}<b>${esc(who(c.by)?.name||'Alguém')}</b>${new Date(c.at).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</div><p>${esc(c.text)}</p></div>`).join('')}
    <form class="inl" data-form="cm"><input name="t" placeholder="Escreva um comentário…" maxlength="1000"><button class="btn gh" type="submit">Enviar</button></form></div>
   ${d.recurring?'<p class="note">↻ Tarefa mensal criada automaticamente pelo acompanhamento do cliente.</p>':''}
   <div class="foot">${d.id?`<button class="btn dg" data-a="tdel">${d._del?'Confirmar exclusão':'Excluir'}</button>`:'<span></span>'}<div style="display:flex;gap:8px"><button class="btn gh" data-a="close">Cancelar</button><button class="btn pri" data-a="tsave">Salvar</button></div></div>`);
  if(!d.id)setTimeout(()=>{const e=mroot.querySelector('[data-f=title]');e&&e.focus()},50);
}
mroot.addEventListener('input',e=>{const f=e.target.dataset.f;if(!f)return;
  if(S.draft){S.draft[f]=e.target.type==='checkbox'?e.target.checked:e.target.value;if(f==='owner'){S.draft.shared=(S.draft.shared||[]).filter(x=>x!==e.target.value);renderTask()}}
  else if(S.openClient)clientField(f,e.target);
});
mroot.addEventListener('change',e=>{const f=e.target.dataset.f;if(S.openClient&&!S.draft&&f)clientField(f,e.target,true)});
async function saveTask(){
  const d=S.draft;if(!d.title.trim()){toast('Dê um título pra tarefa');return}
  const{id,_del,...data}=d;data.title=data.title.trim();
  const before=id&&S.tasks.find(x=>x.id===id);
  if(data.done&&!data.completedAt)data.completedAt=iso();if(!data.done)data.completedAt='';
  const ok=id?await setDoc('tasks/'+id,data):!!(await newTask(data));
  if(ok){if(id&&data.done&&before&&!before.done)autoReceipt({...data,id});toast(id?'Tarefa salva':'Tarefa criada');if(S.openClient){const c=S.openClient;S.draft=null;S.openClient=c;renderClient()}else closeModal()}
}
// concluir a cobrança mensal lança a entrada sozinha (com o valor mensal do cliente)
async function autoReceipt(t){
  if(!t.recurring||!/^Cobran/.test(t.title)||!t.clientId)return;
  const c=clientById(t.clientId);if(!c||!money(c.monthly))return;
  const ok=await setIfMissing('money','rcb_'+t.id,{date:TODAY(),type:'receita',amount:String(money(c.monthly)),desc:`Mensalidade ${c.name}`,clientId:c.id,category:'Cliente — mensalidade',createdBy:S.me,createdAt:iso()});
  if(ok)toast(`Entrada de ${brl(money(c.monthly))} lançada no Painel`);
}

/* ============ CLIENT DRAWER ============ */
function renderClient(){
  const c=clientById(S.openClient);if(!c){closeModal();return}
  const st=ST[c.stage];const idx=st?st.i:-1;const nxt=st&&STAGES[idx+1];
  const all=S.tasks.filter(t=>t.clientId===c.id);const open=all.filter(t=>!t.done);
  const vis=open.filter(isVisible).sort(byDue);const hidden=open.length-vis.length;
  const doneVis=all.filter(t=>t.done&&isVisible(t)).sort((a,b)=>(b.completedAt||'').localeCompare(a.completedAt||'')).slice(0,5);
  const won=WON.includes(c.stage);
  let adv='';
  if(c.stage==='cobranca')adv=`<button class="btn pri" data-a="move" data-id="acompanhamento">Pago → Acompanhamento</button><button class="btn gh" data-a="move" data-id="concluido">Pago → Concluir</button>`;
  else if(c.stage==='acompanhamento')adv=`<button class="btn gh" data-a="move" data-id="concluido">Encerrar acompanhamento</button>`;
  else if(nxt)adv=`<button class="btn pri" data-a="move" data-id="${nxt.id}">${nxt.id==='fechado'?'🎉 Fechou! Registrar venda':'Avançar para '+nxt.name} ${ICON.arrow}</button>`;
  else if(ARCH[c.stage])adv=`<button class="btn gh" data-a="move" data-id="prospeccao">Reabrir no funil</button>`;
  if(st)adv+=`<button class="btn dg" data-a="move" data-id="perdido">Perdido</button>`;
  const paidM=money(c.monthly)?paidThisMonth(c):null;
  mroot.innerHTML=`<div class="bd" data-a="bd"><div class="sheet" id="cl-sheet">
   <div class="sh-top"><h2>Cliente</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <input class="ttl" data-f="name" value="${esc(c.name)}" style="font-size:22px;margin-bottom:12px">
   <div class="stages">${STAGES.map((s,i)=>`<button data-a="move" data-id="${s.id}" class="${s.id===c.stage?'on':i<idx?'past':''}">${i+1}. ${s.name}</button>`).join('')}${ARCH[c.stage]?`<button class="on">${ARCH[c.stage]}</button>`:''}</div>
   <p class="note">${st?`Nesta etapa há ${daysSince(c.stageSince||c.createdAt)} dia(s) · responsável: ${esc(M[st.owner].name)}`:'Fora do funil'}</p>
   <div class="adv">${adv}</div>
   <div class="divider"></div>
   <div class="sech">Negócio ${won&&!dealValue(c)?'<span class="chip red" style="letter-spacing:0;text-transform:none">sem valor: não conta na meta</span>':''}${paidM===true?'<span class="chip gen" style="letter-spacing:0;text-transform:none">mês pago ✓</span>':''}</div>
   <div class="fld"><label>Produtos vendidos</label><div class="seg">${Object.entries(PRODUCTS).map(([k,n])=>`<button data-a="prod" data-id="${k}" class="${(c.products||[]).includes(k)?'on':''}">${n}${PAUSED.includes(k)?' <small style="opacity:.6">(pausado)</small>':''}</button>`).join('')}</div></div>
   <div class="row3"><div class="fld"><label>Valor único (R$)</label><input data-f="oneTime" inputmode="decimal" value="${esc(c.oneTime||'')}" placeholder="Ex.: 199,90"></div>
    <div class="fld"><label>Valor mensal (R$)</label><input data-f="monthly" inputmode="decimal" value="${esc(c.monthly||'')}" placeholder="Ex.: 500"></div>
    <div class="fld"><label>Fechado em</label><input data-f="closedAt" type="date" value="${esc(c.closedAt||'')}"></div></div>
   <p class="note" style="margin-top:-6px">O valor conta como <b>vendido</b> no mês em que fechou. Vira <b>recebido</b> quando marcar "Pago" ou lançar a entrada.</p>
   <div class="fld" style="margin-top:12px"><label>Resumo (aparece no Painel)</label><textarea data-f="summary" rows="3" placeholder="Como está esse cliente, próximos passos, ideias…">${esc(c.summary||'')}</textarea></div>
   <div class="divider"></div>
   <div class="fld"><label>Serviços do acompanhamento</label><div class="seg">${Object.entries(SERVICES).map(([k,s])=>`<button data-a="svc" data-id="${k}" class="${(c.services||[]).includes(k)?'on':''}">${avatar(s.owner,'sm')}${s.name}${s.paused?' <small style="opacity:.6">(pausado)</small>':''}</button>`).join('')}</div>
    <p class="note">Em Acompanhamento, todo mês o app cria uma tarefa para cada serviço marcado, mais a cobrança dia 10 (João). Instagram está pausado: só o Gilberto tem.</p></div>
   <div class="fld"><label>Contato e observações</label><textarea data-f="notes" rows="3" placeholder="Telefone, Instagram, o que foi combinado…">${esc(c.notes||'')}</textarea></div>
   <div class="divider"></div>
   <div class="sech">Tarefas deste cliente <span class="n">${vis.length}</span></div>
   <form class="inl" data-form="addcl" style="margin-bottom:10px"><input name="t" placeholder="Nova tarefa pra ${esc(c.name)}… (aceita @nome, amanhã, !)" maxlength="200"><button class="btn gh" type="submit">${ICON.plus}</button></form>
   ${vis.length?list(vis):'<div class="empty">Nenhuma tarefa aberta que você possa ver.</div>'}
   ${hidden?`<p class="note">+ ${hidden} tarefa(s) individual(is) de outros sócios com este cliente.</p>`:''}
   ${doneVis.length?`<details style="margin-top:10px"><summary class="sech">Feitas <span class="n">${doneVis.length}</span></summary>${list(doneVis)}</details>`:''}
   <div class="foot"><button class="btn dg" data-a="cdel">${S._cdel?'Confirmar: apagar cliente':'Apagar cliente'}</button><span></span></div>
  </div></div>`;
}
let saveT;
function clientField(f,el,now){
  const c=clientById(S.openClient);if(!c)return;
  let v=el.value;if(f==='oneTime'||f==='monthly'){const n=num(v);v=v.trim()===''?'':n==null?v:String(n)}
  clearTimeout(saveT);
  const run=()=>{if(f==='name'&&!v.trim())return;if((c[f]||'')===v)return;updDoc('clients/'+c.id,{[f]:f==='name'?v.trim():v})};
  if(now)run();else saveT=setTimeout(run,700);
}
// fluxos que pedem dados antes de mover o cliente
function openCloseFlow(c){
  S.flow={id:c.id,products:[...(c.products||[])]};
  openModal(`<div class="sh-top"><h2>🎉 Fechou: ${esc(c.name)}</h2><button class="x" data-a="flowback">${ICON.x}</button></div>
   <form data-form="close"><p class="note" style="margin:-8px 0 14px">Esses valores entram no contador da meta do mês e avisam o time no celular.</p>
   <div class="fld"><label>O que ele comprou</label><div class="seg" id="flowprods">${Object.entries(PRODUCTS).map(([k,n])=>`<button type="button" data-a="fprod" data-id="${k}" class="${S.flow.products.includes(k)?'on':''}">${n}${PAUSED.includes(k)?' <small style="opacity:.6">(pausado)</small>':''}</button>`).join('')}</div></div>
   <div class="row2 keep"><div class="fld"><label>Valor único (R$)</label><input name="oneTime" inputmode="decimal" value="${esc(c.oneTime||'')}" placeholder="Ex.: 199,90"></div><div class="fld"><label>Valor mensal (R$)</label><input name="monthly" inputmode="decimal" value="${esc(c.monthly||'')}" placeholder="0 se não tiver"></div></div>
   <div class="fld"><label>Data do fechamento</label><input name="closedAt" type="date" value="${esc(c.closedAt||TODAY())}"></div>
   <div class="foot"><button type="button" class="btn gh" data-a="flowback">Voltar</button><button class="btn pri" type="submit">Registrar e avançar</button></div></form>`,true);
  setTimeout(()=>{const i=mroot.querySelector('[name=oneTime]');i&&i.focus()},60);
}
function openPayFlow(c,to){
  S.flow={id:c.id,to};
  openModal(`<div class="sh-top"><h2>Pagamento de ${esc(c.name)}</h2><button class="x" data-a="flowback">${ICON.x}</button></div>
   <form data-form="pay"><p class="note" style="margin:-8px 0 14px">Vira entrada no Painel e soma no "recebido" da meta.</p>
   <div class="row2 keep"><div class="fld"><label>Valor recebido (R$)</label><input name="amount" inputmode="decimal" value="${dealValue(c)?String(dealValue(c)).replace('.',','):''}" required></div><div class="fld"><label>Data</label><input name="date" type="date" value="${TODAY()}" required></div></div>
   <div class="foot"><button type="button" class="btn gh" data-a="flowskip">Mover sem lançar</button><button class="btn pri" type="submit">Lançar e mover</button></div></form>`,true);
}
async function moveClient(to,extra){
  const c=clientById(S.openClient);if(!c||c.stage===to)return;
  if(!extra){
    if(to==='fechado'&&!dealValue(c))return openCloseFlow(c);
    if(c.stage==='cobranca'&&(to==='acompanhamento'||to==='concluido'))return openPayFlow(c,to);
  }
  const from=c.stage;
  const upd={stage:to,stageSince:iso(),...(extra||{})};
  if(WON.includes(to)&&!c.closedAt&&!upd.closedAt)upd.closedAt=TODAY();
  const ok=await updDoc('clients/'+c.id,upd);if(!ok)return;
  for(const t of S.tasks.filter(t=>t.clientId===c.id&&t.stage===from&&!t.done&&t.auto))await updDoc('tasks/'+t.id,{done:true,completedAt:iso()});
  const st=ST[to];
  if(st&&st.task&&!S.tasks.some(t=>t.clientId===c.id&&t.stage===to&&!t.done))await newTask({title:st.task(c.name),owner:st.owner,clientId:c.id,stage:to,due:addDays(TODAY(),1),auto:true});
  if(to==='acompanhamento')await ensureRec({...c,...upd});
  toast(st?`${c.name} → ${st.name}${st.task?` · tarefa enviada pra ${M[st.owner].name}`:''}`:`${c.name} → ${ARCH[to]}`);
}
async function newClient(name){
  const id=newId();
  const data={name,stage:'prospeccao',stageSince:iso(),services:[],notes:'',createdBy:S.me,createdAt:iso(),oneTime:'',monthly:'',products:[],closedAt:'',summary:''};
  const ok=await setDoc('clients/'+id,data);
  if(!ok)return;
  await newTask({title:STAGES[0].task(name),owner:STAGES[0].owner,clientId:id,stage:'prospeccao',due:addDays(TODAY(),1),auto:true});
  const g=gMatch(name);if(g){if(!g.funnelId)await updDoc('geral/'+g.id,{funnelId:id})}else await newGeral({name,funnelId:id});
  toast(`${name} entrou no funil · tarefa enviada pro ${M[STAGES[0].owner].name}`);
  return id;
}
function openNewClient(){
  openModal(`<div class="sh-top"><h2>Novo cliente</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <form data-form="newcl"><div class="fld"><label>Nome do cliente</label><input name="n" placeholder="Ex.: Barber Club Itaigara" maxlength="80" required></div>
   <p class="note">Entra em Prospecção e o ${M[STAGES[0].owner].name} recebe a tarefa de primeiro contato.</p>
   <div class="foot"><span></span><button class="btn pri" type="submit">Adicionar ao funil</button></div></form>`,true);
  setTimeout(()=>mroot.querySelector('input').focus(),50);
}

/* ============ VIEW: CLIENTES GERAL ============ */
const GSERV={nfc:'Cartão/placa NFC',totem:'Totem NFC',google:'Perfil Google',otimizacao:'Otimização Google',site:'Site / landing page',instagram:'Instagram',trafego:'Tráfego pago',ia:'Automação IA',diagnostico:'Diagnóstico Instagram'};
const GSTAT={A:{n:'Comprou e já recebeu',c:'gen'},B:{n:'Comprou, falta entregar',c:'gen'},C:{n:'Quer fechar, falta algo',c:'yel'},D:{n:'Gostou, vai pensar',c:'cl'},E:{n:'Agora não',c:''},F:{n:'Não quer',c:'red'},G:{n:'Já é parceiro',c:'gen'},H:{n:'Balcão lotado',c:''}};
const GCOLS=[['name','Cliente'],['neighborhood','Bairro'],['firstVisit','1ª visita'],['googleRating0','Google na 1ª visita'],['googleRating','Google hoje'],['interest','Interesse'],['status','Andamento'],['delivered','Já realizamos'],['nextContact','Próximo contato']];
const fmtD=s=>{if(!s)return'';const d=new Date(s+'T12:00:00');if(isNaN(d))return esc(s);return`${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${String(d.getFullYear()).slice(2)}`};
const stars=(r,n)=>r==null?'<span class="muted">—</span>':`<span class="star">★ ${String(r).replace('.',',')}</span>${n!=null?` <span class="sb">· ${n} aval.</span>`:''}`;
function gDelta(c){const a=num(c.googleReviews0),b=num(c.googleReviews);if(a==null||b==null||!c.googleDate)return'';const d=b-a;return`<div class="delta ${d>0?'up':d<0?'dn':'eq'}">${d>0?'+':''}${d} aval. desde a 1ª visita</div>`}
function iBar(v){const n=num(v);if(n==null)return'<span class="muted">—</span>';const c=n>=9?'var(--grn)':n>=7?'var(--p2)':n>=4?'var(--yel)':'var(--red)';return`<span class="ibar"><i><span style="width:${n*10}%;background:${c}"></span></i>${n}/10</span>`}
const stChip=s=>GSTAT[s]?`<span class="chip st ${GSTAT[s].c}">${s} · ${GSTAT[s].n}</span>`:'<span class="muted">—</span>';
const svChips=c=>{const l=(c.delivered||[]).filter(k=>GSERV[k]);return l.length?l.map(k=>`<span class="chip cl">${GSERV[k]}</span>`).join(' '):'<span class="muted">Nada ainda</span>'};
const funilOf=c=>c.funnelId&&clientById(c.funnelId);
function gFiltered(){
  const q=norm(S.gq||''),b=S.gb||'',f=S.gf||'todos';
  let arr=S.geral.filter(c=>(!q||norm([c.name,c.category,c.neighborhood,c.contact,c.phone,c.notes].join(' ')).includes(q))&&(!b||c.neighborhood===b));
  if(f==='feitos')arr=arr.filter(c=>(c.delivered||[]).length);
  if(f==='nada')arr=arr.filter(c=>!(c.delivered||[]).length);
  if(f==='retomar')arr=arr.filter(c=>c.nextContact&&c.nextContact<=addDays(TODAY(),7));
  const k=S.gs||'name',dir=S.gd||1;
  const val=c=>k==='delivered'?(c.delivered||[]).length:['googleRating0','googleRating','interest'].includes(k)?(num(c[k])??-1):norm(c[k]||(k==='name'?'':'~'));
  return arr.sort((a,b)=>{const x=val(a),y=val(b);return(x<y?-1:x>y?1:0)*dir||norm(a.name).localeCompare(norm(b.name))});
}
function gRows(){
  const arr=gFiltered();
  if(!arr.length)return{rows:`<tr><td colspan="${GCOLS.length}"><div class="empty" style="border:0">Nenhum cliente com esse filtro.</div></td></tr>`,cards:'<div class="empty">Nenhum cliente com esse filtro.</div>',n:0};
  const t=TODAY();
  const nx=c=>c.nextContact?`<span class="chip ${c.nextContact<t?'red':c.nextContact===t?'gen':''}">${fmtDue(c.nextContact)}</span>`:'<span class="muted">—</span>';
  const fl=c=>{const f=funilOf(c);return f?`<span class="chip cl" style="margin-top:4px;display:inline-block">No funil: ${esc(ST[f.stage]?.name||ARCH[f.stage]||'')}</span>`:''};
  const rows=arr.map(c=>`<tr data-a="gopen" data-id="${esc(c.id)}">
    <td><div class="nm">${esc(c.name)}</div><div class="sb">${esc(c.category||'')}</div>${fl(c)}</td>
    <td>${esc(c.neighborhood||'—')}</td>
    <td>${c.firstVisit?fmtD(c.firstVisit):'<span class="muted">—</span>'}${c.visitedBy&&who(c.visitedBy)?`<div class="sb">por ${esc(who(c.visitedBy).name)}</div>`:''}</td>
    <td>${stars(num(c.googleRating0),num(c.googleReviews0))}${c.googleDate0?`<div class="sb">em ${fmtD(c.googleDate0)}</div>`:''}</td>
    <td>${c.googleDate?stars(num(c.googleRating),num(c.googleReviews))+gDelta(c):'<span class="muted">Não atualizada</span>'}</td>
    <td>${iBar(c.interest)}</td><td>${stChip(c.status)}</td><td>${svChips(c)}</td><td>${nx(c)}</td></tr>`).join('');
  const cards=arr.map(c=>`<div class="ccard" data-a="gopen" data-id="${esc(c.id)}"><h4>${esc(c.name)}</h4>
    <div class="sb muted" style="font-size:12.5px">${esc([c.category,c.neighborhood].filter(Boolean).join(' · '))}</div>
    <div class="tmeta">${c.firstVisit?`<span class="chip">1ª visita ${fmtD(c.firstVisit)}</span>`:''}${num(c.googleRating0)!=null?`<span class="chip">★ ${String(c.googleRating0).replace('.',',')} · ${c.googleReviews0||0} aval.</span>`:''}${GSTAT[c.status]?stChip(c.status):''}</div>
    <div class="tmeta">${svChips(c)}</div>${gDelta(c)}</div>`).join('');
  return{rows,cards,n:arr.length};
}
function viewGeral(){
  const all=S.geral;const t=TODAY();
  const r0=all.map(c=>num(c.googleRating0)).filter(x=>x!=null);
  const avg=r0.length?(r0.reduce((a,b)=>a+b,0)/r0.length).toFixed(1).replace('.',','):'—';
  const withSv=all.filter(c=>(c.delivered||[]).length).length;
  const gained=all.reduce((s,c)=>{const a=num(c.googleReviews0),b=num(c.googleReviews);return s+(a!=null&&b!=null&&c.googleDate?b-a:0)},0);
  const due=all.filter(c=>c.nextContact&&c.nextContact<=t).length;
  const bairros=[...new Set(all.map(c=>c.neighborhood).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  const g=gRows();
  const k=S.gs||'name',dir=S.gd||1;
  return`<div class="top"><div><h1>Clientes Geral</h1><p>Todos os clientes que a Nexus já visitou ou atendeu, num lugar só: quando foi a primeira visita, como estava o Google naquele dia e o que já fizemos por ele.</p></div>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gh" data-a="ginstinct">⇣ Colar do Instinct</button><button class="btn pri" data-a="gnew">${ICON.plus}Novo cliente</button></div></div>
  <div class="kpis">
   <div class="kpi"><small>Clientes cadastrados</small><b>${all.length}</b><span>${bairros.length} bairro${bairros.length===1?'':'s'}</span></div>
   <div class="kpi"><small>Nota média no Google (1ª visita)</small><b>★ ${avg}</b><span>como estavam quando chegamos</span></div>
   <div class="kpi"><small>Com serviço realizado</small><b>${withSv}</b><span>de ${all.length} clientes</span></div>
   <div class="kpi"><small>Avaliações ganhas no Google</small><b style="color:${gained>0?'var(--grn)':'inherit'}">${gained>0?'+':''}${gained}</b><span>${due?`${due} contato${due>1?'s':''} pra retomar hoje`:'desde a 1ª visita'}</span></div>
  </div>
  <div class="how"><div><i>1</i><span><b>Visitou?</b> Registre no Instinct e toque em <b>Colar do Instinct</b>. A visita entra aqui sozinha.</span></div>
   <div><i>2</i><span><b>Toque num cliente</b> para ver tudo dele, marcar o que já fizemos e atualizar a nota do Google.</span></div>
   <div><i>3</i><span><b>Compare</b> a nota de hoje com a da 1ª visita. É a prova de resultado pra mostrar ao cliente.</span></div></div>
  <div class="gbar"><input id="gq" placeholder="Buscar por nome, bairro, contato…" value="${esc(S.gq||'')}" autocomplete="off">
   <select id="gb"><option value="">Todos os bairros</option>${bairros.map(b=>`<option ${S.gb===b?'selected':''}>${esc(b)}</option>`).join('')}</select>
   <div class="seg">${[['todos','Todos'],['feitos','Já atendidos'],['nada','Ainda sem serviço'],['retomar','Retomar contato']].map(([v,l])=>`<button data-a="gf" data-id="${v}" class="${(S.gf||'todos')===v?'on':''}">${l}</button>`).join('')}</div></div>
  <p class="note" id="gcount" style="margin:0 2px 8px">${g.n} cliente${g.n===1?'':'s'} na lista · toque no título de uma coluna para ordenar</p>
  <div class="gtw"><table class="gt"><thead><tr>${GCOLS.map(([c,l])=>`<th data-a="gsort" data-id="${c}" class="${k===c?'on':''}">${l}${k===c?(dir>0?' ↑':' ↓'):''}</th>`).join('')}</tr></thead><tbody id="gtbody">${g.rows}</tbody></table></div>
  <div class="gcards" id="gcards">${g.cards}</div>`;
}
function gRefreshList(){const g=gRows();const b=$('#gtbody'),c=$('#gcards'),n=$('#gcount');if(b)b.innerHTML=g.rows;if(c)c.innerHTML=g.cards;if(n)n.textContent=`${g.n} cliente${g.n===1?'':'s'} na lista · toque no título de uma coluna para ordenar`}
document.addEventListener('input',e=>{if(e.target.id==='gq'){S.gq=e.target.value;gRefreshList()}});
document.addEventListener('change',e=>{if(e.target.id==='gb'){S.gb=e.target.value;gRefreshList()}if(e.target.id==='imp-target'&&S.imp){S.imp.target=e.target.value;S.imp.txt=($('#imp-txt')||{}).value||S.imp.txt;renderInstinct()}});

/* ---------- ficha do cliente (Clientes Geral) ---------- */
function geralById(id){return S.geral.find(c=>c.id===id)}
function gfld(label,f,c,o={}){const v=c[f]??'';return`<div class="fld"><label>${label}</label><input data-g="${f}" ${o.type?`type="${o.type}"`:''} ${o.step?`step="${o.step}" inputmode="decimal"`:''} value="${esc(v)}" placeholder="${esc(o.ph||'')}"></div>`}
function renderGeral(){
  const c=geralById(S.openGeral);if(!c){closeModal();return}
  const f=funilOf(c);const vis=[...(c.visits||[])].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const fcls=[...S.clients].sort((a,b)=>a.name.localeCompare(b.name));
  const vby=[...MEMBERS];if(c.visitedBy&&FORMER[c.visitedBy])vby.push(FORMER[c.visitedBy]);
  mroot.innerHTML=`<div class="bd" data-a="bd"><div class="sheet" id="g-sheet">
   <div class="sh-top"><h2>Ficha do cliente</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <input class="ttl" data-g="name" value="${esc(c.name)}" style="font-size:22px;margin-bottom:6px">
   <div class="tmeta" style="margin-bottom:14px">${GSTAT[c.status]?stChip(c.status):''}${f?`<span class="chip cl">No funil: ${esc(ST[f.stage]?.name||ARCH[f.stage]||'')}</span>`:''}${c.firstVisit?`<span class="chip">Cliente desde ${fmtD(c.firstVisit)}</span>`:''}</div>
   <div class="fld"><label>O que já realizamos</label><div class="seg">${Object.entries(GSERV).map(([k,n])=>`<button data-a="gsvc" data-id="${k}" class="${(c.delivered||[]).includes(k)?'on':''}">${(c.delivered||[]).includes(k)?'✓ ':''}${n}</button>`).join('')}</div>
    <p class="note">Toque para marcar ou desmarcar. Fica salvo na hora.</p></div>
   <div class="divider"></div>
   <div class="sech">Primeira visita</div>
   <div class="row2">${gfld('Data','firstVisit',c,{type:'date'})}<div class="fld"><label>Quem visitou</label><select data-g="visitedBy"><option value="">—</option>${vby.map(m=>`<option value="${m.id}" ${c.visitedBy===m.id?'selected':''}>${esc(m.name)}${FORMER[m.id]?' (saiu)':''}</option>`).join('')}</select></div></div>
   <div class="sech">Google na 1ª visita</div>
   <div class="row2">${gfld('Nota (0 a 5)','googleRating0',c,{step:'0.1',ph:'Ex.: 4,7'})}${gfld('Nº de avaliações','googleReviews0',c,{ph:'Ex.: 74'})}</div>
   ${gfld('Medida em','googleDate0',c,{type:'date'})}
   <div class="sech">Google hoje <button class="btn gh sm" data-a="gtoday" style="margin-left:auto">Medir hoje</button></div>
   <div class="row2">${gfld('Nota (0 a 5)','googleRating',c,{step:'0.1',ph:'Ex.: 4,8'})}${gfld('Nº de avaliações','googleReviews',c,{ph:'Ex.: 90'})}</div>
   ${gfld('Medida em','googleDate',c,{type:'date'})}
   ${gDelta(c)?`<p class="note" style="margin-top:-6px">${gDelta(c)}</p>`:'<p class="note" style="margin-top:-6px">Abra o perfil do cliente no Google, copie a nota e o número de avaliações e toque em "Medir hoje" para comparar.</p>'}
   <div class="divider"></div>
   <div class="sech">Situação</div>
   <div class="row2"><div class="fld"><label>Andamento</label><select data-g="status"><option value="">—</option>${Object.entries(GSTAT).map(([k,s])=>`<option value="${k}" ${c.status===k?'selected':''}>${k}) ${s.n}</option>`).join('')}</select></div>
    <div class="fld"><label>Interesse (0 a 10)</label><input data-g="interest" type="number" min="0" max="10" value="${esc(c.interest||'')}"></div></div>
   <div class="row2">${gfld('Produto oferecido','offered',c,{ph:'Ex.: Cartão NFC'})}${gfld('Próximo contato','nextContact',c,{type:'date'})}</div>
   <div class="fld"><label>Ligação com o funil</label><div class="inl"><select data-g="funnelId"><option value="">— Não está no funil —</option>${fcls.map(x=>`<option value="${esc(x.id)}" ${c.funnelId===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>
    ${f?`<button class="btn gh" data-a="client" data-id="${esc(f.id)}">Abrir</button>`:`<button class="btn gh" data-a="gtofunil">Pôr no funil</button>`}</div></div>
   <div class="divider"></div>
   <div class="sech">Contato e endereço</div>
   <div class="row2">${gfld('Quem decide','contact',c,{ph:'Nome do dono ou gerente'})}${gfld('Telefone / WhatsApp','phone',c,{ph:'(71) 9…'})}</div>
   <div class="row2">${gfld('Categoria','category',c,{ph:'Ex.: Barbearia'})}${gfld('Bairro','neighborhood',c)}</div>
   <div class="row2">${gfld('Endereço','address',c)}${gfld('CEP','cep',c)}</div>
   <div class="fld"><label>Observações</label><textarea data-g="notes" rows="3" placeholder="O que foi combinado, detalhes do cliente…">${esc(c.notes||'')}</textarea></div>
   <div class="divider"></div>
   <div class="sech">Visitas registradas <span class="n">${vis.length}</span></div>
   ${vis.length?vis.map(v=>`<div class="vis"><div class="w"><b>${fmtD(v.date)||'Sem data'}</b>${v.by&&who(v.by)?`· ${esc(who(v.by).name)}`:''}${v.interest!==''&&v.interest!=null?`· interesse ${esc(v.interest)}/10`:''}${GSTAT[v.status]?`· ${v.status}) ${GSTAT[v.status].n}`:''}</div>${v.offered?`<div>Ofereceu: ${esc(v.offered)}</div>`:''}${v.objection&&v.objection!=='Nenhuma'?`<div>Objeção: ${esc(v.objection)}</div>`:''}${v.notes&&v.notes!=='Nenhuma'?`<div class="muted">${esc(v.notes)}</div>`:''}</div>`).join(''):'<div class="empty">Nenhuma visita colada do Instinct ainda.</div>'}
   <div class="foot"><button class="btn dg" data-a="gdel">${S._gdel?'Confirmar: apagar da lista':'Apagar da lista'}</button><button class="btn gh" data-a="ginstinct">⇣ Colar visita do Instinct</button></div>
  </div></div>`;
}
let gsaveT;
function geralField(f,el,now){
  const c=geralById(S.openGeral);if(!c)return;let v=el.value;
  if(f==='googleRating0'||f==='googleRating')v=v.replace(',','.');
  clearTimeout(gsaveT);
  const run=()=>{if(f==='name'&&!v.trim())return;if((c[f]||'')===v)return;updDoc('geral/'+c.id,{[f]:f==='name'?v.trim():v})};
  if(now)run();else gsaveT=setTimeout(run,700);
}
mroot.addEventListener('input',e=>{const f=e.target.dataset.g;if(f&&S.openGeral)geralField(f,e.target)});
mroot.addEventListener('change',e=>{const f=e.target.dataset.g;if(f&&S.openGeral){geralField(f,e.target,true);if(f==='funnelId'||f==='status')setTimeout(renderGeral,30)}});
function gDefaults(){return{name:'',category:'',neighborhood:'',address:'',cep:'',phone:'',contact:'',firstVisit:'',visitedBy:'',googleRating0:'',googleReviews0:'',googleDate0:'',googleRating:'',googleReviews:'',googleDate:'',interest:'',status:'',offered:'',delivered:[],lastVisit:'',nextContact:'',funnelId:'',visits:[],notes:'',createdBy:S.me,createdAt:iso()}}
async function newGeral(p){const id=newId();const ok=await setDoc('geral/'+id,{...gDefaults(),...p});return ok?id:null}
function openNewGeral(){
  openModal(`<div class="sh-top"><h2>Novo cliente na lista geral</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <form data-form="newg"><div class="fld"><label>Nome do cliente</label><input name="n" placeholder="Ex.: Barbearia do Portuga" maxlength="80" required></div>
   <p class="note">Entra só na lista geral. Depois você completa a ficha (1ª visita, nota do Google, serviços) e, se quiser, põe no funil.</p>
   <div class="foot"><span></span><button class="btn pri" type="submit">Adicionar</button></div></form>`,true);
  setTimeout(()=>mroot.querySelector('input').focus(),50);
}

/* ---------- conexão com o Instinct (colar o REGISTRO DE VISITA) ---------- */
const IMAP={'nome da loja':'loja','nome do cliente':'cliente','whatsapp':'whats','data inicial':'data','origem':'origem','produto oferecido':'produto','com quem falei':'falei','quem visitou':'quem','andamento':'andamento','nota de interesse':'nota','motivo/objecao':'objecao','motivo / objecao':'objecao','autorizou whatsapp':'autorizou','data para retomar o contato':'retomar','observacoes':'obs'};
function parseDateBR(s){
  s=norm(s).trim();const t=TODAY();if(!s)return'';
  if(s.startsWith('hoje'))return t;if(s.startsWith('ontem'))return addDays(t,-1);if(s.startsWith('amanha'))return addDays(t,1);
  const m=s.match(/(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/);if(!m)return'';
  let y=m[3]?+m[3]:+t.slice(0,4);if(y<100)y+=2000;return`${y}-${pad2(+m[2])}-${pad2(+m[1])}`;
}
function parseInstinct(txt){
  const r={};
  for(const line of String(txt||'').split(/\r?\n/)){
    const m=line.replace(/^[\s*_•-]+/,'').match(/^([^:]{3,40}):\s*(.*)$/);if(!m)continue;
    const k=IMAP[norm(m[1]).replace(/[*_]/g,'').trim()];if(k&&r[k]===undefined)r[k]=m[2].replace(/[*_]/g,'').trim();
  }
  if(!r.loja)return null;
  const a=(r.andamento||'').match(/^\s*([A-H])\b/i);
  const n=(r.nota||'').match(/(\d{1,2})/);
  const w=(r.whats||'').replace(/[^\d()+\s-]/g,'').trim();
  const by=MEMBERS.find(x=>norm(r.quem||'').includes(norm(x.name)));
  const prod=norm(r.produto||'');
  const sv=[['nfc',/nfc|cartao|placa/],['google',/google/],['trafego',/trafego/],['instagram',/instagram/],['site',/site/],['ia',/\bia\b|automacao/]].filter(([,re])=>re.test(prod)).map(([k])=>k);
  return{name:r.loja,contact:/nao sei/.test(norm(r.cliente))?'':(r.cliente||''),phone:/\d{8}/.test(w.replace(/\D/g,''))?w:'',date:parseDateBR(r.data||'')||TODAY(),
    by:by?by.id:'',status:a?a[1].toUpperCase():(/balcao|sem conversa/.test(norm(r.andamento||r.nota||''))?'H':''),interest:n?String(Math.min(10,+n[1])):'',
    offered:r.produto||'',objection:r.objecao||'',notes:r.obs||'',origin:r.origem||'',next:parseDateBR(r.retomar||''),sv};
}
function gMatch(name){const n=norm(name).replace(/[^a-z0-9]/g,'');if(!n)return null;return S.geral.find(c=>{const x=norm(c.name).replace(/[^a-z0-9]/g,'');return x===n||(n.length>=5&&(x.startsWith(n)||n.startsWith(x)))})||null}
function openInstinct(){S.imp={txt:'',p:null,target:S.openGeral||''};S.openGeral=null;renderInstinct()}
function renderInstinct(){
  const st=S.imp;const p=st.p;
  const sorted=[...S.geral].sort((a,b)=>a.name.localeCompare(b.name));
  openModal(`<div class="sh-top"><h2>Colar do Instinct</h2><button class="x" data-a="close">${ICON.x}</button></div>
   <div class="how" style="margin-bottom:12px"><div><i>1</i><span>No WhatsApp, segure a resposta final do Instinct (a que começa com <b>REGISTRO DE VISITA</b>) e toque em <b>Copiar</b>.</span></div><div><i>2</i><span>Cole no campo abaixo e toque em <b>Ler registro</b>. Confira e salve.</span></div></div>
   <div class="fld"><textarea id="imp-txt" rows="7" placeholder="REGISTRO DE VISITA&#10;Nome da loja: …&#10;Nome do cliente: …">${esc(st.txt)}</textarea></div>
   <button class="btn gh" data-a="iread">Ler registro</button>
   ${st.err?`<p class="note" style="color:var(--red)">${esc(st.err)}</p>`:''}
   ${p?`<dl class="prev"><dt>Loja</dt><dd>${esc(p.name)}</dd><dt>Data da visita</dt><dd>${fmtD(p.date)}</dd>${p.contact?`<dt>Quem decide</dt><dd>${esc(p.contact)}</dd>`:''}${p.phone?`<dt>WhatsApp</dt><dd>${esc(p.phone)}</dd>`:''}${p.by?`<dt>Quem visitou</dt><dd>${esc(M[p.by].name)}</dd>`:''}<dt>Interesse</dt><dd>${p.interest?p.interest+'/10':'—'}</dd><dt>Andamento</dt><dd>${GSTAT[p.status]?p.status+') '+GSTAT[p.status].n:'—'}</dd>${p.offered?`<dt>Produto</dt><dd>${esc(p.offered)}</dd>`:''}${p.next?`<dt>Retomar em</dt><dd>${fmtD(p.next)}</dd>`:''}</dl>
    <div class="fld"><label>Salvar em qual cliente?</label><select id="imp-target"><option value="">➕ Criar cliente novo: ${esc(p.name)}</option>${sorted.map(c=>`<option value="${esc(c.id)}" ${st.target===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>
    <p class="note">${st.target?'<span class="ok">✓ Achei esse cliente na lista.</span> A visita entra no histórico dele e os dados novos são atualizados.':'Não achei esse nome na lista, então vai ser criado um cliente novo. Se ele já existir com outro nome, escolha acima.'}</p></div>
    <div class="foot"><button class="btn gh" data-a="close">Cancelar</button><button class="btn pri" data-a="isave">Salvar visita</button></div>`:''}`,true);
}
async function saveInstinct(){
  const p=S.imp&&S.imp.p;if(!p)return;const tid=($('#imp-target')||{}).value||'';
  const visit={date:p.date,by:p.by,interest:p.interest,status:p.status,offered:p.offered,objection:p.objection,origin:p.origin,notes:p.notes,at:iso()};
  const add=p.status==='A'?p.sv:[];
  let id=tid;
  if(tid){
    const c=geralById(tid);if(!c)return;
    const upd={visits:[...(c.visits||[]),visit],lastVisit:!c.lastVisit||p.date>c.lastVisit?p.date:c.lastVisit};
    if(!c.firstVisit||p.date<c.firstVisit){upd.firstVisit=p.date;if(p.by)upd.visitedBy=p.by}
    if(p.contact)upd.contact=p.contact;if(p.phone)upd.phone=p.phone;if(p.status)upd.status=p.status;if(p.interest)upd.interest=p.interest;if(p.offered)upd.offered=p.offered;if(p.next)upd.nextContact=p.next;
    if(add.length)upd.delivered=[...new Set([...(c.delivered||[]),...add])];
    if(!await updDoc('geral/'+tid,upd))return;
  }else{
    id=await newGeral({name:p.name,contact:p.contact,phone:p.phone,firstVisit:p.date,visitedBy:p.by,lastVisit:p.date,status:p.status,interest:p.interest,offered:p.offered,nextContact:p.next,delivered:add,visits:[visit]});
    if(!id)return;
  }
  toast(tid?'Visita salva na ficha do cliente':'Cliente novo criado com a visita');
  S.imp=null;S.openGeral=id;S._gdel=false;renderGeral();
}

/* ============ RECORRÊNCIA MENSAL ============ */
let recRunning=false,recDoneFor='';
async function ensureRec(c){
  if(S.readOnly||c.stage!=='acompanhamento')return;
  const t=TODAY(),ym=t.slice(0,7),[y,m]=ym.split('-').map(Number);
  const last=ds(new Date(y,m,0)),mn=MONTHS[m-1];
  const items=[...(c.services||[]).filter(s=>SERVICES[s]).map(s=>({k:s,title:`${SERVICES[s].name} do mês — ${c.name} (${mn})`,owner:SERVICES[s].owner,due:last,area:SERVICES[s].name})),
               {k:'cobranca',title:`Cobrança mensal — ${c.name} (${mn})`,owner:'joao',due:`${ym}-10`,area:'Cobrança'}];
  for(const it of items){
    const id=`rec_${c.id}_${it.k}_${ym.replace('-','')}`;
    if(S.tasks.some(x=>x.id===id))continue;
    const data={...taskDefaults(),title:it.title,owner:it.owner,clientId:c.id,stage:'acompanhamento',due:it.due<t?t:it.due,area:it.area,recurring:'mensal'};
    localApply('tasks',id,data,'set');S.wseq++;S.pending++;
    try{await call('setIfMissing','tasks',id,data)}catch(e){console.warn(e)}finally{S.pending--}
  }
}
async function maybeRecurring(){
  const ym=TODAY().slice(0,7);
  if(recRunning||recDoneFor===ym||!S.me||!S.fresh.tasks||!S.fresh.clients||S.readOnly)return;
  recRunning=true;
  try{for(const c of S.clients.filter(c=>c.stage==='acompanhamento'))await ensureRec(c);recDoneFor=ym}finally{recRunning=false}
}

/* ============ NOTIFICAÇÕES (OneSignal) ============ */
let OS=null,osLoading=null;
function pushState(){
  if(!CFG.ONESIGNAL_APP_ID)return'off';
  if(isIOS()&&!isStandalone())return'install';
  if(!('Notification' in window))return isIOS()?'install':'unsupported';
  if(Notification.permission==='denied')return'denied';
  if(Notification.permission==='granted'&&lsGet('nexus_push')==='1')return'on';
  return'ask';
}
function loadOneSignal(){
  if(osLoading)return osLoading;
  osLoading=new Promise(res=>{
    window.OneSignalDeferred=window.OneSignalDeferred||[];
    const s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.defer=true;document.head.appendChild(s);
    const base=location.pathname.replace(/[^/]*$/,'');
    OneSignalDeferred.push(async function(os){
      try{await os.init({appId:CFG.ONESIGNAL_APP_ID,serviceWorkerPath:base.replace(/^\//,'')+'OneSignalSDKWorker.js',serviceWorkerParam:{scope:base},allowLocalhostAsSecureOrigin:true,notifyButton:{enable:false},promptOptions:{slidedown:{prompts:[]}}});OS=os;
        if(S.me)await os.login(S.me);
      }catch(e){console.warn('OneSignal',e)}
      res(OS);
    });
  });
  return osLoading;
}
function initPush(){if(CFG.ONESIGNAL_APP_ID&&!(isIOS()&&!isStandalone()))loadOneSignal()}
async function enablePush(){
  const os=await loadOneSignal();if(!os){toast('Não consegui ligar as notificações agora.');return}
  try{
    await os.login(S.me);
    const ok=await os.Notifications.requestPermission();
    if(Notification.permission!=='granted'){toast('Permissão negada. Dá para liberar em Ajustes > Notificações > Nexus.');renderPush();return}
    try{await os.User.PushSubscription.optIn()}catch(e){}
    lsSet('nexus_push','1');
    setTimeout(async()=>{try{await call('testPush');toast('Pronto! Mandei uma notificação de teste.')}catch(e){toast('Ligado. (Teste: '+e.message+')')}},2500);
  }catch(e){toast('Erro: '+e.message)}
  renderPush();rerenderSoft();
}
function renderPush(){
  const st=pushState();
  const steps=`<div class="steps">
    <div><i>1</i><span>Abra este link no <b>Safari</b> do iPhone (não funciona pelo Chrome nem pelo navegador do WhatsApp).</span></div>
    <div><i>2</i><span>Toque no botão <b>Compartilhar</b> ${ICON.share} na barra de baixo.</span></div>
    <div><i>3</i><span>Role e toque em <b>Adicionar à Tela de Início</b>, depois em <b>Adicionar</b>.</span></div>
    <div><i>4</i><span>Feche o Safari e abra a Nexus <b>pelo ícone novo</b> na tela. Entre com seu PIN e toque em <b>Ativar notificações</b>.</span></div></div>`;
  const body={
    off:'<p class="muted">As notificações ainda estão sendo configuradas. Assim que estiver tudo pronto, este botão passa a funcionar.</p>',
    install:`<p class="muted" style="margin-bottom:6px">No iPhone, as notificações só funcionam com o app instalado na tela de início. Leva 20 segundos:</p>${steps}`,
    unsupported:'<p class="muted">Este navegador não aceita notificações. No iPhone, use o Safari e instale na tela de início.</p>',
    denied:'<p class="muted">As notificações foram bloqueadas. Para liberar: <b>Ajustes</b> do iPhone → <b>Notificações</b> → <b>Nexus</b> → ligar <b>Permitir Notificações</b>. Depois volte aqui.</p>',
    ask:`<p class="muted" style="margin-bottom:14px">Você vai receber: tarefa nova passada pra você, tarefa vencendo (resumo às 8h e lembrete às 15h), tarefa atrasada, cliente que chegou na sua etapa, cliente fechado, meta batida e comentários. Silêncio das 22h às 7h.</p><button class="btn pri" data-a="pushon" style="width:100%">${ICON.bell}Ativar notificações</button>`,
    on:`<p class="muted" style="margin-bottom:14px">✓ Notificações ligadas neste celular. Silêncio das 22h às 7h (o que chegar nesse horário aparece às 7h).</p><button class="btn gh" data-a="pushtest" style="width:100%">Mandar notificação de teste</button>`,
  }[st];
  openModal(`<div class="sh-top"><h2>Notificações</h2><button class="x" data-a="close">${ICON.x}</button></div>${body}`,true);
}

/* ============ EVENTS ============ */
const A={
  pick:id=>{pinState={id,v:''};renderPin()},
  pk:id=>pinKey(id),
  pdel:()=>{if(pinState){pinState.v=pinState.v.slice(0,-1);renderPin()}},
  pback:()=>renderLogin(),
  logout:()=>logout(),
  nav:id=>{S.view=id;try{history.replaceState(null,'','#'+id)}catch(e){location.hash=id}closeModal();rerender();window.scrollTo(0,0)},
  gocal:id=>{S.calSel=id;S.cal=id.slice(0,7);A.nav('agenda')},
  calday:id=>{S.calSel=id;rerender()},
  calnav:id=>{const n=+id;if(n===0){S.cal=TODAY().slice(0,7);S.calSel=TODAY()}else{const[y,m]=S.cal.split('-').map(Number);const d=new Date(y,m-1+n,1);S.cal=`${d.getFullYear()}-${pad2(d.getMonth()+1)}`}rerender()},
  toggle:async id=>{const t=S.tasks.find(x=>x.id===id);if(!t)return;const done=!t.done;await updDoc('tasks/'+id,{done,completedAt:done?iso():''});if(done){toast('Feito ✓');autoReceipt(t)}},
  open:id=>{const keep=S.openClient;openTask(id);S.openClient=keep},
  bd:(id,el,e)=>{if(e.target!==el)return;A.close()},
  close:()=>{if(S.draft&&S.openClient){S.draft=null;renderClient()}else closeModal()},
  mdone:()=>{S.draft.done=!S.draft.done;renderTask()},
  prio:id=>{S.draft.priority=id;renderTask()},
  share:id=>{const s=new Set(S.draft.shared||[]);s.has(id)?s.delete(id):s.add(id);S.draft.shared=[...s];renderTask()},
  ckt:id=>{const c=S.draft.checklist[+id];c.done=!c.done;renderTask()},
  ckrm:id=>{S.draft.checklist.splice(+id,1);renderTask()},
  tsave:()=>saveTask(),
  tdel:async()=>{const d=S.draft;if(!d._del){d._del=true;renderTask();return}if(await delDoc('tasks/'+d.id)){toast('Tarefa excluída');A.close()}},
  client:id=>{S.openGeral=null;S.imp=null;S.flow=null;S.openClient=id;S.draft=null;S._cdel=false;renderClient()},
  gopen:id=>{S.openClient=null;S.draft=null;S.imp=null;S.openGeral=id;S._gdel=false;renderGeral()},
  gnew:()=>openNewGeral(),
  gsort:id=>{if(S.gs===id)S.gd=-(S.gd||1);else{S.gs=id;S.gd=['googleRating0','googleRating','interest','delivered'].includes(id)?-1:1}rerender()},
  gf:id=>{S.gf=id;rerender()},
  gsvc:async id=>{const c=geralById(S.openGeral);if(!c)return;const s=new Set(c.delivered||[]);s.has(id)?s.delete(id):s.add(id);await updDoc('geral/'+c.id,{delivered:[...s]});renderGeral()},
  gtoday:async()=>{const c=geralById(S.openGeral);if(!c)return;await updDoc('geral/'+c.id,{googleDate:TODAY()});renderGeral();toast('Agora preencha a nota e as avaliações de hoje')},
  gtofunil:async()=>{const c=geralById(S.openGeral);if(!c)return;const gid=c.id;const id=await newClient(c.name);if(id){S.openGeral=gid;renderGeral()}},
  gdel:async()=>{const c=geralById(S.openGeral);if(!c)return;if(!S._gdel){S._gdel=true;renderGeral();return}S._gdel=false;if(await delDoc('geral/'+c.id)){toast('Cliente tirado da lista geral');closeModal()}},
  ginstinct:()=>openInstinct(),
  iread:()=>{const t=($('#imp-txt')||{}).value||'';S.imp.txt=t;const p=parseInstinct(t);if(!p){S.imp.p=null;S.imp.err='Não achei o "Nome da loja:". Copie o bloco inteiro que começa com REGISTRO DE VISITA.'}else{S.imp.err='';S.imp.p=p;const m=S.imp.target?geralById(S.imp.target):gMatch(p.name);S.imp.target=m?m.id:''}renderInstinct()},
  isave:()=>saveInstinct(),
  newclient:()=>openNewClient(),
  move:id=>moveClient(id),
  svc:async id=>{const c=clientById(S.openClient);if(!c)return;const s=new Set(c.services||[]);s.has(id)?s.delete(id):s.add(id);const services=[...s];if(await updDoc('clients/'+c.id,{services}))await ensureRec({...c,services})},
  prod:async id=>{const c=clientById(S.openClient);if(!c)return;const s=new Set(c.products||[]);s.has(id)?s.delete(id):s.add(id);await updDoc('clients/'+c.id,{products:[...s]})},
  fprod:id=>{const s=new Set(S.flow.products);s.has(id)?s.delete(id):s.add(id);S.flow.products=[...s];document.querySelectorAll('[data-a=fprod]').forEach(b=>b.classList.toggle('on',s.has(b.dataset.id)))},
  flowback:()=>{const id=S.flow&&S.flow.id;S.flow=null;if(id){S.openClient=id;renderClient()}else closeModal()},
  flowskip:async()=>{const f=S.flow;S.flow=null;S.openClient=f.id;renderClient();await moveClient(f.to,{})},
  cdel:async()=>{const c=clientById(S.openClient);if(!c)return;if(!S._cdel){S._cdel=true;renderClient();return}S._cdel=false;if(await delDoc('clients/'+c.id)){toast('Cliente apagado');closeModal()}},
  arch:()=>{S.showArch=!S.showArch;rerender()},
  resetpin:async id=>{try{await call('resetPin',id);S.pinSet=S.pinSet.filter(x=>x!==id);rerender();toast(`PIN de ${M[id].name} apagado. Ele cria um novo no próximo acesso.`)}catch(e){toast(e.message)}},
  ptab:id=>{S.ptab=id;if(S.view!=='painel'){A.nav('painel')}else rerender()},
  pym:id=>{S.pym=ymAdd(S.pym||ymNow(),+id);rerender()},
  goals:()=>openGoals(),
  mnew:id=>{S._mdel=false;openMoney(null,id)},
  medit:id=>{S._mdel=false;openMoney(id)},
  mtype:id=>{const f=mroot.querySelector('[data-form=money]');const keep={amount:f.amount.value,date:f.date.value,desc:f.desc.value,clientId:f.clientId.value};const was=S.mdraft;openMoney(null,id);const g=mroot.querySelector('[data-form=money]');Object.entries(keep).forEach(([k,v])=>g[k].value=v);if(was&&was.id)S.mdraft.id=was.id},
  mdel:async()=>{const d=S.mdraft;if(!d||!d.id)return;if(!S._mdel){S._mdel=true;openMoney(d.id);return}if(await delDoc('money/'+d.id)){toast('Lançamento excluído');closeModal()}},
  push:()=>renderPush(),
  pushon:()=>enablePush(),
  pushtest:async()=>{try{await call('testPush');toast('Enviado. Deve chegar em alguns segundos.')}catch(e){toast(e.message)}},
  pushhide:()=>{lsSet('nexus_pushhide',TODAY());rerender()},
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=A[el.dataset.a];if(!a)return;
  if(el.dataset.a!=='bd'){e.preventDefault();e.stopPropagation()}a(el.dataset.id,el,e)});
document.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target;
  if(f.id==='qa-form'){const inp=$('#qa');const p=parseQuick(inp.value);if(!p.title){toast('Escreva o que precisa ser feito');return}
    inp.value='';const id=await newTask(p);if(id)toast(p.owner!==S.me?`Tarefa enviada pra ${M[p.owner].name}`:p.general?'Tarefa geral criada':'Tarefa criada');return}
  const k=f.dataset.form;
  if(k==='money'){const d=S.mdraft;const amt=num(f.amount.value);if(!amt||amt<=0){toast('Coloque um valor');return}
    const data={date:f.date.value||TODAY(),type:d.type,amount:String(amt),desc:f.desc.value.trim(),clientId:f.clientId.value,category:f.category.value,createdBy:d.createdBy||S.me,createdAt:d.createdAt||iso()};
    if(await setDoc('money/'+(d.id||newId()),data)){toast(d.type==='receita'?`Entrada de ${brl(amt)} lançada`:`Saída de ${brl(amt)} lançada`);closeModal()}return}
  if(k==='goals'){const ym=S.pym||ymNow();const g={};['revenue','mrr','newClients','visits','nfc'].forEach(n=>{const v=num(f[n].value);g[n]=v==null?'':String(v)});g.notes=f.notes.value.trim();
    if(await setDoc('goals/'+ym,g)){toast('Metas salvas');closeModal()}return}
  if(k==='close'){const fl=S.flow;const one=num(f.oneTime.value),mon=num(f.monthly.value);if(!one&&!mon){toast('Coloque pelo menos um valor');return}
    const extra={products:fl.products,oneTime:one?String(one):'',monthly:mon?String(mon):'',closedAt:f.closedAt.value||TODAY()};
    S.flow=null;S.openClient=fl.id;renderClient();await moveClient('fechado',extra);return}
  if(k==='pay'){const fl=S.flow;const amt=num(f.amount.value);if(!amt){toast('Coloque o valor');return}const c=clientById(fl.id);
    S.flow=null;S.openClient=fl.id;renderClient();
    await setDoc('money/'+newId(),{date:f.date.value||TODAY(),type:'receita',amount:String(amt),desc:`Pagamento ${c.name}`,clientId:c.id,category:'Cliente — avulso',createdBy:S.me,createdAt:iso()});
    await moveClient(fl.to,{});return}
  const inp=f.querySelector('input');const v=(inp&&inp.value||'').trim();if(!v)return;
  if(k==='ck'){S.draft.checklist=[...(S.draft.checklist||[]),{t:v,done:false}];renderTask();setTimeout(()=>{const i=mroot.querySelector('[data-form=ck] input');i&&i.focus()},30);return}
  if(k==='cm'){const c={by:S.me,text:v,at:iso()};S.draft.comments=[...(S.draft.comments||[]),c];if(S.draft.id){const t=S.tasks.find(x=>x.id===S.draft.id);await updDoc('tasks/'+S.draft.id,{comments:[...((t&&t.comments)||[]),c]})}renderTask();return}
  if(k==='newcl'){const id=await newClient(v);if(id){S.openClient=id;S.draft=null;renderClient()}return}
  if(k==='newg'){const id=await newGeral({name:v});if(id){S.openGeral=id;S._gdel=false;renderGeral()}return}
  inp.value='';
  if(k==='addgen'){const p=parseQuick(v);await newTask({...p,general:true,owner:p.owner===S.me&&!/@/.test(v)?'':p.owner});toast('Tarefa geral criada');return}
  if(k==='addday'){const p=parseQuick(v);await newTask({...p,due:p.due||S.calSel});toast('Tarefa criada');return}
  if(k==='addcl'){const p=parseQuick(v);await newTask({...p,clientId:S.openClient,stage:clientById(S.openClient)?.stage||''});toast('Tarefa criada');return}
});
init();
