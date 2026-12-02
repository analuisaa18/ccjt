import React,{useState}from'react';
import{Plus,Trash2,Upload,Save}from'lucide-react';

/* ===== Página Programação: componentes públicos e gerenciador administrativo ===== */

const ROW_CAP=0.6; // altura máxima de uma fileira = 60% da largura da área de imagens
const pad=n=>String(n).padStart(2,'0');
const num=(v,d)=>v===''||v==null||!Number.isFinite(Number(v))?d:Number(v);
const safeUrl=u=>/^https?:\/\//i.test(String(u||'').trim())?String(u).trim():'';

export const evImages=ev=>{
 const list=Array.isArray(ev?.images)?ev.images.filter(Boolean):[];
 return list.length?list:(ev?.image_url?[ev.image_url]:[]); // eventos antigos usam image_url
};
export function eventParts(ev){
 const d=ev?.event_date?new Date(ev.event_date):null;
 const valid=d&&!isNaN(d);
 // start_time null = evento antigo (usa a hora de event_date); '' = evento sem horário informado
 const start=ev?.start_time!=null?ev.start_time:(valid?`${pad(d.getHours())}:${pad(d.getMinutes())}`:'');
 return{date:valid?d:null,start,end:ev?.end_time||''};
}
const fmtTime=t=>{if(!t)return'';const[h,m]=String(t).split(':');return m&&m!=='00'?`${Number(h)}h${m}`:`${Number(h)}h`};
const timeLabel=(s,e)=>s&&e?`${fmtTime(s)} às ${fmtTime(e)}`:s?fmtTime(s):'';
const dateLabel=d=>d?`${d.toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'})} (${d.toLocaleDateString('pt-BR',{weekday:'long'})})`:'';
export const sortEvents=list=>[...(list||[])].sort((a,b)=>{
 const oa=num(a.display_order,0),ob=num(b.display_order,0);
 if(oa!==ob)return oa-ob;
 return (new Date(a.event_date).getTime()||0)-(new Date(b.event_date).getTime()||0);
});

/* ---------- Banner ---------- */
export function ProgramHero({title,cfg,preview}){
 const c=cfg||{};
 const style={
  '--hero-img':c.heroImage?`url("${c.heroImage}")`:'none',
  '--hp-d':`${num(c.heroDesktopX,50)}% ${num(c.heroDesktopY,50)}%`,'--hz-d':num(c.heroDesktopZoom,100)/100,'--hf-d':c.heroDesktopFit==='contain'?'contain':'cover',
  '--hp-m':`${num(c.heroMobileX,50)}% ${num(c.heroMobileY,50)}%`,'--hz-m':num(c.heroMobileZoom,100)/100,'--hf-m':c.heroMobileFit==='contain'?'contain':'cover'
 };
 const cls=`inner-hero program-hero-custom${preview?' prog-hero-preview'+(preview==='mobile'?' prog-hero-preview-m':''):''}`;
 return <section className={cls} style={style}><div className="hero-title">{title}</div></section>;
}

/* ---------- Galeria de imagens do evento (mesma lógica de proporção dos Projetos Especiais) ---------- */
function EventGallery({images,title}){
 const[ratios,setRatios]=useState({});
 const measure=(el,url)=>{if(el&&el.naturalWidth&&el.naturalHeight){const r=el.naturalWidth/el.naturalHeight;setRatios(p=>p[url]===r?p:{...p,[url]:r});}};
 const rows=[];for(let k=0;k<images.length;k+=2)rows.push(images.slice(k,k+2));
 return <div className="prog-gallery">{rows.map((row,r)=>{
  const sum=row.reduce((t,u)=>t+(ratios[u]||1.5),0);
  return <div className="prog-row" key={r} style={{maxWidth:`calc(${(sum*ROW_CAP*100).toFixed(3)}% + ${row.length-1} * var(--pg-gap))`}}>
   {row.map((url,k)=>{const g=((ratios[url]||1.5)*10).toFixed(3);return <figure className="prog-slot" key={`${url}-${k}`} style={{flex:`${g} ${g} 0%`}}>
    <img src={url} alt={`${title||'Evento'} — imagem ${r*2+k+1}`} ref={el=>measure(el,url)} onLoad={e=>measure(e.currentTarget,url)}/>
   </figure>})}
  </div>})}</div>;
}

