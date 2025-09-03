const hostInput = document.getElementById('host');
const statusEl  = document.getElementById('status');
const curEl     = document.getElementById('cur');
const br        = document.getElementById('br');
const bval      = document.getElementById('bval');

function getBase(){
  let h = hostInput.value.trim();
  if(!h){ return null; }
  if(!h.startsWith('http')) h = 'http://' + h;
  return h;
}
function saveHost(){
  localStorage.setItem('steppa_host', hostInput.value.trim());
  ping();
}
function loadHost(){
  const h = localStorage.getItem('steppa_host') || '';
  hostInput.value = h;
}
async function fetchJSON(url){
  const r = await fetch(url, {cache:'no-store'});
  if(!r.ok) throw new Error('HTTP '+r.status);
  return await r.json();
}
async function ping(){
  const base = getBase();
  if(!base){ statusEl.textContent='Нет адреса'; statusEl.className='state'; return; }
  try{
    const j = await fetchJSON(base + '/api/state');
    statusEl.textContent = 'Онлайн (' + j.ip + ')';
    statusEl.className = 'state ok';
    curEl.textContent = j.state + ' (' + j.brightness + ')';
    br.value = j.brightness; bval.textContent = j.brightness;
  }catch(e){
    statusEl.textContent = 'Недоступен';
    statusEl.className = 'state bad';
  }
}
async function cmd(path){
  const base = getBase();
  if(!base) return;
  try{
    await fetch(base + path, {cache:'no-store'});
    setTimeout(ping, 200);
  }catch(e){}
}

document.getElementById('save').onclick = saveHost;
document.getElementById('test').onclick = ping;
document.getElementById('onBtn').onclick  = ()=>cmd('/api/on');
document.getElementById('offBtn').onclick = ()=>cmd('/api/off');
document.getElementById('night').onclick  = ()=>cmd('/api/night');
document.getElementById('setBr').onclick  = ()=>cmd('/api/brightness?b='+br.value);
br.oninput = ()=>{ bval.textContent = br.value; };

loadHost();
ping();

// PWA install
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('sw.js');
  });
}
