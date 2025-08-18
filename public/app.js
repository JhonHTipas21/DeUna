const API = '/api';
let TOKEN = '';

async function jget(path){ return fetch(API+path, { headers: auth() }).then(r=>r.json()); }
async function jpost(path, body){
  return fetch(API+path, { method:'POST', headers:{ 'Content-Type':'application/json', ...auth() }, body: JSON.stringify(body) }).then(r=>r.json());
}
async function jpatch(path, body){
  return fetch(API+path, { method:'PATCH', headers:{ 'Content-Type':'application/json', ...auth() }, body: JSON.stringify(body) }).then(r=>r.json());
}
function auth(){ return TOKEN ? { Authorization: 'Bearer '+TOKEN } : {}; }

async function loadInfo(){
  const [mision, vision, og, oe, met, fases] = await Promise.all([
    jget('/info/mision'), jget('/info/vision'), jget('/info/objetivo-general'),
    jget('/info/objetivos-especificos'), jget('/plan/metodologia'), jget('/plan/fases'),
  ]);
  document.getElementById('info').innerHTML = `
    <h2>Contexto del Proyecto</h2>
    <p><b>Misión:</b> ${mision.mision}</p>
    <p><b>Visión:</b> ${vision.vision}</p>
    <p><b>Objetivo general:</b> ${og.objetivoGeneral}</p>
    <p><b>Objetivos específicos:</b>
      <ul>${oe.objetivosEspecificos.map(x=>`<li>${x}</li>`).join('')}</ul>
    </p>
    <p><b>Metodología:</b> ${met.metodologia.marco} — ${met.metodologia.sprints}, ${met.metodologia.gestion}, ${met.metodologia.ceremonias}</p>
    <p><b>Fases:</b>
      <ol>${fases.fases.map(f=>`<li><b>${f.nombre} (${f.semanas})</b>: ${f.items.join(' • ')}</li>`).join('')}</ol>
    </p>`;
}

async function register(){
  const dto = {
    name: val('r_name'), email: val('r_email'),
    password: val('r_pass'), role: val('r_role'),
  };
  const res = await jpost('/auth/register', dto);
  setToken(res.access_token);
}
async function login(){
  const res = await jpost('/auth/login', { email: val('l_email'), password: val('l_pass') });
  setToken(res.access_token);
}
function setToken(t){
  TOKEN = t || '';
  document.getElementById('token').textContent = TOKEN ? TOKEN.slice(0,30)+'...' : '—';
}

async function createService(){
  const dto = {
    title: val('s_title'), description: val('s_desc'),
    category: val('s_cat'), price: Number(val('s_price')),
    location: val('s_loc'),
  };
  const res = await jpost('/services', dto);
  alert('Publicado: '+(res.id || JSON.stringify(res)));
  loadServices();
}
async function loadServices(){
  const cat = val('f_cat');
  const data = await jget('/services'+(cat?`?category=${encodeURIComponent(cat)}`:''));
  const ul = document.getElementById('services');
  ul.innerHTML = data.map(s=>`<li>
    <b>${s.title}</b> — ${s.category} — $${s.price} — ${s.location||'N/A'}
    <small><code>serviceId: ${s.id}</code>, <code>providerId: ${s.ownerId}</code></small>
  </li>`).join('');
}

async function createRequest(){
  const dto = { serviceId: val('rq_serviceId'), providerId: val('rq_providerId') };
  const res = await jpost('/requests', dto);
  alert('Solicitud creada: '+(res.id || JSON.stringify(res)));
  mine();
}
async function acceptRequest(){
  const id = val('rq_acceptId');
  const res = await jpatch('/requests/'+id+'/accept', {});
  alert('Estado: '+(res.status||JSON.stringify(res)));
  mine();
}
async function mine(){
  const data = await jget('/requests/mine');
  const ul = document.getElementById('requests');
  ul.innerHTML = data.map(r=>`<li><b>${r.status}</b> — reqId: <code>${r.id}</code> — serviceId: <code>${r.serviceId}</code></li>`).join('');
}

function val(id){ return document.getElementById(id).value.trim(); }
loadInfo(); loadServices();