/* ---------- Cartão de evento: modelo único para todos os eventos ---------- */
export function EventCard({ev}){
 const imgs=evImages(ev),{date,start,end}=eventParts(ev),time=timeLabel(start,end),link=safeUrl(ev.ticket_url);
 const ribbon=ev.title?<div className="prog-ribbon">{ev.title}</div>:null;
 const heading=[ev.title,ev.subtitle].filter(Boolean).join(' — ');
 const hasLeft=heading||ev.description||ev.additional_info;
 const hasRight=date||time||ev.location||ev.price||ev.ticket_info||link||ev.category;
 return <article className={`prog-event${imgs.length?'':' prog-event--noimg'}`}>
  {imgs.length>0?<div className="prog-media"><EventGallery images={imgs} title={ev.title}/>{ribbon}</div>:ribbon}
  {(hasLeft||hasRight)&&<div className="prog-copy">
   {hasLeft&&<div className="prog-copy-left">
    {heading&&<p><b>{heading}</b></p>}
    {ev.description&&<p>{ev.description}</p>}
    {ev.additional_info&&<p>{ev.additional_info}</p>}
   </div>}
   {hasRight&&<div className="prog-copy-right">
    {date&&<p><b>Data:</b> {dateLabel(date)}</p>}
    {time&&<p><b>Horário:</b> {time}</p>}
    {ev.location&&<p><b>Local:</b> {ev.location}</p>}
    {ev.price&&<p><b>Ingressos:</b> {ev.price}</p>}
    {ev.ticket_info&&<p>{ev.ticket_info}</p>}
    {link&&<p><a href={link} target="_blank" rel="noopener noreferrer">Comprar ingressos</a></p>}
    {ev.category&&<p><b>Categoria:</b> {ev.category}</p>}
   </div>}
  </div>}
 </article>;
}

/* ===================== PAINEL: Gerenciar Programação ===================== */
const ALLOWED=['image/jpeg','image/png','image/webp'];
const BUCKET='site-media';
const storagePath=url=>{const m='/site-media/';const i=String(url||'').indexOf(m);return i<0?null:decodeURIComponent(String(url).slice(i+m.length).split('?')[0]);};
const ownPath=url=>{const p=storagePath(url);return p&&p.startsWith('programacao/')?p:null;};
const emptyDraft={title:'',subtitle:'',category:'',description:'',additional_info:'',images:[],date:'',start_time:'',end_time:'',location:'Casa de Cultura',price:'',ticket_info:'',ticket_url:'',status:'draft'};
const localDate=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const toDraft=ev=>{const{date,start,end}=eventParts(ev);return{...emptyDraft,
 title:ev.title||'',subtitle:ev.subtitle||'',category:ev.category||'',description:ev.description||'',additional_info:ev.additional_info||'',
 images:evImages(ev),date:date?localDate(date):'',start_time:start||'',end_time:end||'',location:ev.location||'',price:ev.price||'',
 ticket_info:ev.ticket_info||'',ticket_url:ev.ticket_url||'',status:ev.status||'published'};};
const draftToEvent=d=>({...d,event_date:d.date?`${d.date}T${d.start_time||'12:00'}:00`:null,start_time:d.start_time||''});
const uid=()=>typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`;

export function ProgramAdmin({supabase,data,setData,updateAt,save,notify,allEvents,setAllEvents,setEvents,onBack}){
 const[sub,setSub]=useState('eventos');
 const[draft,setDraft]=useState(null); // null = lista; objeto = formulário aberto
 const[editingId,setEditingId]=useState(null);
 const[original,setOriginal]=useState([]);
 const[busy,setBusy]=useState(false);
 const[heroBusy,setHeroBusy]=useState(false);
 const prog=data.programacao||{};
 const events=sortEvents(allEvents);
 const published=ev=>(ev.status||'published')==='published';
 const syncPublic=list=>{setAllEvents(list);setEvents(sortEvents(list.filter(published)));};
 const upd=patch=>setDraft(d=>({...d,...patch}));

 async function uploadFile(file,prefix){
  if(!supabase)throw new Error('O Supabase não está configurado neste site.');
  if(!ALLOWED.includes(file.type))throw new Error(`“${file.name}”: formato não aceito. Use JPG, PNG ou WebP.`);
  if(file.size>10*1024*1024)throw new Error(`“${file.name}”: ultrapassa o limite de 10 MB.`);
  const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'')||'jpg';
  const key=`programacao/${prefix}${uid()}.${ext}`;
  const{error}=await supabase.storage.from(BUCKET).upload(key,file,{cacheControl:'3600',upsert:false,contentType:file.type});
  if(error)throw new Error(/row-level security|permission/i.test(error.message)?'O Supabase bloqueou o envio por falta de permissão. Confirme que sua conta é administradora (supabase/admin-migration.sql).':error.message);
  return supabase.storage.from(BUCKET).getPublicUrl(key).data.publicUrl;
 }
 async function addImages(files){
  const list=Array.from(files||[]);if(!list.length)return;
  setBusy(true);
  for(const f of list){
   try{const url=await uploadFile(f,'');setDraft(d=>({...d,images:[...d.images,url]}));}
   catch(e){notify(e.message);}
  }
  setBusy(false);
 }
 async function replaceImage(i,file){
  if(!file)return;setBusy(true);
  try{const url=await uploadFile(file,'');setDraft(d=>({...d,images:d.images.map((u,k)=>k===i?url:u)}));}
  catch(e){notify(e.message);}
  setBusy(false);
 }
 const moveImage=(i,dir)=>setDraft(d=>{const a=[...d.images],j=i+dir;if(j<0||j>=a.length)return d;[a[i],a[j]]=[a[j],a[i]];return{...d,images:a};});
 const removeImage=i=>setDraft(d=>({...d,images:d.images.filter((_,k)=>k!==i)}));

 function openNew(){setDraft({...emptyDraft});setEditingId(null);setOriginal([]);}
 function openEdit(ev){setDraft(toDraft(ev));setEditingId(ev.id);setOriginal(evImages(ev));window.scrollTo({top:0,behavior:'smooth'});}
 function closeForm(){setDraft(null);setEditingId(null);setOriginal([]);}

 async function saveEvent(status){
  if(!draft.title.trim()){notify('Informe o nome do evento.');return;}
  if(!draft.date){notify('Informe a data do evento.');return;}
  if(!supabase){notify('Supabase não está configurado.');return;}
  setBusy(true);
  const nextOrder=Math.max(0,...allEvents.map(e=>num(e.display_order,0)))+1;
  const payload={
   title:draft.title.trim(),subtitle:draft.subtitle.trim(),category:draft.category.trim(),description:draft.description,additional_info:draft.additional_info,
   images:draft.images,image_url:draft.images[0]||null,
   event_date:new Date(`${draft.date}T${draft.start_time||'12:00'}:00`).toISOString(),start_time:draft.start_time||'',end_time:draft.end_time||'',
   location:draft.location,price:draft.price,ticket_info:draft.ticket_info,ticket_url:draft.ticket_url.trim(),status
  };
  const res=editingId
   ?await supabase.from('events').update(payload).eq('id',editingId).select().single()
   :await supabase.from('events').insert({...payload,display_order:nextOrder}).select().single();
  setBusy(false);
  if(res.error){notify(/column|schema cache/i.test(res.error.message)?'O banco ainda não foi atualizado. Execute supabase/programacao-migration.sql no SQL Editor do Supabase.':'Erro ao salvar evento: '+res.error.message);return;}
  const removed=original.filter(u=>!draft.images.includes(u)).map(ownPath).filter(Boolean);
  if(removed.length)supabase.storage.from(BUCKET).remove(removed);
  syncPublic(editingId?allEvents.map(x=>x.id===editingId?res.data:x):[...allEvents,res.data]);
  notify(status==='published'?'Evento publicado na página Programação.':'Evento salvo como rascunho.');
  closeForm();
 }
 async function setStatus(ev,status){
  const{data:row,error}=await supabase.from('events').update({status}).eq('id',ev.id).select().single();
  if(error){notify('Erro ao alterar publicação: '+error.message);return;}
  syncPublic(allEvents.map(x=>x.id===ev.id?row:x));
  notify(status==='published'?'Evento publicado.':'Evento despublicado: saiu do site, mas continua aqui no painel.');
 }
 async function deleteEvent(ev){
  if(!window.confirm(`Excluir o evento “${ev.title}”? Esta ação não pode ser desfeita.`))return;
  const{error}=await supabase.from('events').delete().eq('id',ev.id);
  if(error){notify('Erro ao excluir evento: '+error.message);return;}
  const paths=evImages(ev).map(ownPath).filter(Boolean);
  if(paths.length)supabase.storage.from(BUCKET).remove(paths);
  syncPublic(allEvents.filter(x=>x.id!==ev.id));notify('Evento excluído.');
 }
 async function moveEvent(ev,dir){
  const list=sortEvents(allEvents),i=list.findIndex(x=>x.id===ev.id),j=i+dir;
  if(j<0||j>=list.length)return;
  [list[i],list[j]]=[list[j],list[i]];
  const next=list.map((x,k)=>({...x,display_order:k+1}));
  const results=await Promise.all(next.map(x=>supabase.from('events').update({display_order:x.display_order}).eq('id',x.id)));
  const fail=results.find(r=>r.error);
  if(fail){notify(/column|schema cache/i.test(fail.error.message)?'O banco ainda não foi atualizado. Execute supabase/programacao-migration.sql no SQL Editor do Supabase.':'Erro ao reordenar: '+fail.error.message);return;}
  syncPublic(next);
 }

 /* --- Banner --- */
 async function uploadBanner(file){
  if(!file)return;setHeroBusy(true);
  try{const url=await uploadFile(file,'banner-');updateAt(['programacao','heroImage'],url);notify('Imagem enviada. Confira a prévia e clique em “Salvar e publicar” para aplicar no site.');}
  catch(e){notify(e.message);}
  setHeroBusy(false);
 }
 async function deleteBanner(){
  if(!prog.heroImage)return;
  if(!window.confirm('Excluir a imagem atual do banner? O banner ficará sem imagem até você enviar outra.'))return;
  const next=JSON.parse(JSON.stringify(data));next.programacao.heroImage='';
  const{error}=await supabase.from('site_content').upsert({id:'main',content:next,updated_at:new Date().toISOString()});
  if(error){notify('Erro ao excluir a imagem: '+error.message);return;}
  const p=ownPath(prog.heroImage);if(p)supabase.storage.from(BUCKET).remove([p]);
  setData(next);notify('Imagem do banner excluída.');
 }
 const slider=(label,key,min,max,step,def,suffix='%')=><label className="cms-field prog-range"><span>{label} <output>{num(prog[key],def)}{suffix}</output></span><input type="range" min={min} max={max} step={step} value={num(prog[key],def)} onChange={e=>updateAt(['programacao',key],Number(e.target.value))}/></label>;
 const fit=key=><label className="cms-field"><span>Exibição da imagem</span><select value={prog[key]==='contain'?'contain':'cover'} onChange={e=>updateAt(['programacao',key],e.target.value)}><option value="cover">Preencher o banner (recorta as bordas, sem distorcer)</option><option value="contain">Mostrar a imagem inteira (pode sobrar espaço)</option></select></label>;

 const tabs=[['eventos','Eventos'],['banner','Banner Principal'],['info','Informações gerais']];
 return <>
  <div className="cms-top"><div><button className="cms-back" onClick={onBack}>← Visão geral</button><span className="eyebrow">CONTEÚDO</span><h1>Gerenciar Programação</h1><p>Eventos, banner e informações gerais da página Programação.</p></div></div>
  <div className="prog-admin-tabs">{tabs.map(([id,label])=><button type="button" key={id} className={sub===id?'selected':''} onClick={()=>setSub(id)}>{label}</button>)}</div>

  {sub==='eventos'&&!draft&&<section className="cms-block">
   <div className="wp-section-heading"><div><h2>Eventos cadastrados</h2><p>{events.length} evento(s) · {events.filter(published).length} publicado(s). A ordem abaixo é a ordem exibida no site.</p></div><button type="button" className="red-btn" onClick={openNew}><Plus size={15}/> Adicionar evento</button></div>
   {events.length===0&&<p>Nenhum evento cadastrado ainda.</p>}
   {events.map((ev,i)=>{const im=evImages(ev),{date}=eventParts(ev);return <article className="cms-event prog-admin-event" key={ev.id}>
    {im[0]?<img src={im[0]} alt=""/>:<div className="prog-thumb-empty">sem imagem</div>}
    <div className="cms-event-info"><b>{ev.title}</b><small>{date?date.toLocaleDateString('pt-BR'):'sem data'} · {published(ev)?'Publicado':'Rascunho'}{im.length>1?` · ${im.length} imagens`:''}</small></div>
    <div className="prog-admin-actions">
     <button type="button" disabled={i===0} onClick={()=>moveEvent(ev,-1)} title="Subir">↑</button>
     <button type="button" disabled={i===events.length-1} onClick={()=>moveEvent(ev,1)} title="Descer">↓</button>
     <button type="button" onClick={()=>setStatus(ev,published(ev)?'draft':'published')}>{published(ev)?'Despublicar':'Publicar'}</button>
     <button type="button" onClick={()=>openEdit(ev)}>Editar</button>
     <button type="button" className="icon-danger" onClick={()=>deleteEvent(ev)}><Trash2 size={15}/></button>
    </div>
   </article>})}
  </section>}

  {sub==='eventos'&&draft&&<section className="cms-block">
   <div className="wp-section-heading"><div><h2>{editingId?'Editar evento':'Novo evento'}</h2><p>Preencha os campos. A prévia abaixo mostra como o evento ficará no site.</p></div><button type="button" onClick={closeForm}>← Voltar à lista</button></div>
   <fieldset className="cms-fieldset"><legend>Informações principais</legend><div className="cms-fields">
    <label className="cms-field"><span>Nome do evento *</span><input value={draft.title} onChange={e=>upd({title:e.target.value})}/></label>
    <label className="cms-field"><span>Complemento do título (opcional)</span><input value={draft.subtitle} placeholder="Ex.: Sessão de Cinema" onChange={e=>upd({subtitle:e.target.value})}/></label>
    <label className="cms-field"><span>Categoria ou tipo de evento</span><input value={draft.category} onChange={e=>upd({category:e.target.value})}/></label>
   </div>
   <label className="cms-field"><span>Descrição</span><textarea rows={5} value={draft.description} onChange={e=>upd({description:e.target.value})}/></label>
   <label className="cms-field"><span>Informações complementares</span><textarea rows={3} value={draft.additional_info} onChange={e=>upd({additional_info:e.target.value})}/></label></fieldset>

   <fieldset className="cms-fieldset"><legend>Imagens</legend>
    <label className="media-upload-box"><Upload size={20}/><b>{busy?'Enviando…':'Adicionar imagens'}</b><span>Do computador ou celular · várias de uma vez · JPG, PNG ou WebP · até 10 MB cada</span><input type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{addImages(e.target.files);e.target.value='';}}/></label>
    {draft.images.length>0&&<div className="prog-thumbs">{draft.images.map((u,i)=><div className="prog-thumb" key={`${u}-${i}`}>
     <img src={u} alt={`Imagem ${i+1}`}/>
     <div className="prog-thumb-actions">
      <button type="button" disabled={i===0} onClick={()=>moveImage(i,-1)} title="Mover para antes">←</button>
      <button type="button" disabled={i===draft.images.length-1} onClick={()=>moveImage(i,1)} title="Mover para depois">→</button>
      <label className="prog-thumb-replace">Trocar<input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{replaceImage(i,e.target.files?.[0]);e.target.value='';}}/></label>
      <button type="button" className="icon-danger" onClick={()=>removeImage(i)} title="Remover imagem"><Trash2 size={14}/></button>
     </div>
    </div>)}</div>}
    <p className="cms-editor-help">A primeira imagem aparece primeiro na página. A faixa com o nome do evento é colocada sobre a parte inferior das imagens.</p>
   </fieldset>

   <fieldset className="cms-fieldset"><legend>Data e horário</legend><div className="cms-fields">
    <label className="cms-field"><span>Data do evento *</span><input type="date" value={draft.date} onChange={e=>upd({date:e.target.value})}/></label>
    <label className="cms-field"><span>Horário de início</span><input type="time" value={draft.start_time} onChange={e=>upd({start_time:e.target.value})}/></label>
    <label className="cms-field"><span>Horário de encerramento</span><input type="time" value={draft.end_time} onChange={e=>upd({end_time:e.target.value})}/></label>
   </div></fieldset>

   <fieldset className="cms-fieldset"><legend>Local e ingressos</legend><div className="cms-fields">
    <label className="cms-field"><span>Local de realização</span><input value={draft.location} onChange={e=>upd({location:e.target.value})}/></label>
    <label className="cms-field"><span>Valor da entrada</span><input value={draft.price} placeholder="Ex.: R$ 10,00 (inteira) | R$ 5,00 (meia-entrada)" onChange={e=>upd({price:e.target.value})}/></label>
    <label className="cms-field"><span>Link para compra (opcional)</span><input type="url" value={draft.ticket_url} placeholder="https://" onChange={e=>upd({ticket_url:e.target.value})}/></label>
   </div>
   <label className="cms-field"><span>Informações sobre ingressos</span><textarea rows={2} value={draft.ticket_info} onChange={e=>upd({ticket_info:e.target.value})}/></label></fieldset>

   <fieldset className="cms-fieldset"><legend>Prévia — como ficará na página</legend>
    <div className="prog-preview">{draft.title||draft.images.length||draft.description?<EventCard ev={draftToEvent(draft)}/>:<p className="cms-editor-help">Preencha o formulário para ver a prévia.</p>}</div>
   </fieldset>

   <div className="cms-form-actions">
    <button type="button" className="red-btn" disabled={busy} onClick={()=>saveEvent('published')}><Save size={16}/> {draft.status==='published'&&editingId?'Salvar alterações':'Publicar'}</button>
    <button type="button" disabled={busy} onClick={()=>saveEvent('draft')}>Salvar como rascunho</button>
    <button type="button" onClick={closeForm}>Cancelar</button>
   </div>
  </section>}

  {sub==='banner'&&<section className="cms-block">
   <div className="wp-section-heading"><div><h2>Banner Principal</h2><p>Imagem do topo da página Programação. A altura e o formato do banner não mudam.</p></div></div>
   <div className="memory-bg-actions">
    <label className="media-upload-box"><Upload size={20}/><b>{heroBusy?'Enviando imagem…':prog.heroImage?'Substituir imagem':'Enviar imagem'}</b><span>Do computador ou celular · JPG, PNG ou WebP · até 10 MB</span><input type="file" accept="image/jpeg,image/png,image/webp" disabled={heroBusy} onChange={e=>{uploadBanner(e.target.files?.[0]);e.target.value='';}}/></label>
    {prog.heroImage&&<button type="button" className="icon-danger" onClick={deleteBanner}>Excluir imagem atual</button>}
   </div>
   <h3>Desktop</h3>
   <div className="prog-banner-grid"><div className="memory-bg-controls">{slider('Posição horizontal','heroDesktopX',0,100,1,50)}{slider('Posição vertical','heroDesktopY',0,100,1,50)}{slider('Zoom','heroDesktopZoom',100,200,5,100)}{fit('heroDesktopFit')}</div>
    <div><ProgramHero title={prog.title} cfg={prog} preview="desktop"/></div></div>
   <h3>Celular</h3>
   <div className="prog-banner-grid"><div className="memory-bg-controls">{slider('Posição horizontal','heroMobileX',0,100,1,50)}{slider('Posição vertical','heroMobileY',0,100,1,50)}{slider('Zoom','heroMobileZoom',100,200,5,100)}{fit('heroMobileFit')}</div>
    <div><ProgramHero title={prog.title} cfg={prog} preview="mobile"/></div></div>
   <p className="cms-editor-help">As prévias usam as mesmas regras do site. Clique em “Salvar e publicar” para aplicar. A imagem fica guardada no Supabase Storage e permanece após atualizar ou fechar o site.</p>
   <button type="button" className="red-btn" onClick={save}><Save size={16}/> Salvar e publicar</button>
  </section>}

  {sub==='info'&&<section className="cms-block">
   <div className="wp-section-heading"><div><h2>Informações gerais</h2><p>Aparecem logo abaixo do banner: funcionamento, horários, valores e avisos.</p></div></div>
   <label className="cms-field"><span>Título da página (faixa sobre o banner)</span><input value={prog.title||''} onChange={e=>updateAt(['programacao','title'],e.target.value)}/></label>
   <label className="cms-field"><span>Informações gerais</span><textarea rows={5} value={prog.intro||''} onChange={e=>updateAt(['programacao','intro'],e.target.value)}/></label>
   <p className="cms-editor-help">Cada linha digitada aparece em uma linha no site.</p>
   <button type="button" className="red-btn" onClick={save}><Save size={16}/> Salvar e publicar</button>
  </section>}
 </>;
}
