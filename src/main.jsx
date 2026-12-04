import React,{useEffect,useState} from 'react';
import{createRoot}from'react-dom/client';
import{createClient}from'@supabase/supabase-js';
import{Menu,X,ArrowRight,MapPin,Phone,Mail,Instagram,Youtube,Facebook,LogIn,LogOut,Check,Trash2,Plus,Upload,Image as ImageIcon,Save,LayoutDashboard,CalendarDays,Images,FileText,Settings}from'lucide-react';
import{ProgramHero,ProgramBand,EventCard,ProgramAdmin,sortEvents}from'./programacao.jsx';
import InkRevealImage from'./InkReveal.jsx';
import'./style.css';
const URL=import.meta.env.VITE_SUPABASE_URL,KEY=import.meta.env.VITE_SUPABASE_ANON_KEY,supabase=URL&&KEY?createClient(URL,KEY):null;
const DEFAULT={
 nav:[{id:'sobre',label:'Sobre nós'},{id:'acervo',label:'Acervo'},{id:'programacao',label:'Programação'},{id:'projetos',label:'Projetos especiais'},{id:'memorias',label:'Memórias'}],
 brand:'CASA DE CULTURA JUAREZ TEIXEIRA',home:{intro:'Entre, explore e conheça as histórias, exposições e as memórias que fazem parte deste lugar tão especial.',button:'Conhecer',heroImage:'/assets/fachada-ilustrada.jpg',historyTitle:'NOSSA HISTÓRIA',history1:'A Casa de Cultura Juarez Teixeira nasceu de uma coleção, mas nunca foi apenas sobre objetos. Inaugurada em outubro de 2021, em plena pandemia de COVID-19, ela abriu suas portas quando o mundo ainda vivia um tempo de distanciamento. Em um momento em que tantas histórias pareciam suspensas, a Casa surgiu para lembrar que a memória também aproxima, acolhe e cria pertencimento.',history2:'Tudo começou com o acervo reunido ao longo da vida por Juarez da Rosa Teixeira. Com o tempo, esse patrimônio deixou de ser uma coleção particular para se tornar uma construção coletiva. Hoje, reúne quase 3.000 objetos, documentos e fotografias, doados por mais de 300 famílias, que ajudam a preservar a história de Caçapava do Sul e da região.',historyImage:'/assets/equipe-casa.jpg',visitImage:'/assets/equipe-visita.jpg',historyCaption:'Linha fundadora! A nossa primeira equipe: Juarez e Zaira Teixeira, Gisele Teixeira, João Timótheo Esmerio Machado, Luiz Antônio Beck, Luciene Barbiero Machado, André Dalmazzo, Airton Dalmaso e Bruno Saldanha.',history3:'Recebemos estudantes, pesquisadores, artistas, turistas e moradores que encontram aqui um lugar para descobrir histórias, compartilhar conhecimentos e criar novas memórias. Acreditamos que a cultura é mais viva quando é compartilhada. Por isso, a Casa de Cultura Juarez Teixeira é, acima de tudo, um espaço construído por muitas mãos, aberto a todos e em constante transformação.',history4:'Desde o início, porém, a Casa escolheu olhar não apenas para o passado, mas também para o presente. Além de preservar a memória, promove exposições, oficinas, cinema, música, feiras, lançamentos de livros e ações educativas que transformam o espaço em um ponto permanente de encontro entre cultura, educação e comunidade.',callout:'RECONHECIDA COMO PONTO DE CULTURA PELO GOVERNO FEDERAL E DECLARADA PATRIMÔNIO CULTURAL IMATERIAL DE CAÇAPAVA DO SUL.',teamTitle:'CONHEÇA A ATUAL EQUIPE DA CASA',teamImage:'',
 teamDesktop:[
 {name:'Juarez da Rosa Teixeira',role:'Diretor',text:'Médico aposentado e pesquisador. Autor dos livros Caçapava, um olhar sobre o século XX e Parando rodeio nas lembranças.'},
 {name:'Gisele Teixeira',role:'Gestora',text:'Jornalista formada pela Universidade de Santa Maria (UFSM). Especialista em Gestão e Salvaguarda do Patrimônio Cultural Imaterial pela FLACSO (Buenos Aires/Argentina) e em Educação em Museus pela Universidad Abierta Interamericana - UAI (Argentina).'},
 {name:'Carla Madeira',role:'Arquivista',text:'Arquivista formada pela Universidade Federal do Rio Grande do Sul (UFRGS).'},
 {name:'Sabryna Sacol de Freitas',role:'Mediadora',text:''}
 ],
 milestonesTitle:'PRINCIPAIS MARCOS',milestoneGallery:[{image:''},{image:''},{image:''},{image:''}],
 milestonesDesktop:[
 {year:'2021',title:'O COMEÇO DE TUDO',text:'',columns:[
 'A primeira doação para a Casa de Cultura foi feita por Ione Dalmazzo, um equipamento que mede a umidade dos grãos.',
 'Ainda antes de abrir as portas, a Casa de Cultura promoveu o projeto Serenatas da Casa, que levou música a recuperados de Covid e equipes que trabalharam na emergência sanitária.',
 'Transporte do piano do Clube União Caçapavana para a Casa de Cultura, uma força tarefa que contou com a ajuda do grupo Dagoberto Barcellos.',
 'Inauguração oficial da Casa, em outubro de 2021, com a presença do prefeito de Caçapava do Sul, Giovanni Amestoy.'
 ],items:[]},
 {year:'2022',title:'A CASA GANHA VIDA',text:'Primeiro ano completo de funcionamento, marcado pela ampliação do acervo e pelo início de uma programação cultural permanente.',items:['Ampliação do acervo','Inauguração do projeto **Trama de saberes**','Primeiras visitas escolares','**Início das exposições temporárias** (Tango e Bandoneón e Caçapava do Sul, Noivas e Aias, Geoparque Caçapava, Guaiaca Cheia, Caçapava de Chuteiras, Bombas de Chimarrão, Kuarup)','Realização do primeiro **Brique da Casa**','Visita dos avaliadores da UNESCO (Geoparque Caçapava)','Primeiros recursos de emendas para investimentos em projetos']},
 {year:'2023',title:'CONSOLIDAÇÃO',text:'A Casa amplia sua atuação e fortalece sua presença como espaço de memória, educação e cultura.',items:['Novas exposições temporárias (Objetos Cotidianos, Prá lá de Marrakesh, Apache)','Primeiro círculo de debates','Primeiro Carnaval da Casa','Crescimento das visitas escolares','Novas edições do Brique da Casa','Primeiras oficinas de gastronomia','Primeiro concerto (Fado e Tango)','Ampliação do acervo','Inauguração do Mural','Primeiros recursos da Lei Paulo Gustavo']},
 {year:'2024',title:'NOVOS PROJETOS',text:'Ano de expansão das atividades culturais e educativas',items:['Novas exposições temporárias (Foi no Carnaval que passou, Leques do Mundo, Festival de Folclore, Aves de Caçapava do Sul)','Primeiro concerto internacional (Fado e Tango)','Concertos de João Pedro Teixeira e Miquéu Montanaro e de Gabriel Rivano','Inauguração do Cine Lux','CCJT como parceira local do documentário Caçapava e a Revolução de 23','Parceria com o curso de Arquivologia da UFSM para tratamento de documentos','Realização de curso de Educação Patrimonial para Perene Patrimônio (Salvamento da Casa dos Ministérios)','Crescimento das visitas escolares','Novas edições do Brique da Casa','Ampliação do acervo','Primeiros recursos da PNAB']},
 {year:'2025',title:'CRESCIMENTO INSTITUCIONAL',text:'A Casa fortalece sua atuação, recebe reconhecimentos e amplia parcerias institucionais.',items:['CCJT recebe reconhecimento de Patrimônio Imaterial de Caçapava do Sul','Projeto A Escola vai ao Museu','Organização e digitalização do acervo dos primórdios do Hospital de Caridade','Novas exposições temporárias (Ciclo Não é tralha, é paixão: com Rádios Antigos, A volta ao mundo em 100 souvenirs Miniaturas de Carros; Vinil como patrimônio afetivo, Bolsas: modo de viver)','Equipe se capacita no curso de conservação e restauração de livros (Centro Histórico e Cultura Santa Casa/POA e de oficina de digitalização de documentos/UFSM)','Produção e lançamento do Podcast Nas Ondas da Rádio Caçapava, com Liége Alves.','Sessões de autógrafos de livros','Novas edições do Brique da casa.']},
 {year:'2026',title:'UM NOVO CAPÍTULO',text:'A Casa amplia seu espaço, recebe novos reconhecimentos, reorganiza o acervo e reforça projetos voltados à preservação da memória e à democratização da cultura.',items:['Oficialmente reconhecida como Ponto de Cultura pelo Governo Federal','Início do projeto Caçapava Tramada (Teto de Crochê)','Ampliação da Casa em cerca de 200m2','Novo espaço para documentação','Reforço nos projetos de oficinas artesanais','Novo site institucional','Projetos de preservação e digitalização do acervo','Novas exposições (Adriano Lopes colore Flash Gordon)','Fortalecimento das parcerias','Continuidade das ações culturais e educativas']}
 ]},
 acervo:{title:'ACERVO',heroImage:'/assets/fundo-acervo.jpg',intro:'Um espaço dedicado à preservação da história, da cultura e das memórias que fazem parte da nossa identidade. Conheça os objetos, registros e histórias que compõem o acervo da Casa de Cultura e mantêm vivo o patrimônio da nossa comunidade.',items:[{title:'Marionete de Gaúcho',meta:'Doação: Arquivista Maria Alice, Caçapava do Sul',text:'Esta marionete representa um pouco da tradição e da identidade cultural gaúcha. Preservada como parte do acervo, a peça simboliza a riqueza das manifestações populares, dos costumes e das histórias que atravessam gerações.',image:''},{title:'Memória e tradição',meta:'Acervo da Casa de Cultura',text:'Objetos como este guardam lembranças e ajudam a contar histórias sobre a comunidade, seus costumes e suas expressões culturais.',image:''}]},
 programacao:{title:'PROGRAMAÇÃO',heroImage:'/assets/fundo-programacao.jpg',heroDesktopX:50,heroDesktopY:50,heroDesktopZoom:100,heroDesktopFit:'cover',heroMobileX:50,heroMobileY:50,heroMobileZoom:100,heroMobileFit:'cover',introTitle:'VISITE A CASA DE CULTURA!',introHours:'De quarta a domingo, das 10h às 12h e das 14h às 17h.',introPrices:'Entradas: R$ 10 (inteira) e R$ 5 (meia).',intro:''},
 projetos:{title:'PROJETOS ESPECIAIS',heroImage:'',projects:[
 {title:'A ESCOLA VAI AO MUSEU',gallery:[{image:''},{image:''},{image:''},{image:''}],textLeft:'Este projeto teve como objetivo de receber – gratuitamente – o maior número possível de alunos na Cultura Juarez Teixeira. E, com isso, promover a inclusão e democratizar o acesso à cultura; aproximar a comunidade escolar da Casa e dar manutenção à mesma. Foram recebidos R$ 15 mil para custeio do espaço durante um ano.',textRight:'Ao longo do período de execução, a Casa recebeu 892 alunos de 24 instituições de ensino. O projeto previa somente o atendimento de alunos do ensino fundamental das 13 escolas municipais de Caçapava do Sul (excluindo as de educação infantil), mas expandiu sua abrangência, passando a incluir:\n• Escolas de educação infantil, anteriormente não previstas;\n• Instituições de educação especial (como a APAE);\n• Cursos de qualificação profissional (como o Curso Progredir);\n• Escolas privadas de Caçapava e escolas de outros municípios, como Santa Maria, Jaguarião e Formigueiro.',banner:'PROJETO FINANCIADO PELA POLÍTICA NACIONAL ALDIR BLANC (PNAB)',detailsTitle:'',detailsText:''},
 {title:'TETO DE CROCHÊ',gallery:[{image:''},{image:''},{image:''},{image:''}],textLeft:'Mais de 50 crocheteiras estão envolvidas na produção dos 1536 quadradinhos de crochê 15x15 que formarão um grande teto tramado entre os dois prédios da Casa de Cultura. O projeto gráfico é do designer industrial André Dalmazzo e será inaugurado em outubro, durante as celebrações dos cinco anos da instituição.',detailsTitle:'O DESENHO DA INSTALAÇÃO',textRight:'Os quadrados serão organizados para formar um grande desenho geométrico colorido.\nO desenho principal será repetido seis vezes, formando um grande teto tramado entre o prédio da Casa de Cultura e o edifício ao lado, onde em breve funcionará a Biblioteca Municipal.\nEsse mosaico têxtil suspenso vai criar sombra, cor e movimento no espaço entre os prédios.',banner:'',detailsText:''},
 {title:'ACERVO DOCUMENTAL: DO PAPEL AO DIGITAL',subtitle:'CADA DOCUMENTO SALVO É UM PEDAÇO DA MEMÓRIA DO PAMPA QUE NÃO SE PERDE.',gallery:[{image:''}],textLeft:'Por trás das exposições, a Casa guarda um acervo documental importante: fotografias, jornais e registros que contam a história de Caçapava do Sul e do Pampa gaúcho. Em parceria com o curso de Arquivologia da UFSM, esse arquivo está sendo organizado, preservado e digitalizado — peça por peça, página por página.',textRight:'Como uma das guardiãs da memória do território do Geoparque Caçapava, reconhecido pela UNESCO, a Casa garante que essa história continue acessível a quem quiser pesquisar: presencialmente, com agendamento, e cada vez mais também online, à medida que o arquivo digital cresce.',banner:'',detailsTitle:'',detailsText:''}
 ]},
 memorias:{title:'MEMÓRIAS',heroImage:'/assets/fundo-memorias.jpg',formBackground:{image:'',desktopPositionX:50,desktopPositionY:50,desktopZoom:100,desktopFit:'cover',mobilePositionX:50,mobilePositionY:50,mobileZoom:100,mobileFit:'cover'},formTitle:'Deixar Meu Registro e Memória',intro:'Um lugar se torna especial pelas histórias que vive. Conte-nos a sua e ajude a manter viva a memória da Casa de Cultura.',nameLabel:'Seu Nome / Autor da Memória',dateLabel:'Data de Registro da memória',categoryLabel:'Tipo e Categoria de Registro',bodyLabel:'Relato da Memória',bodyPlaceholder:'Compartilhe uma lembrança vivida na Casa de Cultura ou algo que tenha despertado uma memória especial em você.',uploadLabel:'Arquivo de Memória (Opcional)',submitLabel:'Enviar para curadoria',approvedTitle:'MEMÓRIAS COMPARTILHADAS'},
 support:[{title:'ASSOCIE-SE À CASA',text:'Quer ajudar a decidir os próximos passos da Casa, não só sustentá-la? Torne-se sócio e tenha voz ativa nas decisões da instituição.'},{title:'VIRE UM AMIGO DA CASA COM PIX MENSAL',text:'Adote a Casa com um valor mensal, do tamanho que fizer sentido para você: R$10, R$20, R$50, o que puder.'},{title:'FAÇA UMA DOAÇÃO QUANDO PUDER',text:'Sem compromisso mensal, sem burocracia: quando quiser ajudar, é só fazer um pix ou transferência.'}],
 theme:{primary:'#c9000b',gold:'#e9a83e',paper:'#f4f1ef',ink:'#171515',headingFont:'Playfair Display',bodyFont:'DM Sans',typography:{bodySize:16,headingSize:28,sectionTitleSize:25,ribbonSize:20,bandSize:14,dateSize:13,cardTitleSize:19,cardTextSize:14,navSize:14,buttonSize:14,headingFont:'Playfair Display',bodyFont:'DM Sans',ribbonFont:'Playfair Display',dateFont:'Playfair Display',cardFont:'Playfair Display',navFont:'DM Sans'},cardColors:{acervo:'#e5e1df',projects:'#ffffff',support:'#e9a83e',memories:'#f4f1ef',events:'#ffffff',team:'#ffffff',timeline:'#f4f1ef',ribbons:'#e5e1df',bands:'#c9000b'}},footer:{instagramUrl:'https://www.instagram.com/ccjuarezteixeira',youtubeUrl:'https://www.youtube.com/@CasadeCulturaJuarezTeixeira',facebookUrl:'https://www.facebook.com/ccjuarezteixeira',contactTitle:'CONTATO',phone:'+55 55 996961582',email:'ccjuarezteixeira@gmail.com',addressTitle:'ENDEREÇO',address:'Rua Osório, 730, Caçapava do Sul - RS',instagram:'@ccjteixeira',youtube:'@CasadeCulturaJuarezTeixeira',facebook:'@ccjuarezteixeira',credits:'Projeto desenvolvido por Ana Bocheneck no Laboratório de Interface — Disciplina de Introdução ao Desenho de Projeto. Ilustrações por André Dalmazzo e Daniela Gomes.'}
};
const clone=x=>JSON.parse(JSON.stringify(x));
const Rich=({text})=>String(text??'').split(/\*\*(.+?)\*\*/g).map((part,i)=>i%2?<b key={i}>{part}</b>:part);
function App(){
 const [data,setData]=useState(DEFAULT),[page,setPage]=useState(location.pathname.replace(/\/$/,'')==='/admin'?'admin':(location.hash.slice(1)||'sobre')),[menu,setMenu]=useState(false),[homeNavVisible,setHomeNavVisible]=useState(false),[session,setSession]=useState(null),[events,setEvents]=useState([]),[memories,setMemories]=useState([]),[toast,setToast]=useState(''),[heroReady,setHeroReady]=useState(!supabase);
 const isAdmin=page==='admin'||location.pathname==='/admin';
 const notify=t=>{setToast(t);setTimeout(()=>setToast(''),4000)};
 useEffect(()=>{const r=document.documentElement,t=data.theme||{},ty=t.typography||{},cc=t.cardColors||{};r.style.setProperty('--red',t.primary||'#c9000b');r.style.setProperty('--gold',t.gold||'#e9a83e');r.style.setProperty('--paper',t.paper||'#f4f1ef');r.style.setProperty('--ink',t.ink||'#171515');r.style.setProperty('--serif',`'${t.headingFont||'Playfair Display'}', Georgia, serif`);r.style.setProperty('--sans',`'${t.bodyFont||'DM Sans'}', Arial, sans-serif`);Object.entries({bodySize:'--type-body',headingSize:'--type-heading',sectionTitleSize:'--type-section',ribbonSize:'--type-ribbon',bandSize:'--type-band',dateSize:'--type-date',cardTitleSize:'--type-card-title',cardTextSize:'--type-card-text',navSize:'--type-nav',buttonSize:'--type-button'}).forEach(([k,v])=>{if(ty[k])r.style.setProperty(v,`${Number(ty[k])}px`)});Object.entries({headingFont:'--font-heading',bodyFont:'--font-body',ribbonFont:'--font-ribbon',dateFont:'--font-date',cardFont:'--font-card',navFont:'--font-nav'}).forEach(([k,v])=>{if(ty[k])r.style.setProperty(v,`'${ty[k]}',var(--sans)`)});Object.entries({acervo:'--card-acervo',projects:'--card-projects',support:'--card-support',memories:'--card-memories',events:'--card-events',team:'--card-team',timeline:'--card-timeline',ribbons:'--card-ribbons',bands:'--card-bands'}).forEach(([k,v])=>{if(cc[k])r.style.setProperty(v,cc[k])});const mf=data.memorias?.formStyle?.font;const fs=[t.headingFont,t.bodyFont,ty.headingFont,ty.bodyFont,ty.ribbonFont,ty.dateFont,ty.cardFont,ty.navFont,mf].filter(Boolean);const fonts=fs;let link=document.getElementById('ccjt-google-fonts');if(!link){link=document.createElement('link');link.id='ccjt-google-fonts';link.rel='stylesheet';document.head.appendChild(link)}link.href='https://fonts.googleapis.com/css2?'+[...new Set(fonts)].map(f=>'family='+encodeURIComponent(f.trim()).replace(/%20/g,'+')+':wght@400;500;600;700').join('&')+'&display=swap'},[data.theme,data.memorias?.formStyle?.font]);
 useEffect(()=>{if(page!=='sobre'){setHomeNavVisible(false);return}const onScroll=()=>setHomeNavVisible(window.scrollY>30);window.addEventListener('scroll',onScroll,{passive:true});onScroll();return()=>window.removeEventListener('scroll',onScroll)},[page]);
 useEffect(()=>{
  if(page!=='sobre')return;
  const ua=navigator.userAgent||'';
  const isIOS=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!isIOS)return;
  const viewport=window.visualViewport;
  const updateViewportHeight=()=>{
   const height=viewport?.height||window.innerHeight;
   document.documentElement.style.setProperty('--ios-home-viewport-height',`${height}px`);
  };
  updateViewportHeight();
  window.addEventListener('resize',updateViewportHeight);
  window.addEventListener('orientationchange',updateViewportHeight);
  viewport?.addEventListener('resize',updateViewportHeight);
  viewport?.addEventListener('scroll',updateViewportHeight);
  return()=>{
   window.removeEventListener('resize',updateViewportHeight);
   window.removeEventListener('orientationchange',updateViewportHeight);
   viewport?.removeEventListener('resize',updateViewportHeight);
   viewport?.removeEventListener('scroll',updateViewportHeight);
   document.documentElement.style.removeProperty('--ios-home-viewport-height');
  };
 },[page]);

 useEffect(()=>{const f=()=>{setPage(location.pathname.replace(/\/$/,'')==='/admin'?'admin':(location.hash.slice(1)||'sobre'));window.scrollTo(0,0)};addEventListener('hashchange',f);addEventListener('popstate',f);return()=>{removeEventListener('hashchange',f);removeEventListener('popstate',f)}},[]);
  useEffect(()=>{
   if(!supabase)return;
   supabase.auth.getSession().then(({data})=>setSession(data.session));
   const {data:authListener}=supabase.auth.onAuthStateChange((_event,session)=>setSession(session));
   supabase.from('site_content').select('content').eq('id','main').maybeSingle().then(({data:contentRow})=>{
    setHeroReady(true);
    if(contentRow?.content){const merged=merge(DEFAULT,contentRow.content);const sp=contentRow.content.programacao;if(sp&&String(sp.intro||'').trim()&&sp.introHours===undefined&&sp.introPrices===undefined){merged.programacao.introHours='';merged.programacao.introPrices='';}merged.acervo.items=(merged.acervo.items||[]).map(item=>({...item,image:String(item.image||'').startsWith('/assets/')?'':item.image}));setData(merged);}
   }).catch(()=>setHeroReady(true));
   supabase.from('events').select('*').eq('status','published').order('display_order').order('event_date').then(({data:rows,error})=>{
    if(!error)setEvents(rows||[]);
    else supabase.from('events').select('*').eq('status','published').order('event_date').then(({data:rows2,error:error2})=>{if(!error2)setEvents(rows2||[])});
   });
   supabase.from('memories').select('*').eq('status','approved').order('created_at',{ascending:false}).then(({data:rows})=>setMemories(rows||[]));
   return ()=>authListener.subscription.unsubscribe();
  },[]);
 const go=id=>{setHomeNavVisible(false);setPage(id);if(id==='admin'){history.pushState({},'', '/admin')}else{history.pushState({},'', id==='sobre'?'/':'/#'+id)}setMenu(false);window.scrollTo({top:0,behavior:'smooth'})};
 const update=(path,value)=>setData(old=>{const n=clone(old);let o=n;path.slice(0,-1).forEach(k=>o=o[k]);o[path.at(-1)]=value;return n});
 const save=async()=>{if(!supabase){notify('Configure o Supabase para salvar alterações permanentemente.');return}const{error}=await supabase.from('site_content').upsert({id:'main',content:data,updated_at:new Date().toISOString()});notify(error?'Erro ao salvar: '+error.message:'Alterações publicadas no site!')};
 if(isAdmin)return <><main className="admin-shell"><Admin data={data} setData={setData} save={save} session={session} setSession={setSession} events={events} setEvents={setEvents} notify={notify} onViewSite={()=>go('sobre')}/></main>{toast&&<div className="toast">{toast}</div>}</>;
 return <><header className={`header${page==='sobre'?' home-header':''}${page==='sobre'&&homeNavVisible?' home-nav-visible':''}`}><a className="brand official-logo-crop" href="#" aria-label="Casa de Cultura Juarez Teixeira — início" onClick={e=>{e.preventDefault();go('sobre')}}><img src="/assets/CCJT_marca.png" alt="Casa de Cultura Juarez Teixeira" /></a><nav className="desktop-nav">{data.nav.map(n=><button key={n.id} className={page===n.id?'active':''} onClick={()=>go(n.id)}>{n.label}</button>)}</nav><button className="hamb" onClick={()=>setMenu(!menu)} aria-label="Abrir menu">{menu?<X/>:<Menu/>}</button></header>
 {menu&&<><div className="veil" onClick={()=>setMenu(false)}></div><nav className="mobile-nav">{data.nav.map(n=><button key={n.id} className={page===n.id?'active':''} onClick={()=>go(n.id)}>{n.label}<ArrowRight size={17}/></button>)}</nav></>}
 <main>{page==='sobre'?<Home data={data} go={go} heroReady={heroReady} onKnow={() => setHomeNavVisible(true)}/>:page==='acervo'?<Acervo data={data}/>:page==='programacao'?<Programacao data={data} events={events}/>:page==='projetos'?<Projetos data={data}/>:page==='memorias'?<Memorias data={data} memories={memories} notify={notify}/>:<Home data={data} go={go}/>}</main>
 <Footer data={data} admin={()=>go('admin')}/>{toast&&<div className="toast">{toast}</div>}</>;
}
function merge(base,extra){
 if(Array.isArray(base))return Array.isArray(extra)?extra:base;
 if(base&&typeof base==='object'){
  const source=extra&&typeof extra==='object'&&!Array.isArray(extra)?extra:{};
  const result={...base};
  for(const key of Object.keys(source)){
   result[key]=Object.prototype.hasOwnProperty.call(base,key)
    ?merge(base[key],source[key])
    :source[key];
  }
  return result;
 }
 return extra??base;
}
/* Banner padronizado: as dimensões vêm do CSS (.page-banner), nunca da imagem. */
function PageBanner({title,image,variant='inner-hero',titleClass='hero-title',preview,label}){
 const cls=`page-banner ${variant}${preview?' page-banner-preview'+(preview==='mobile'?' page-banner-preview-m':''):''}`;
 return <section className={cls} aria-label={label} style={image?{'--hero-img':`url("${image}")`}:undefined}><div className={titleClass}>{title}</div></section>;
}
function Hero({title,image}){return <PageBanner title={title} image={image}/>}
function Home({data:d,go,onKnow,heroReady}){return <><section className="home-hero"><div className="home-intro"><div className="big-logo official-logo-crop" aria-label="Casa de Cultura Juarez Teixeira"><img src="/assets/CCJT_marca.png" alt="Casa de Cultura Juarez Teixeira" /></div><p>{d.home.intro}</p><button className="red-btn" onClick={()=>{onKnow?.();document.getElementById('historia')?.scrollIntoView({behavior:'smooth',block:'start'})}}>{d.home.button}<ArrowRight size={15}/></button></div><div className="home-building">
 <InkRevealImage src={d.home.heroImage} ready={heroReady!==false} style={{
  '--home-desktop-x':`${d.home.heroDesktopX??50}%`,'--home-desktop-y':`${d.home.heroDesktopY??50}%`,'--home-desktop-zoom':(d.home.heroDesktopZoom??100)/100,
  '--home-mobile-x':`${d.home.heroMobileX??50}%`,'--home-mobile-y':`${d.home.heroMobileY??50}%`,'--home-mobile-zoom':(d.home.heroMobileZoom??100)/100
 }}/>
 </div></section><section id="historia" className="section-pad history-section"><div className="history-main-photo"><img className="wide-photo" src={d.home.historyImage} alt=""/><div className="history-ribbon">{d.home.historyTitle}</div></div><div className="history-copy history-copy-top"><p>{d.home.history1}</p><p>{d.home.history2}</p></div><div className="photo-story"><img src={d.home.visitImage} alt=""/><p>{d.home.historyCaption}</p></div><div className="history-copy history-copy-bottom"><p>{d.home.history3}</p><p>{d.home.history4}</p></div><div className="red-band">{d.home.callout}</div><section className="team">
 {d.home.teamImage?<img className="team-desktop-photo" src={d.home.teamImage} alt="Equipe atual da Casa"/>:<div className="team-photo-placeholder team-desktop-photo" aria-label="Espaço reservado para fotografia da equipe"/>}
 <div className="team-content team-desktop-content"><h2>{d.home.teamTitle}</h2><div className="team-desktop-grid">{(d.home.teamDesktop||[]).map((p,i)=><article className="team-person" key={i}><h3>{p.name}{p.role?`/${p.role}`:''}</h3>{p.text&&<p>{p.text}</p>}</article>)}</div></div>
 </section><h2 className="section-heading">{d.home.milestonesTitle}</h2>
 <div className="milestone-gallery">{(d.home.milestoneGallery||[{image:''},{image:''},{image:''},{image:''}]).map((slot,i)=><div className={`milestone-gallery-item milestone-gallery-${i+1}`} key={i}>{slot.image?<img src={slot.image} alt={`Fotografia dos principais marcos ${i+1}`}/>:<div className="milestone-gallery-placeholder" aria-label={`Espaço reservado para fotografia ${i+1}`}/>}</div>)}</div>
 <div className="milestones milestones-desktop">{(d.home.milestonesDesktop||[]).map((m,i)=>{const cols=Array.isArray(m.columns)?m.columns.filter(c=>String(c||'').trim()):[];const items=Array.isArray(m.items)?m.items.filter(c=>String(c||'').trim()):[];return <article className="milestone-block" key={i}>
 <div className="milestone-year-wrap"><span className="milestone-year">{m.year}</span></div>
 <div className="milestone-content"><h3>{m.title}</h3>
 {cols.length>0?<>{m.text&&<p className="milestone-intro-full"><Rich text={m.text}/></p>}<div className="milestone-columns">{cols.map((item,j)=><p key={j}><Rich text={item}/></p>)}</div></>:<div className="milestone-two-columns"><p><Rich text={m.text}/></p>{items.length>0&&<ul>{items.map((item,j)=><li key={j}><Rich text={item}/></li>)}</ul>}</div>}
 </div></article>})}</div></section><Support data={d}/></>}
function Acervo({data:d}){return <><Hero title={d.acervo.title} image={d.acervo.heroImage}/><section className="section-pad acervo-section"><p className="lead">{d.acervo.intro}</p><div className="collection-grid">{(d.acervo.items||[]).map((it,i)=><article className="collection-card" key={it.id||i}><div className="collection-visual">{it.image?<img className="collection-photo" src={it.image} alt={it.title||`Fotografia do objeto ${i+1}`} loading="lazy"/>:<div className="collection-photo-placeholder" role="img" aria-label="Espaço reservado para fotografia do objeto"/>}<div className="caption-card"><b>{it.title}</b>{it.meta&&<span>{it.meta}</span>}</div></div><p>{it.text}</p></article>)}</div></section><Support data={d}/></>}
function Programacao({data:d,events}){return <><ProgramHero title={d.programacao.title} cfg={d.programacao}/><ProgramBand cfg={d.programacao}/><section className="section-pad prog-section"><h2 className="prog-heading">EVENTOS</h2><div className="prog-list">{sortEvents(events.filter(ev=>(ev.status||'published')==='published')).map(ev=><EventCard ev={ev} key={ev.id}/>)}</div></section><Support data={d}/></>}
const SPECIAL_ROW_CAP=0.42;
function SpecialGallery({items,title}){
 const imgs=(items||[]).filter(i=>i&&i.image);
 const [ratios,setRatios]=useState({});
 if(!imgs.length)return null;
 const measure=(el,url)=>{if(el&&el.naturalWidth&&el.naturalHeight){const r=el.naturalWidth/el.naturalHeight;setRatios(p=>p[url]===r?p:{...p,[url]:r});}};
 const ratioOf=item=>ratios[item.image]||1.5;
 const rows=[];for(let k=0;k<imgs.length;k+=2)rows.push(imgs.slice(k,k+2));
 return <div className="special-gallery">{rows.map((row,r)=>{
  const sum=row.reduce((t,item)=>t+ratioOf(item),0);
  return <div className="special-row" key={r} style={{maxWidth:`calc(${(sum*SPECIAL_ROW_CAP*100).toFixed(3)}% + ${row.length-1} * var(--special-gap))`}}>
   {row.map((item,k)=>{const rt=ratioOf(item),g=(rt*10).toFixed(3);return <figure className="special-gallery-slot" key={`${item.image}-${k}`} style={{flex:`${g} ${g} 0%`}}>
    <img src={item.image} alt={item.caption||`${title} — imagem ${r*2+k+1}`} ref={el=>measure(el,item.image)} onLoad={e=>measure(e.currentTarget,item.image)}/>
   </figure>})}
  </div>})}</div>;
}
function SpecialCopy({text}){
 const blocks=[];
 String(text||'').split('\n').forEach(line=>{
  const bullet=/^\s*[•\-–*]\s+/.test(line),last=blocks[blocks.length-1];
  if(bullet){const t=line.replace(/^\s*[•\-–*]\s+/,'');if(last&&last.type==='ul')last.items.push(t);else blocks.push({type:'ul',items:[t]});}
  else if(line.trim()!=='')blocks.push({type:'p',text:line.trim()});
 });
 return <>{blocks.map((b,k)=>b.type==='ul'?<ul key={k}>{b.items.map((t,n)=><li key={n}>{t}</li>)}</ul>:<p key={k}>{b.text}</p>)}</>;
}
function Projetos({data:d}){
 const projects=d.projetos.projects||[];
 return <><PageBanner variant="projects-hero" titleClass="projects-hero-title" title={d.projetos.title} image={d.projetos.heroImage} label={d.projetos.title}/><section className="projects-content">
 {projects.map((project,index)=><article className="special-project" key={project.id||index}>
  <div className="special-wrap">
   <h2>{project.title}</h2>
   {project.subtitle&&<h3 className="special-project-subtitle">{project.subtitle}</h3>}
   <SpecialGallery items={project.gallery} title={project.title}/>
   {(project.textLeft||project.textRight||project.detailsTitle||project.detailsText)&&<div className="special-project-copy">
    <div className="special-project-left-copy">{project.textLeft&&<SpecialCopy text={project.textLeft}/>}</div>
    <div className="special-project-right-copy">
     {project.detailsTitle&&<h3 className="special-project-details-title">{project.detailsTitle}</h3>}
     {project.textRight&&<SpecialCopy text={project.textRight}/>}
     {project.detailsText&&<SpecialCopy text={project.detailsText}/>}
    </div>
   </div>}
  </div>
  {project.banner&&<div className="special-project-banner">{project.banner}</div>}
 </article>)}
 </section><Support data={d}/></>;
}
function Memorias({data:d,memories,notify}){const[mType,setMType]=useState('text'),[file,setFile]=useState(null),[busy,setBusy]=useState(false);async function submit(e){e.preventDefault();setBusy(true);const f=new FormData(e.currentTarget),row={author_name:f.get('name'),category:f.get('category'),content_type:mType,body:f.get('body'),memory_date:f.get('date')||null,status:'pending'};try{if(supabase){if(file){const path=`memories/${Date.now()}-${file.name}`;const{error}=await supabase.storage.from('memories').upload(path,file);if(error)throw error;row.media_url=supabase.storage.from('memories').getPublicUrl(path).data.publicUrl}const{error}=await supabase.from('memories').insert(row);if(error)throw error}else{const l=JSON.parse(localStorage.getItem('cc-memories')||'[]');l.push(row);localStorage.setItem('cc-memories',JSON.stringify(l))}e.target.reset();setFile(null);notify('Memória enviada para curadoria. Obrigado por compartilhar!')}catch(err){notify('Não foi possível enviar. Confira a configuração do site.')}finally{setBusy(false)}}const bg=d.memorias.formBackground||{},ms=d.memorias.formStyle||{},mc=d.memorias.formColors||{};const bgStyle={'--memory-bg-image':bg.image?`url("${bg.image}")`:"url('/assets/fundo-memorias.jpg')",'--memory-bg-position':`${bg.desktopPositionX??50}% ${bg.desktopPositionY??50}%`,'--memory-bg-fit':bg.desktopFit||'cover','--memory-bg-zoom':(Number(bg.desktopZoom)||100)/100,'--memory-bg-mobile-position':`${bg.mobilePositionX??50}% ${bg.mobilePositionY??50}%`,'--memory-bg-mobile-fit':bg.mobileFit||'cover','--memory-bg-mobile-zoom':(Number(bg.mobileZoom)||100)/100,'--memory-form-bg':mc.form||'#f0f2f1','--memory-field-bg':mc.field||'#ffffff','--memory-type-bg':mc.typeCard||'#ffffff','--memory-published-bg':mc.publishedCard||'#f4f1ef','--memory-form-text':mc.text||'#171515','--memory-form-accent':mc.accent||'var(--red)','--memory-form-font':`'${ms.font||'DM Sans'}',var(--sans)`,'--memory-title-size':`${ms.titleSize||28}px`,'--memory-text-size':`${ms.textSize||15}px`,'--memory-label-size':`${ms.labelSize||14}px`,'--memory-field-size':`${ms.fieldSize||14}px`,'--memory-date-size':`${ms.dateSize||13}px`,'--memory-card-title-size':`${ms.cardTitleSize||18}px`,'--memory-card-text-size':`${ms.cardTextSize||14}px`};const types=[['text','História/Narrativa',''],['audio','Áudio','Compartilhe sua voz'],['image','Foto','Registre em imagens']];const selectedCategory=mType==='text'?'História/Narrativa':mType==='audio'?'Áudio':'Foto';return <><div className="memories-page-background" style={bgStyle}><section className="memory-wrap"><form className="memory-form" onSubmit={submit}><h1>{d.memorias.formTitle}</h1><p className="form-intro">{d.memorias.intro}</p><div className="form-row"><label>{d.memorias.nameLabel}<input name="name" placeholder="Ex: Gisele Teixeira" required/></label><label>{d.memorias.dateLabel}<input name="date" type="date"/></label></div><fieldset className="memory-type-field"><legend>{d.memorias.categoryLabel}</legend><input type="hidden" name="category" value={selectedCategory}/><div className="type-options">{types.map(([v,t,sub])=><button type="button" className={`memory-type-card ${mType===v?'selected':''}`} aria-pressed={mType===v} onClick={()=>setMType(v)} key={v}><strong>{t}</strong>{sub&&<span>{sub}</span>}</button>)}</div></fieldset><label className="memory-body-label">{d.memorias.bodyLabel}<textarea name="body" placeholder={d.memorias.bodyPlaceholder} rows="4" required/></label><label className="memory-upload-label">{d.memorias.uploadLabel}<small>Arraste e solte ou clique para enviar — Foto ou Áudio.</small><div className="filebox"><span>{file?.name||'Adicione registros que ajudem a contar sua história: fotografias ou áudios que guardem essa lembrança.'}</span><input type="file" accept={mType==='audio'?'audio/*':'image/*'} onChange={e=>setFile(e.target.files[0])}/></div></label><button className="red-btn submit-btn" disabled={busy}>{busy?'Enviando…':d.memorias.submitLabel}</button></form></section>{memories.length>0&&<section className="section-pad"><h2 className="memory-shared-title">{d.memorias.approvedTitle}</h2><div className="memory-grid">{memories.map(m=><article key={m.id}><h3>{m.author_name}</h3><p>{m.body}</p>{m.media_url&&(m.content_type==='audio'?<audio controls src={m.media_url}/>:<img src={m.media_url} alt={`Memória enviada por ${m.author_name}`}/> )}</article>)}</div></section>}</div><Support data={d}/></>}
function Support({data:d}){return <section className="support">{d.support.map((x,i)=><article key={i}><span>0{i+1}</span><h3>{x.title}</h3><p>{x.text}</p></article>)}</section>}
function Footer({data:d,admin}){return <><footer className="footer"><div className="footer-contact"><span>{d.footer.contactTitle}</span><p><Phone size={15}/>{d.footer.phone}</p><p><Mail size={15}/>{d.footer.email}</p></div><div className="footer-address"><span>{d.footer.addressTitle}</span><p><MapPin size={15}/>{d.footer.address}</p></div><div className="footer-socials"><a href={d.footer.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Casa de Cultura"><Instagram/>{d.footer.instagram}</a><a href={d.footer.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube da Casa de Cultura"><Youtube/>{d.footer.youtube}</a><a href={d.footer.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook da Casa de Cultura"><Facebook/>{d.footer.facebook}</a></div><div className="seal"><img src="/assets/selo-ponto-de-cultura.png" alt="Ponto de Cultura — Certificado pelo Ministério da Cultura"/></div></footer><div className="credits">{d.footer.credits}<button onClick={admin} title="Área administrativa">Área administrativa</button></div></>}

function Admin({data,setData,save,session,setSession,events,setEvents,notify,onViewSite}){
 const [tab,setTab]=useState('dashboard');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [pending,setPending]=useState([]);
 const [published,setPublished]=useState([]);
 const [allEvents,setAllEvents]=useState(events||[]);
 const [editingId,setEditingId]=useState(null);
 const [draft,setDraft]=useState({title:'',description:'',event_date:'',location:'Casa de Cultura',price:'',image_url:'',category:'',additional_info:'',status:'published'});
 const [savingEvent,setSavingEvent]=useState(false);
 const [mediaFiles,setMediaFiles]=useState([]);
 const [mediaBusy,setMediaBusy]=useState(false);
 const [acervoUploadingIndex,setAcervoUploadingIndex]=useState(null);
 const [memoryBgBusy,setMemoryBgBusy]=useState(false);
 const [memoryEditing,setMemoryEditing]=useState(null);
 const [memoryDraft,setMemoryDraft]=useState({author_name:'',category:'',body:''});
 useEffect(()=>{
  const g=data.home.milestoneGallery;
  if(!Array.isArray(g)||g.length<4){
   const fixed=Array.isArray(g)?[...g]:[];
   while(fixed.length<4)fixed.push({image:''});
   setData(prev=>({...prev,home:{...prev.home,milestoneGallery:fixed}}));
  }
 },[data.home.milestoneGallery]);
 const emptyDraft={title:'',description:'',event_date:'',location:'Casa de Cultura',price:'',image_url:'',category:'',additional_info:'',status:'published'};

 useEffect(()=>{
  if(!session||!supabase)return;
  let active=true;
  (async()=>{
   const {data:authorized,error:roleError}=await supabase.rpc('is_site_admin');
   if(!active)return;
   if(roleError||!authorized){await supabase.auth.signOut();setSession(null);notify(roleError?'A configuração de administradores do Supabase está incompleta.':'Esta conta não possui permissão administrativa.');return;}
   const [p,a,e]=await Promise.all([
   supabase.from('memories').select('*').eq('status','pending').order('created_at',{ascending:false}),
   supabase.from('memories').select('*').eq('status','approved').order('created_at',{ascending:false}),
   supabase.from('events').select('*').order('event_date',{ascending:true})
  ]);
   if(!active)return;
   if(p.error)notify('Erro ao carregar memórias pendentes: '+p.error.message); else setPending(p.data||[]);
   if(a.error)notify('Erro ao carregar memórias publicadas: '+a.error.message); else setPublished(a.data||[]);
   if(e.error)notify('Erro ao carregar eventos: '+e.error.message); else {setAllEvents(e.data||[]);setEvents((e.data||[]).filter(x=>(x.status||'published')==='published'));}
   const {data:files,error:filesError}=await supabase.storage.from('site-media').list('site',{limit:100,sortBy:{column:'created_at',order:'desc'}});
   if(active&&!filesError)setMediaFiles((files||[]).map(f=>({name:f.name,path:`site/${f.name}`,url:supabase.storage.from('site-media').getPublicUrl(`site/${f.name}`).data.publicUrl})));
  })();
  return()=>{active=false};
 },[session]);

 async function login(e){
  e.preventDefault();
  if(!supabase){notify('As variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY não foram carregadas neste deployment.');return;}
  const {data:result,error}=await supabase.auth.signInWithPassword({email,password});
  if(error){notify('Não foi possível entrar: '+error.message);return;}
  const {data:authorized,error:roleError}=await supabase.rpc('is_site_admin');
  if(roleError||!authorized){await supabase.auth.signOut();setSession(null);notify(roleError?'Execute a migração SQL de administração no Supabase antes de acessar o painel.':'Esta conta ainda não foi autorizada como administradora.');return;}
  setSession(result.session);notify('Acesso autorizado. Carregando painel…');
 }
 async function recoverPassword(){
  if(!supabase){notify('Supabase não está configurado.');return;}
  if(!email){notify('Digite seu e-mail para receber o link de recuperação.');return;}
  const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+'/admin'});
  notify(error?'Não foi possível enviar: '+error.message:'Link de recuperação enviado para seu e-mail.');
 }
 async function review(memory,status){
  const {error}=await supabase.from('memories').update({status}).eq('id',memory.id);
  if(error){notify('Erro ao atualizar memória: '+error.message);return;}
  setPending(items=>items.filter(x=>x.id!==memory.id));
  if(status==='approved')setPublished(items=>[memory,...items]);
  notify(status==='approved'?'Memória aprovada e publicada.':'Memória rejeitada.');
 }
 async function saveMemoryEdit(memory){
  const {error}=await supabase.from('memories').update(memoryDraft).eq('id',memory.id);
  if(error){notify('Erro ao editar memória: '+error.message);return;}
  const updated={...memory,...memoryDraft};
  setPending(items=>items.map(x=>x.id===memory.id?updated:x));
  setPublished(items=>items.map(x=>x.id===memory.id?updated:x));
  setMemoryEditing(null);notify('Memória atualizada.');
 }
 async function removePublished(memory){
  if(!window.confirm('Excluir esta memória publicada?'))return;
  const {error}=await supabase.from('memories').delete().eq('id',memory.id);
  if(error){notify('Erro ao excluir memória: '+error.message);return;}
  setPublished(items=>items.filter(x=>x.id!==memory.id));notify('Memória excluída.');
 }
 async function saveEvent(e){
  e.preventDefault();
  if(!supabase){notify('Supabase não está configurado.');return;}
  setSavingEvent(true);
  const payload={...draft,event_date:new Date(draft.event_date).toISOString(),status:draft.status||'published'};
  const result=editingId
   ? await supabase.from('events').update(payload).eq('id',editingId).select().single()
   : await supabase.from('events').insert(payload).select().single();
  setSavingEvent(false);
  if(result.error){notify('Erro ao salvar evento: '+result.error.message);return;}
  const updated=editingId?allEvents.map(x=>x.id===editingId?result.data:x):[...allEvents,result.data];
  setAllEvents(updated);setEvents(updated.filter(x=>(x.status||'published')==='published'));
  setDraft(emptyDraft);setEditingId(null);notify(editingId?'Evento atualizado.':'Evento cadastrado.');
 }
 async function deleteEvent(event){
  if(!window.confirm(`Excluir o evento “${event.title}”?`))return;
  const {error}=await supabase.from('events').delete().eq('id',event.id);
  if(error){notify('Erro ao excluir evento: '+error.message);return;}
  const updated=allEvents.filter(x=>x.id!==event.id);setAllEvents(updated);setEvents(updated.filter(x=>(x.status||'published')==='published'));notify('Evento excluído.');
 }
 async function uploadImage(path,file){
  if(!file)return;
  if(!supabase){notify('Supabase não está configurado.');return;}
  const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]/g,'-');
  const key=`site/${Date.now()}-${safe}`;
  const {error}=await supabase.storage.from('site-media').upload(key,file,{upsert:false,contentType:file.type});
  if(error){notify('Erro no upload: '+error.message);return;}
  const url=supabase.storage.from('site-media').getPublicUrl(key).data.publicUrl;
  updateAt(path,url);
  setMediaFiles(items=>[{name:key.split('/').pop(),path:key,url},...items]);
  notify('Imagem enviada. Salve a página para publicar a alteração.');
 }
 async function uploadEventImage(file){
  if(!file)return;
  if(!supabase){notify('Supabase não está configurado.');return;}
  const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]/g,'-');
  const key=`site/${Date.now()}-${safe}`;
  const {error}=await supabase.storage.from('site-media').upload(key,file,{upsert:false,contentType:file.type});
  if(error){notify('Erro no upload: '+error.message);return;}
  const url=supabase.storage.from('site-media').getPublicUrl(key).data.publicUrl;
  setDraft(current=>({...current,image_url:url}));
  setMediaFiles(items=>[{name:key.split('/').pop(),path:key,url},...items]);
  notify('Imagem do evento enviada.');
 }
 async function deleteMediaFile(file){
  if(!window.confirm(`Excluir o arquivo ${file.name} da biblioteca?`))return;
  const {error}=await supabase.storage.from('site-media').remove([file.path]);
  if(error){notify('Erro ao excluir arquivo: '+error.message);return;}
  setMediaFiles(items=>items.filter(x=>x.path!==file.path));notify('Arquivo excluído da biblioteca.');
 }
 async function uploadLibraryFile(file){
  if(!file)return;
  setMediaBusy(true);
  const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]/g,'-');
  const key=`site/${Date.now()}-${safe}`;
  const {error}=await supabase.storage.from('site-media').upload(key,file,{upsert:false,contentType:file.type});
  setMediaBusy(false);
  if(error){notify('Erro no upload: '+error.message);return;}
  const url=supabase.storage.from('site-media').getPublicUrl(key).data.publicUrl;
  setMediaFiles(items=>[{name:key.split('/').pop(),path:key,url},...items]);notify('Arquivo adicionado à biblioteca de mídia.');
 }
 const updateAt=(path,value)=>setData(prev=>{const next=JSON.parse(JSON.stringify(prev));let target=next;path.slice(0,-1).forEach(k=>target=target[k]);target[path[path.length-1]]=value;return next;});
 async function uploadMemoryFormBackground(file){
  if(!file)return;
  if(!supabase){notify('Configure o Supabase para enviar a imagem.');return;}
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)){notify('Formato inválido. Use JPG, JPEG, PNG ou WEBP.');return;}
  if(file.size>10*1024*1024){notify('A imagem deve ter no máximo 10 MB.');return;}
  setMemoryBgBusy(true);
  try{
   const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]/g,'-');
   const key=`site/memorias-form-${Date.now()}-${safe}`;
   const {error}=await supabase.storage.from('site-media').upload(key,file,{upsert:false,contentType:file.type});
   if(error)throw error;
   const url=supabase.storage.from('site-media').getPublicUrl(key).data.publicUrl;
   const current=data.memorias.formBackground||{};
   updateAt(['memorias','formBackground'],{...current,image:url});
   notify('Imagem enviada. Clique em “Salvar e publicar” para aplicar no site.');
  }catch(error){notify('Falha no upload: '+error.message);}
  finally{setMemoryBgBusy(false);}
 }
 async function removeMemoryFormBackground(){
  const current=data.memorias.formBackground||{};
  updateAt(['memorias','formBackground'],{...current,image:''});
  notify('Imagem removida da configuração. Clique em “Salvar e publicar” para confirmar.');
 }

 const imageField=key=>/(image|photo|logo|imagem|foto|capa)/i.test(String(key));
 const makeNewItem=(value,path=[])=>{
  if(Array.isArray(value)){const name=String(path[path.length-1]||'');const templates={projects:{title:'NOVO PROJETO',subtitle:'',gallery:[{image:''}],textLeft:'',textRight:'',detailsTitle:'',detailsText:'',banner:''},gallery:{image:'',caption:''},items:path.includes('acervo')?{title:'',meta:'',text:'',image:''}:{title:'',text:'',image:''},team:{title:'',text:''},teamDesktop:{name:'',role:'',text:''},milestones:{year:'',title:'',text:'',columns:[],items:[]},columns:'',milestoneGallery:{image:''},support:{title:'',text:''},nav:{id:'',label:''}};return templates[name]||'Novo item';}
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,Array.isArray(v)?[]:v&&typeof v==='object'?makeNewItem(v,[...path,k]):typeof v==='number'?0:typeof v==='boolean'?false:'']));
  return '';
 };
 function editor(value,path,label){
  const key=String(path[path.length-1]??label);
  if(Array.isArray(value))return <div className="cms-array" key={path.join('.')}>
   <div className="cms-array-head"><div><h4>{label}</h4><small>{value.length} item(ns)</small></div><button type="button" onClick={()=>updateAt(path,[...value, value.length?makeNewItem(value[0],path):makeNewItem(value,path)])}><Plus size={15}/> Adicionar item</button></div>
   {value.map((item,index)=><div className="cms-array-item" key={index}><div className="cms-array-title"><b>{label} {index+1}</b><div className="cms-array-actions"><button type="button" disabled={index===0} onClick={()=>{const next=[...value];[next[index-1],next[index]]=[next[index],next[index-1]];updateAt(path,next);}}>↑ Subir</button><button type="button" disabled={index===value.length-1} onClick={()=>{const next=[...value];[next[index+1],next[index]]=[next[index],next[index+1]];updateAt(path,next);}}>↓ Descer</button><button type="button" className="icon-danger" onClick={()=>{if(window.confirm(`Remover ${label.toLowerCase()} ${index+1}?`))updateAt(path,value.filter((_,i)=>i!==index));}}><Trash2 size={15}/> Remover</button></div></div>{editor(item,[...path,index],`${label} ${index+1}`)}</div>)}
  </div>;
  if(value&&typeof value==='object')return <fieldset className="cms-fieldset" key={path.join('.')}><legend>{label}</legend><div className="cms-fields">{Object.entries(value).map(([k,v])=>editor(v,[...path,k],({headingFont:'Fonte dos títulos principais — Google Fonts',bodyFont:'Fonte dos textos gerais — Google Fonts',ribbonFont:'Fonte das faixas e legendas — Google Fonts',dateFont:'Fonte das datas e anos — Google Fonts',cardFont:'Fonte dos títulos dos cards — Google Fonts',navFont:'Fonte do menu — Google Fonts',bodySize:'Tamanho dos textos gerais (px)',headingSize:'Tamanho dos títulos principais (px)',sectionTitleSize:'Tamanho dos títulos de seção (px)',ribbonSize:'Tamanho dos títulos nas faixas (px)',bandSize:'Tamanho dos textos das faixas (px)',dateSize:'Tamanho das datas e anos (px)',cardTitleSize:'Tamanho dos títulos dos cards (px)',cardTextSize:'Tamanho dos textos dos cards (px)',navSize:'Tamanho dos itens do menu (px)',buttonSize:'Tamanho dos textos dos botões (px)',acervo:'Cor dos cards do Acervo',projects:'Cor dos cards de Projetos especiais',support:'Cor dos cards/blocos de Apoio',memories:'Cor dos cards de Memórias',events:'Cor dos cards de eventos',team:'Cor dos cards da equipe',timeline:'Cor dos cards da linha do tempo',ribbons:'Cor das faixas e legendas',bands:'Cor das faixas de destaque',historyTitle:'Título Nossa História',historyImage:'Fotografia principal da história',history1:'1º parágrafo — desktop à esquerda / mobile primeiro',history2:'2º parágrafo — desktop à direita / mobile segundo',visitImage:'Segunda fotografia da história',historyCaption:'Legenda da segunda fotografia',history3:'3º parágrafo — desktop à esquerda / mobile terceiro',history4:'4º parágrafo — desktop à direita / mobile quarto',teamTitle:'Título da equipe',teamImage:'Fotografia principal da equipe',teamDesktop:'Integrantes da equipe (desktop)',name:'Nome do integrante',role:'Cargo/função',columns:'Acontecimentos de 2021 (quatro textos independentes)',milestonesDesktop:'Linha do tempo desktop (2021–2026)',milestoneGallery:'Galeria dos principais marcos (4 imagens)',year:'Ano do marco',items:'Acontecimentos (um item por linha)',callout:'Texto da faixa vermelha de destaque',projects:'Projetos especiais (ordem de exibição)',gallery:'Galeria de imagens do projeto',textLeft:'Texto — coluna esquerda',textRight:'Texto — coluna direita',subtitle:'Subtítulo do projeto',detailsTitle:'Título de seção complementar',detailsText:'Texto complementar',banner:'Texto da faixa vermelha',caption:'Legenda da imagem'}[k]||k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase()))))}</div></fieldset>;
  if(typeof value==='boolean')return <label className="cms-field" key={path.join('.')}><span>{label}</span><input type="checkbox" checked={value} onChange={e=>updateAt(path,e.target.checked)}/></label>;
  const long=String(value??'').length>90||/(text|intro|description|body|credits|callout|placeholder|content|texto|descri|relato)/i.test(key);
  const color=(/(color|primary|gold|paper|ink|red)/i.test(key)||path.includes('cardColors')||path.includes('formColors'))&&/^#?[0-9a-f]{3,8}$/i.test(String(value||''));
  return <label className="cms-field" key={path.join('.')}><span>{label}</span>
   {imageField(key)?<><input value={value||''} onChange={e=>updateAt(path,e.target.value)} placeholder="URL da imagem"/><div className="cms-upload"><input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>uploadImage(path,e.target.files?.[0])}/><Upload size={15}/> Enviar/substituir imagem</div>{value&&<><img className="cms-image-preview" src={value} alt={`Prévia: ${label}`}/><button type="button" className="cms-remove-image" onClick={()=>updateAt(path,'')}>Remover imagem</button></>}</>:
   color?<div className="cms-color-input"><input type="color" value={String(value).startsWith('#')?value:'#000000'} onChange={e=>updateAt(path,e.target.value)}/><input value={value??''} onChange={e=>updateAt(path,e.target.value)} /></div>:
   long?<textarea rows={4} value={value??''} onChange={e=>updateAt(path,e.target.value)}/>:<input value={value??''} onChange={e=>updateAt(path,e.target.value)}/>}</label>;
 }
 const home=data.home;
 const moveIn=(path,list,i,dir)=>{const n=[...list];const j=i+dir;if(j<0||j>=n.length)return;[n[i],n[j]]=[n[j],n[i]];updateAt(path,n);};
 const rowActions=(path,list,i,what)=><div className="cms-array-actions"><button type="button" disabled={i===0} onClick={()=>moveIn(path,list,i,-1)}>↑ Subir</button><button type="button" disabled={i===list.length-1} onClick={()=>moveIn(path,list,i,1)}>↓ Descer</button><button type="button" className="icon-danger" onClick={()=>{if(window.confirm(`Remover ${what}?`))updateAt(path,list.filter((_,k)=>k!==i));}}><Trash2 size={15}/> Remover</button></div>;
 const textField=(path,label,value,rows)=><label className="cms-field" key={path.join('.')}><span>{label}</span>{rows?<textarea rows={rows} value={value??''} onChange={e=>updateAt(path,e.target.value)}/>:<input value={value??''} onChange={e=>updateAt(path,e.target.value)}/>}</label>;
 const listEditor=(path,list,label,rows,addLabel)=>{const arr=Array.isArray(list)?list:[];return <div className="cms-array"><div className="cms-array-head"><div><h4>{label}</h4><small>{arr.length} item(ns)</small></div><button type="button" onClick={()=>updateAt(path,[...arr,''])}><Plus size={15}/> {addLabel||'Adicionar'}</button></div>{arr.map((item,i)=><div className="cms-array-item" key={i}><div className="cms-array-title"><b>{label} {i+1}</b>{rowActions(path,arr,i,`${label.toLowerCase()} ${i+1}`)}</div><textarea rows={rows||2} value={item??''} onChange={e=>updateAt([...path,i],e.target.value)}/></div>)}{arr.length===0&&<small>Nenhum item cadastrado.</small>}</div>;};
 const teamList=Array.isArray(home.teamDesktop)?home.teamDesktop:[];
 const teamEditor=<><h2>Sobre Nós — Equipe</h2><p className="cms-editor-help">Título, fotografia vertical e integrantes da seção “Conheça a atual equipe da casa” (desktop e mobile). No desktop os integrantes aparecem em duas colunas; no mobile, em três colunas, na ordem abaixo.</p>
  <fieldset className="cms-fieldset"><legend>Título e fotografia</legend><div className="cms-fields">{textField(['home','teamTitle'],'Título da seção',home.teamTitle)}{editor(home.teamImage,['home','teamImage'],'Fotografia principal da equipe (vertical)')}</div></fieldset>
  <div className="cms-array"><div className="cms-array-head"><div><h4>Integrantes</h4><small>{teamList.length} integrante(s)</small></div><button type="button" onClick={()=>updateAt(['home','teamDesktop'],[...teamList,{name:'',role:'',text:''}])}><Plus size={15}/> Adicionar integrante</button></div>
  {teamList.map((p,i)=><div className="cms-array-item" key={i}><div className="cms-array-title"><b>Integrante {i+1}{p.name?` — ${p.name}`:''}</b>{rowActions(['home','teamDesktop'],teamList,i,`o integrante ${i+1}`)}</div><div className="cms-fields">{textField(['home','teamDesktop',i,'name'],'Nome',p.name)}{textField(['home','teamDesktop',i,'role'],'Cargo / função',p.role)}</div>{textField(['home','teamDesktop',i,'text'],'Descrição',p.text,4)}</div>)}</div></>;
 const galleryLabels=['Primeira fotografia — linha 1, esquerda (larga)','Segunda fotografia — linha 1, direita','Terceira fotografia — linha 2, esquerda (vertical)','Quarta fotografia — linha 2, direita (larga)'];
 const galleryList=Array.from({length:4},(_,i)=>home.milestoneGallery?.[i]||{image:''});
 const galleryEditor=<><h2>Sobre Nós — Galeria dos Principais Marcos</h2><p className="cms-editor-help">Quatro espaços de fotografia com proporções fixas (o site recorta a imagem para preencher o espaço, sem distorcer). Envie um arquivo, cole uma URL, substitua ou remova. Sem imagem, o site mostra um espaço cinza neutro.</p>
  <fieldset className="cms-fieldset"><legend>Título</legend><div className="cms-fields">{textField(['home','milestonesTitle'],'Título da seção',home.milestonesTitle)}</div></fieldset>
  {galleryList.map((g,i)=><fieldset className="cms-fieldset" key={i}><legend>{galleryLabels[i]}</legend><div className="cms-fields">{editor(g.image,['home','milestoneGallery',i,'image'],`Fotografia ${i+1}`)}</div></fieldset>)}</>;
 const years=Array.isArray(home.milestonesDesktop)?home.milestonesDesktop:[];
 const yp=['home','milestonesDesktop'];
 const timelineEditor=<><h2>Sobre Nós — Linha do tempo</h2><p className="cms-editor-help">Um bloco por ano. Cada ano tem faixa vermelha (ano), título, texto introdutório e lista de acontecimentos. Para destacar uma parte do texto em negrito, coloque-a entre dois asteriscos: **assim**. Para o formato em colunas lado a lado (como em 2021), preencha “Textos em colunas”: nesse caso a lista de acontecimentos não é exibida.</p>
  {years.map((m,i)=><details className="cms-year" key={i}><summary>{m.year||'Novo ano'} — {m.title||'Sem título'}</summary><div className="cms-year-body">
   {rowActions(yp,years,i,`o ano ${m.year||i+1}`)}
   <div className="cms-fields">{textField([...yp,i,'year'],'Ano (faixa vermelha)',m.year)}{textField([...yp,i,'title'],'Título do marco',m.title)}</div>
   {textField([...yp,i,'text'],'Texto introdutório',m.text,3)}
   {listEditor([...yp,i,'items'],m.items,'Acontecimento',2,'Adicionar acontecimento')}
   {listEditor([...yp,i,'columns'],m.columns,'Texto em coluna',3,'Adicionar texto em coluna')}
  </div></details>)}
  <div className="cms-array-head"><button type="button" onClick={()=>updateAt(yp,[...years,{year:'',title:'',text:'',columns:[],items:[]}])}><Plus size={15}/> Adicionar ano</button></div></>;
 const {teamTitle:_a,teamImage:_b,teamDesktop:_c,milestonesTitle:_d,milestoneGallery:_e,milestonesDesktop:_f,heroDesktopX:_gx,heroDesktopY:_gy,heroDesktopZoom:_gz,heroMobileX:_mx,heroMobileY:_my,heroMobileZoom:_mz,...homeRest}=data.home;

 const [projOpen,setProjOpen]=useState(null),[projDrag,setProjDrag]=useState(null),[imgDrag,setImgDrag]=useState(null),[projBusy,setProjBusy]=useState(null);
 const projects=Array.isArray(data.projetos?.projects)?data.projetos.projects:[];
 const newId=()=>'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 useEffect(()=>{
  if(projects.some(x=>!x.id))setData(prev=>({...prev,projetos:{...prev.projetos,projects:(prev.projetos.projects||[]).map(x=>x.id?x:{...x,id:newId()})}}));
 },[projects.length,data.projetos?.projects]);
 /* ---- Banner de cada página (Acervo e Projetos Especiais): referência própria em data[page].heroImage ---- */
 const [bannerBusy,setBannerBusy]=useState(null);
 async function uploadPageBanner(page,file){
  if(!file)return;
  if(!supabase){notify('Supabase não está configurado neste site.');return;}
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)){notify('Formato não aceito. Use JPG, PNG ou WebP.');return;}
  if(file.size>10*1024*1024){notify('A imagem ultrapassa o limite de 10 MB.');return;}
  setBannerBusy(page);
  try{
   const safe=file.name.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9._-]/g,'-');
   const key=`site/banner-${page}-${Date.now()}-${safe}`;
   const {error}=await supabase.storage.from('site-media').upload(key,file,{upsert:false,contentType:file.type});
   if(error)throw error;
   const url=supabase.storage.from('site-media').getPublicUrl(key).data.publicUrl;
   updateAt([page,'heroImage'],url);
   setMediaFiles(items=>[{name:key.split('/').pop(),path:key,url},...items]);
   notify('Imagem enviada. Confira a prévia e clique em “Salvar banner” para publicar.');
  }catch(error){notify('Falha no upload: '+(error?.message||'erro inesperado.'));}
  finally{setBannerBusy(null);}
 }
 function removePageBanner(page){
  if(!data[page]?.heroImage)return;
  if(!window.confirm('Remover a imagem deste banner? O painel continua com as mesmas dimensões, sem imagem, até você enviar outra.'))return;
  updateAt([page,'heroImage'],'');
  notify('Imagem removida. Clique em “Salvar banner” para confirmar.');
 }
 const bannerManager=(page,pageLabel,variant,titleClass)=>{
  const img=data[page]?.heroImage||'',busy=bannerBusy===page,title=data[page]?.title;
  return <fieldset className="cms-fieldset banner-manager"><legend>Banner da página {pageLabel}</legend>
   <p className="cms-editor-help">Imagem do painel principal da página pública <b>{pageLabel}</b>. Esta imagem é exclusiva desta página. O tamanho do painel é fixo, definido pelo site: a imagem preenche todo o espaço, sem distorcer (as bordas podem ser cortadas).</p>
   <div className="banner-preview-grid">
    <div><h4>Desktop</h4><PageBanner variant={variant} titleClass={titleClass} title={title} image={img} preview="desktop"/></div>
    <div><h4>Celular</h4><PageBanner variant={variant} titleClass={titleClass} title={title} image={img} preview="mobile"/></div>
   </div>
   {!img&&<p className="cms-editor-help">Nenhuma imagem no momento.</p>}
   <div className="memory-bg-actions">
    <label className="media-upload-box"><Upload size={20}/><b>{busy?'Enviando imagem…':img?'Substituir imagem':'Enviar imagem'}</b><span>JPG, PNG ou WebP · até 10 MB</span><input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{uploadPageBanner(page,e.target.files?.[0]);e.target.value='';}}/></label>
    {img&&<button type="button" className="icon-danger" onClick={()=>removePageBanner(page)}><Trash2 size={15}/> Remover imagem</button>}
   </div>
   <button type="button" className="red-btn" onClick={save}><Save size={16}/> Salvar banner</button>
  </fieldset>;
 };
 const pPath=['projetos','projects'];
 const moveItem=(path,list,from,to)=>{if(from===to||from==null||to<0||to>=list.length)return;const n=[...list];const [it]=n.splice(from,1);n.splice(to,0,it);updateAt(path,n);};
 const addProject=()=>{const id=newId();updateAt(pPath,[...projects,{id,title:'NOVO PROJETO',subtitle:'',gallery:[],textLeft:'',textRight:'',detailsTitle:'',detailsText:'',banner:''}]);setProjOpen(id);notify('Projeto adicionado ao final da lista. Preencha os campos e clique em “Salvar e publicar”.');};
 const removeProject=(project,index)=>{if(!window.confirm(`Excluir o projeto “${project.title||'sem título'}”? Ele sairá do site depois de “Salvar e publicar”.`))return;updateAt(pPath,projects.filter((_,k)=>k!==index));notify('Projeto removido da lista. Clique em “Salvar e publicar” para confirmar.');};
 async function uploadProjectImages(index,files,replaceAt=null){
  const list=Array.from(files||[]);if(!list.length)return;
  if(!supabase){notify('Supabase não está configurado.');return;}
  setProjBusy(`${index}`);
  const urls=[];
  for(const file of list){
   if(!['image/jpeg','image/png','image/webp'].includes(file.type)){notify(`“${file.name}”: formato inválido. Use JPG, PNG ou WEBP.`);continue;}
   if(file.size>10*1024*1024){notify(`“${file.name}” passa de 10 MB.`);continue;}
   const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]/g,'-');
   const key=`site/projetos-${Date.now()}-${urls.length}-${safe}`;
   const {error}=await supabase.storage.from('site-media').upload(key,file,{upsert:false,contentType:file.type});
   if(error){notify('Erro no upload: '+error.message);continue;}
   const url=supabase.storage.from('site-media').getPublicUrl(key).data.publicUrl;
   urls.push(url);setMediaFiles(items=>[{name:key.split('/').pop(),path:key,url},...items]);
  }
  setProjBusy(null);
  if(!urls.length)return;
  setData(prev=>{const next=JSON.parse(JSON.stringify(prev));const g=next.projetos.projects[index].gallery||[];
   if(replaceAt!=null&&g[replaceAt])g[replaceAt]={...g[replaceAt],image:urls[0]};else urls.forEach(u=>g.push({image:u,caption:''}));
   next.projetos.projects[index].gallery=g;return next;});
  notify(`${urls.length} imagem(ns) enviada(s). Clique em “Salvar e publicar” para aplicar no site.`);
 }
 const projectField=(index,key,label,rows)=><label className="cms-field" key={key}><span>{label}</span>{rows?<textarea rows={rows} value={projects[index][key]??''} onChange={e=>updateAt([...pPath,index,key],e.target.value)}/>:<input value={projects[index][key]??''} onChange={e=>updateAt([...pPath,index,key],e.target.value)}/>}</label>;
 const projectsEditor=<><h2>Projetos Especiais</h2>
  <p className="cms-editor-help">Adicione, edite, exclua e reordene os projetos (arraste pelo cabeçalho do cartão ou use ↑ ↓). A ordem desta lista é a ordem exibida no site. Cada imagem aparece na proporção original: as fotos são organizadas em linhas de duas, e fotos verticais ou horizontais se ajustam sozinhas. Nos textos, linhas iniciadas por “•” viram lista. Depois de alterar, clique em <b>Salvar e publicar</b>.</p>
  <fieldset className="cms-fieldset"><legend>Cabeçalho da página</legend><div className="cms-fields">{editor(data.projetos.title,['projetos','title'],'Título da página')}</div></fieldset>
  {bannerManager('projetos','Projetos Especiais','projects-hero','projects-hero-title')}
  <div className="cms-array"><div className="cms-array-head"><div><h4>Projetos</h4><small>{projects.length} projeto(s)</small></div><button type="button" onClick={addProject}><Plus size={15}/> Adicionar projeto</button></div>
  {projects.map((project,index)=>{const open=projOpen===project.id;const gallery=Array.isArray(project.gallery)?project.gallery:[];
   return <div className={`cms-project${open?' open':''}${projDrag===index?' dragging':''}`} key={project.id||index} onDragOver={e=>{if(projDrag!=null)e.preventDefault();}} onDrop={e=>{if(projDrag!=null){e.preventDefault();moveItem(pPath,projects,projDrag,index);setProjDrag(null);}}}>
    <div className="cms-project-head" draggable onDragStart={()=>setProjDrag(index)} onDragEnd={()=>setProjDrag(null)}>
     <span className="cms-drag" title="Arraste para reordenar">⠿</span>
     <button type="button" className="cms-project-title" onClick={()=>setProjOpen(open?null:project.id)}><b>{index+1}. {project.title||'Projeto sem título'}</b><small>{gallery.filter(g=>g.image).length} imagem(ns) {open?'▲':'▼'}</small></button>
     <div className="cms-array-actions"><button type="button" disabled={index===0} onClick={()=>moveItem(pPath,projects,index,index-1)}>↑ Subir</button><button type="button" disabled={index===projects.length-1} onClick={()=>moveItem(pPath,projects,index,index+1)}>↓ Descer</button><button type="button" className="icon-danger" onClick={()=>removeProject(project,index)}><Trash2 size={15}/> Excluir</button></div>
    </div>
    {open&&<div className="cms-project-body">
     <div className="cms-fields">{projectField(index,'title','Título do projeto')}{projectField(index,'subtitle','Subtítulo (opcional)')}</div>
     <div className="cms-array"><div className="cms-array-head"><div><h4>Imagens do projeto</h4><small>{gallery.length} imagem(ns) — arraste para reordenar; a ordem define as linhas de duas imagens</small></div>
      <label className="cms-upload cms-upload-inline"><input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={e=>{uploadProjectImages(index,e.target.files);e.target.value='';}}/><Upload size={15}/> {projBusy===`${index}`?'Enviando…':'Adicionar imagens (uma ou várias)'}</label></div>
      <div className="cms-thumbs">{gallery.map((g,gi)=><div className={`cms-thumb${imgDrag&&imgDrag.p===index&&imgDrag.i===gi?' dragging':''}`} key={gi} draggable onDragStart={()=>setImgDrag({p:index,i:gi})} onDragEnd={()=>setImgDrag(null)} onDragOver={e=>{if(imgDrag&&imgDrag.p===index)e.preventDefault();}} onDrop={e=>{if(imgDrag&&imgDrag.p===index){e.preventDefault();moveItem([...pPath,index,'gallery'],gallery,imgDrag.i,gi);setImgDrag(null);}}}>
       <div className="cms-thumb-img">{g.image?<img src={g.image} alt={g.caption||`Imagem ${gi+1}`}/>:<span>Sem imagem</span>}</div>
       <input value={g.image||''} placeholder="URL da imagem" onChange={e=>updateAt([...pPath,index,'gallery',gi,'image'],e.target.value)}/>
       <input value={g.caption||''} placeholder="Legenda / texto alternativo" onChange={e=>updateAt([...pPath,index,'gallery',gi,'caption'],e.target.value)}/>
       <div className="cms-thumb-actions"><label className="cms-upload"><input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{uploadProjectImages(index,e.target.files,gi);e.target.value='';}}/>Trocar</label>
        <button type="button" disabled={gi===0} onClick={()=>moveItem([...pPath,index,'gallery'],gallery,gi,gi-1)}>←</button><button type="button" disabled={gi===gallery.length-1} onClick={()=>moveItem([...pPath,index,'gallery'],gallery,gi,gi+1)}>→</button>
        <button type="button" className="icon-danger" onClick={()=>{if(window.confirm(`Remover a imagem ${gi+1}?`))updateAt([...pPath,index,'gallery'],gallery.filter((_,k)=>k!==gi));}}><Trash2 size={14}/></button></div>
      </div>)}</div>
      {!gallery.length&&<small>Nenhuma imagem. Use “Adicionar imagens”.</small>}
     </div>
     <div className="cms-fields">{projectField(index,'textLeft','Texto — coluna esquerda',6)}{projectField(index,'textRight','Texto — coluna direita (use “•” para listas)',6)}</div>
     <div className="cms-fields">{projectField(index,'detailsTitle','Título da seção na coluna direita (opcional)')}{projectField(index,'detailsText','Texto complementar na coluna direita (opcional)',3)}</div>
     {projectField(index,'banner','Faixa vermelha abaixo do projeto (opcional)')}
    </div>}
   </div>})}
  {!projects.length&&<small>Nenhum projeto cadastrado.</small>}
  <div className="cms-array-head"><button type="button" onClick={addProject}><Plus size={15}/> Adicionar projeto</button></div></div></>;
 const sections=[['dashboard','Visão geral',LayoutDashboard],['home','Página inicial',FileText],['sobre-equipe','Sobre Nós — Equipe',FileText],['sobre-galeria','Sobre Nós — Galeria',Images],['sobre-timeline','Sobre Nós — Linha do tempo',CalendarDays],['acervo','Acervo',Images],['programacao','Gerenciar Programação',CalendarDays],['projetos','Projetos especiais',FileText],['memorias','Memórias — Moderação',Images],['memorias-fundo','Memórias — Fundo do formulário',ImageIcon],['support','Apoio e rodapé',Settings],['nav','Menu e identidade',Settings],['theme','Aparência e cores',Settings],['media','Biblioteca de mídia',ImageIcon]];
 const current=tab==='home'?data.home:tab==='acervo'?data.acervo:tab==='programacao'?data.programacao:tab==='projetos'?data.projetos:tab==='memorias'||tab==='memorias-fundo'?data.memorias:tab==='support'?{support:data.support,footer:data.footer}:tab==='nav'?{brand:data.brand,nav:data.nav}:tab==='theme'?{theme:data.theme}:null;
 if(!session)return <section className="admin-login wp-login"><div className="wp-login-brand"><div className="wp-login-logo official-logo-crop"><img src="/assets/CCJT_marca.png" alt="Casa de Cultura Juarez Teixeira"/></div><span>PAINEL DE ADMINISTRAÇÃO</span></div><form onSubmit={login}><LogIn/><h1>Acessar o painel</h1><p>Entre com o e-mail e a senha da conta autorizada da Casa de Cultura.</p><input type="email" placeholder="E-mail" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/><input type="password" placeholder="Senha" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button className="red-btn" type="submit">Entrar no painel</button><button type="button" className="wp-forgot" onClick={recoverPassword}>Esqueci minha senha</button><a className="wp-back-site" href="/">Voltar ao site</a></form></section>;
 const acervoItems=Array.isArray(data.acervo.items)?data.acervo.items:[];
 const storagePathFromUrl=url=>{const marker='/site-media/';const at=String(url||'').indexOf(marker);return at<0?null:decodeURIComponent(String(url).slice(at+marker.length).split('?')[0]);};
 async function uploadAcervoImage(file,index){
  if(!file)return;
  if(!supabase){notify('Não foi possível enviar: o Supabase não está configurado neste site.');return;}
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)){
   notify('Formato não aceito. Escolha uma imagem JPG, PNG ou WebP.');return;
  }
  if(file.size>10*1024*1024){
   notify('A imagem ultrapassa o limite de 10 MB. Reduza o arquivo e tente novamente.');return;
  }
  if(!acervoItems[index]){
   notify('Este objeto não está mais disponível. Atualize o painel e tente novamente.');return;
  }

  setAcervoUploadingIndex(index);
  try{
   const {data:authData,error:authError}=await supabase.auth.getSession();
   if(authError)throw authError;
   if(!authData?.session){
    throw new Error('Sua sessão expirou. Saia do painel, entre novamente e tente enviar a fotografia.');
   }

   const extension=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'')||'jpg';
   const unique=typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`;
   const key=`acervo/${authData.session.user.id}/${unique}.${extension}`;
   const {error:uploadError}=await supabase.storage.from('site-media').upload(key,file,{
    cacheControl:'3600',
    upsert:false,
    contentType:file.type
   });
   if(uploadError){
    if(uploadError.message?.toLowerCase().includes('bucket not found')){
     throw new Error('O armazenamento site-media não existe no Supabase. Execute a configuração de Storage indicada no arquivo supabase/admin-migration.sql.');
    }
    if(uploadError.message?.toLowerCase().includes('row-level security')||uploadError.message?.toLowerCase().includes('permission')){
     throw new Error('O Supabase bloqueou o envio por falta de permissão. Execute novamente supabase/admin-migration.sql no SQL Editor e confirme que sua conta está cadastrada como administradora.');
    }
    throw uploadError;
   }

   const {data:publicData}=supabase.storage.from('site-media').getPublicUrl(key);
   const imageUrl=publicData?.publicUrl;
   if(!imageUrl)throw new Error('O arquivo foi enviado, mas não foi possível gerar o endereço público da fotografia.');

   // Salva o endereço da imagem no mesmo registro usado pelo site público.
   const nextData=JSON.parse(JSON.stringify(data));
   nextData.acervo.items[index]={...nextData.acervo.items[index],image:imageUrl};
   const {error:saveError}=await supabase.from('site_content').upsert({
    id:'main',
    content:nextData,
    updated_at:new Date().toISOString()
   });
   if(saveError){
    await supabase.storage.from('site-media').remove([key]);
    throw new Error(`A fotografia foi enviada, mas não foi possível vinculá-la ao objeto: ${saveError.message}. Verifique as permissões da tabela site_content.`);
   }

   setData(nextData);
   setMediaFiles(items=>[{name:file.name,path:key,url:imageUrl},...items]);
   notify('Fotografia enviada e publicada no Acervo com sucesso.');
  }catch(error){
   console.error('Falha no upload da fotografia do Acervo:',error);
   notify('Não foi possível enviar a fotografia: '+(error?.message||'erro inesperado.'));
  }finally{
   setAcervoUploadingIndex(null);
  }
 }
 function removeAcervoImage(index){
  if(!acervoItems[index]?.image)return;
  if(!window.confirm('Remover a fotografia deste objeto?'))return;
  updateAt(['acervo','items',index,'image'],'');notify('Fotografia removida da publicação. O arquivo permanece na biblioteca de mídia. Salve para publicar.');
 }
 function removeAcervoItem(index){
  const item=acervoItems[index];if(!window.confirm(`Excluir o objeto “${item?.title||`Objeto ${index+1}`}”?`))return;
  updateAt(['acervo','items'],acervoItems.filter((_,i)=>i!==index));notify('Objeto removido. A fotografia, se houver, permanece na biblioteca de mídia. Salve para publicar.');
 }
 const acervoEditor=<>{bannerManager('acervo','Acervo','inner-hero','hero-title')}<div className="wp-section-heading"><div><h2>Objetos do acervo</h2><p>Cadastre fotografias, legendas e textos. A ordem abaixo é a mesma da página pública.</p></div><span className="wp-count">{acervoItems.length} objeto(s)</span></div><fieldset className="cms-fieldset"><legend>Apresentação do acervo</legend><div className="cms-fields">{textField(['acervo','intro'],'Texto de apresentação',data.acervo.intro,3)}</div></fieldset><div className="cms-array"><div className="cms-array-head"><div><h4>Objetos cadastrados</h4><small>Adicione, edite, remova ou reorganize os objetos</small></div><button type="button" onClick={()=>updateAt(['acervo','items'],[...acervoItems,{title:'',meta:'',text:'',image:''}])}><Plus size={15}/> Adicionar objeto</button></div>{acervoItems.map((it,i)=><div className="cms-array-item" key={i}><div className="cms-array-title"><b>Objeto {i+1}{it.title?' — '+it.title:''}</b><div className="cms-array-actions"><button type="button" disabled={i===0} onClick={()=>moveIn(['acervo','items'],acervoItems,i,-1)}>↑ Subir</button><button type="button" disabled={i===acervoItems.length-1} onClick={()=>moveIn(['acervo','items'],acervoItems,i,1)}>↓ Descer</button><button type="button" className="icon-danger" onClick={()=>removeAcervoItem(i)}><Trash2 size={15}/> Excluir</button></div></div><div className="cms-fields">{textField(['acervo','items',i,'title'],'Título / legenda',it.title)}{textField(['acervo','items',i,'meta'],'Crédito / informação complementar',it.meta)}</div><label className="cms-field"><span>Fotografia do objeto</span><div className="cms-upload"><input type="file" accept="image/jpeg,image/png,image/webp" disabled={acervoUploadingIndex===i} onChange={e=>{const file=e.target.files?.[0];uploadAcervoImage(file,i);e.target.value="";}}/><Upload size={15}/> {acervoUploadingIndex===i?"Enviando fotografia…":"Selecionar fotografia (JPG, PNG ou WebP · até 10 MB)"}</div>{it.image&&<><img className="cms-image-preview" src={it.image} alt={`Prévia do objeto ${i+1}`}/><button type="button" className="cms-remove-image" onClick={()=>removeAcervoImage(i)}>Remover fotografia</button></>}</label>{textField(['acervo','items',i,'text'],'Texto explicativo',it.text,5)}</div>)}</div><p className="cms-editor-help">As fotografias ficam armazenadas no Supabase Storage. Clique em “Salvar alterações” para publicar títulos, legendas, textos e a ordem dos objetos.</p></>;

 const memoryBg=data.memorias.formBackground||{};
 const memoryBackgroundEditor=<><h2>Tipografia e cores do formulário de Memórias</h2><p className="cms-editor-help">Personalize separadamente os textos, títulos, campos e cartões do formulário público de Memórias.</p><fieldset className="cms-fieldset"><legend>Fonte e tamanhos</legend>{editor(data.memorias.formStyle||{font:'DM Sans',titleSize:28,textSize:15,labelSize:14,fieldSize:14,dateSize:13,cardTitleSize:18,cardTextSize:14},['memorias','formStyle'],'Estilo do formulário')}</fieldset><fieldset className="cms-fieldset"><legend>Cores do formulário</legend>{editor(data.memorias.formColors||{form:'#f0f2f1',field:'#ffffff',typeCard:'#ffffff',publishedCard:'#f4f1ef',text:'#171515',accent:'#c9000b'},['memorias','formColors'],'Cores dos elementos')}</fieldset><h2>Imagem de fundo do formulário de Memórias</h2>
  <p className="cms-editor-help">Altere exclusivamente a imagem atrás do formulário “Deixar Meu Registro e Memória”. A imagem é enviada ao Supabase Storage e a configuração é salva junto ao conteúdo do site.</p>
  <div className="memory-bg-admin">
   <div className="memory-bg-preview">{memoryBg.image?<img src={memoryBg.image} alt="Prévia do fundo do formulário de Memórias"/>:<div className="memory-bg-empty">Nenhuma imagem personalizada. O fundo atual do site será mantido.</div>}</div>
   <div className="memory-bg-actions">
    <label className="media-upload-box"><Upload size={20}/><b>{memoryBgBusy?'Enviando imagem…':memoryBg.image?'Substituir imagem':'Enviar imagem'}</b><span>JPG, JPEG, PNG ou WEBP · até 10 MB</span><input type="file" accept="image/jpeg,image/png,image/webp" disabled={memoryBgBusy} onChange={e=>{uploadMemoryFormBackground(e.target.files?.[0]);e.target.value='';}}/></label>
    {memoryBg.image&&<button type="button" className="icon-danger" onClick={removeMemoryFormBackground}>Excluir imagem personalizada</button>}
   </div>
  </div>
  <div className="memory-bg-controls">
   <h3>Enquadramento — desktop</h3>
   <label>Posição horizontal <output>{memoryBg.desktopPositionX??50}%</output><input type="range" min="0" max="100" value={memoryBg.desktopPositionX??50} onChange={e=>updateAt(['memorias','formBackground','desktopPositionX'],Number(e.target.value))}/></label>
   <label>Posição vertical <output>{memoryBg.desktopPositionY??50}%</output><input type="range" min="0" max="100" value={memoryBg.desktopPositionY??50} onChange={e=>updateAt(['memorias','formBackground','desktopPositionY'],Number(e.target.value))}/></label>
   <label>Zoom <output>{memoryBg.desktopZoom??100}%</output><input type="range" min="100" max="200" step="5" value={memoryBg.desktopZoom??100} onChange={e=>updateAt(['memorias','formBackground','desktopZoom'],Number(e.target.value))}/></label>
   <label>Preenchimento<select value={memoryBg.desktopFit||'cover'} onChange={e=>updateAt(['memorias','formBackground','desktopFit'],e.target.value)}><option value="cover">Preencher (cover)</option><option value="contain">Mostrar imagem inteira (contain)</option></select></label>
   <h3>Enquadramento — mobile</h3>
   <label>Posição horizontal <output>{memoryBg.mobilePositionX??50}%</output><input type="range" min="0" max="100" value={memoryBg.mobilePositionX??50} onChange={e=>updateAt(['memorias','formBackground','mobilePositionX'],Number(e.target.value))}/></label>
   <label>Posição vertical <output>{memoryBg.mobilePositionY??50}%</output><input type="range" min="0" max="100" value={memoryBg.mobilePositionY??50} onChange={e=>updateAt(['memorias','formBackground','mobilePositionY'],Number(e.target.value))}/></label>
   <label>Zoom <output>{memoryBg.mobileZoom??100}%</output><input type="range" min="100" max="200" step="5" value={memoryBg.mobileZoom??100} onChange={e=>updateAt(['memorias','formBackground','mobileZoom'],Number(e.target.value))}/></label>
   <label>Preenchimento<select value={memoryBg.mobileFit||'cover'} onChange={e=>updateAt(['memorias','formBackground','mobileFit'],e.target.value)}><option value="cover">Preencher (cover)</option><option value="contain">Mostrar imagem inteira (contain)</option></select></label>
  </div>
  <p className="cms-editor-help">Depois de enviar a imagem e ajustar o enquadramento, clique em “Salvar e publicar”. As configurações de desktop e mobile usam o mesmo arquivo.</p>
  <button type="button" className="red-btn" onClick={save}><Save size={16}/> Salvar e publicar</button>
 </>;

 const homeCropEditor=<fieldset className="cms-fieldset home-crop-editor"><legend>Enquadramento da fotografia principal</legend>
  <p className="cms-editor-help">Ajuste o corte diretamente na prévia: arraste a imagem para posicioná-la e use o zoom para aproximar ou afastar. A área tracejada representa o recorte que será exibido. Desktop e mobile têm enquadramentos independentes; o arquivo original não é alterado.</p>
  {['desktop','mobile'].map(device=>{
   const mobile=device==='mobile',x=home[mobile?'heroMobileX':'heroDesktopX']??50,y=home[mobile?'heroMobileY':'heroDesktopY']??50,z=home[mobile?'heroMobileZoom':'heroDesktopZoom']??100;
   const set=(key,value)=>updateAt(['home',mobile?`heroMobile${key}`:`heroDesktop${key}`],Number(value));
   return <div className="home-crop-device" key={device}>
    <h4>{mobile?'Mobile':'Desktop'}</h4>
    {home.heroImage?<div className={`home-crop-preview ${mobile?'is-mobile':''}`} role="group" aria-label={`Área de corte ${mobile?'mobile':'desktop'}`} title="Arraste a imagem para ajustar o enquadramento" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.dataset.startX=e.clientX;e.currentTarget.dataset.startY=e.clientY;e.currentTarget.dataset.cropX=x;e.currentTarget.dataset.cropY=y;}} onPointerMove={e=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))return;const r=e.currentTarget.getBoundingClientRect(),sx=Number(e.currentTarget.dataset.startX),sy=Number(e.currentTarget.dataset.startY),cx=Number(e.currentTarget.dataset.cropX),cy=Number(e.currentTarget.dataset.cropY);set('X',Math.max(0,Math.min(100,cx-(e.clientX-sx)/r.width*100)));set('Y',Math.max(0,Math.min(100,cy-(e.clientY-sy)/r.height*100)));}} onPointerUp={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}} onPointerCancel={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}><img src={home.heroImage} alt="Prévia do enquadramento" draggable="false" style={{objectPosition:`${x}% ${y}%`,transform:`scale(${z/100})`}}/><span className="home-crop-grid" aria-hidden="true"/><span className="home-crop-hint">Arraste para enquadrar</span></div>:<p>Envie primeiro a fotografia principal.</p>}
    <label>Posição horizontal <b>{Math.round(x)}%</b><input type="range" min="0" max="100" value={x} onChange={e=>set('X',e.target.value)}/></label>
    <label>Posição vertical <b>{Math.round(y)}%</b><input type="range" min="0" max="100" value={y} onChange={e=>set('Y',e.target.value)}/></label>
    <label>Zoom <b>{z}%</b><input type="range" min="100" max="200" step="1" value={z} onChange={e=>set('Zoom',e.target.value)}/></label>
    <button type="button" className="cms-secondary-button" onClick={()=>{set('X',50);set('Y',50);set('Zoom',100);}}>Restaurar enquadramento</button>
   </div>
  })}
  <p className="cms-editor-help">As alterações são salvas junto com o conteúdo da Página inicial ao clicar em “Salvar alterações”.</p>
 </fieldset>;
 const editorContent=tab==='projetos'?projectsEditor:tab==='home'?<><h2>Página inicial e Nossa História</h2><p className="cms-editor-help">Gerencie as imagens, título, quatro parágrafos, legenda e faixa de destaque da seção Nossa História. As mesmas informações são usadas no desktop e no mobile.</p>{editor(homeRest,['home'],'Conteúdo da página inicial')}{homeCropEditor}<p className="cms-editor-help">Equipe, galeria e linha do tempo têm menus próprios: “Sobre Nós — Equipe”, “Galeria” e “Linha do tempo”.</p></>:tab==='sobre-equipe'?teamEditor:tab==='sobre-galeria'?galleryEditor:tab==='sobre-timeline'?timelineEditor:tab==='acervo'?acervoEditor:tab==='memorias-fundo'?memoryBackgroundEditor:tab==='nav'?<><h2>Nome e navegação do site</h2>{editor(data.brand,['brand'],'Nome institucional')}{editor(data.nav,['nav'],'Itens do menu')}</>:tab==='theme'?<><h2>Identidade visual</h2><p className="cms-editor-help">Os controles originais de cores e fontes continuam disponíveis. Os novos campos ampliam a personalização sem substituir as configurações existentes.</p>{editor({primary:data.theme.primary,gold:data.theme.gold,paper:data.theme.paper,ink:data.theme.ink,headingFont:data.theme.headingFont,bodyFont:data.theme.bodyFont},['theme'],'Cores e fontes atuais')}<fieldset className="cms-fieldset"><legend>Tipografia e tamanhos do site</legend><p className="cms-editor-help">Use nomes de fontes disponíveis no Google Fonts. Ex.: Lato, Montserrat, Poppins, Playfair Display, DM Sans.</p>{editor(data.theme.typography||{bodySize:16,headingSize:28,sectionTitleSize:25,ribbonSize:20,bandSize:14,dateSize:13,cardTitleSize:19,cardTextSize:14,navSize:14,buttonSize:14,headingFont:'Playfair Display',bodyFont:'DM Sans',ribbonFont:'Playfair Display',dateFont:'Playfair Display',cardFont:'Playfair Display',navFont:'DM Sans'},['theme','typography'],'Tamanhos por elemento')}</fieldset><fieldset className="cms-fieldset"><legend>Cores dos cards e faixas</legend>{editor(data.theme.cardColors||{acervo:'#e5e1df',projects:'#ffffff',support:'#e9a83e',memories:'#f4f1ef',events:'#ffffff',team:'#ffffff',timeline:'#f4f1ef',ribbons:'#e5e1df',bands:'#c9000b'},['theme','cardColors'],'Personalização de cores')}</fieldset></>:tab==='support'?<><h2>Conteúdo de apoio e rodapé</h2>{editor(data.support,['support'],'Blocos de apoio')}{editor(data.footer,['footer'],'Rodapé e contatos')}</>:current?editor(current,[tab],sections.find(x=>x[0]===tab)?.[1]):null;
 return <div className="cms wp-admin">
  <div className="wp-adminbar"><div className="wp-adminbar-brand"><div className="wp-adminbar-logo official-logo-crop"><img src="/assets/CCJT_marca.png" alt="Casa de Cultura Juarez Teixeira"/></div> <span className="wp-adminbar-label">Administração</span></div><div className="wp-adminbar-actions"><button type="button" onClick={onViewSite}>↗ Visualizar site</button><button type="button" onClick={()=>supabase.auth.signOut()}>Sair</button></div></div>
  <aside className="cms-sidebar"><div className="cms-logo"><div className="cms-logo-mark official-logo-crop"><img src="/assets/CCJT_marca.png" alt="Casa de Cultura Juarez Teixeira"/></div><small>PAINEL DO SITE</small></div><div className="wp-menu-label">GERENCIAR</div>{sections.map(([id,name,Icon])=><button type="button" className={tab===id?'selected':''} onClick={()=>setTab(id)} key={id}><Icon size={17}/>{name}</button>)}<div className="wp-menu-label wp-tools-label">CONTA</div><button type="button" className="cms-logout" onClick={()=>supabase.auth.signOut()}><LogOut size={17}/> Sair</button></aside>
  <section className="cms-main">
   {tab==='dashboard'?<><div className="cms-top"><div><span className="eyebrow">PAINEL DE CONTROLE</span><h1>Bem-vinda à Casa de Cultura</h1><p>Gerencie o conteúdo do site sem precisar editar código.</p></div><button className="red-btn" onClick={save}><Save size={16}/> Salvar alterações</button></div><div className="wp-welcome"><div><b>Olá!</b><p>Escolha uma seção no menu para editar textos, imagens, cores, eventos e conteúdos. As alterações do conteúdo são salvas no Supabase.</p></div><span>✦</span></div><div className="cms-cards">{sections.filter(x=>x[0]!=='dashboard').map(([id,name,Icon])=><button type="button" onClick={()=>setTab(id)} key={id}><Icon size={24}/><b>{name}</b><span>Gerenciar conteúdo</span></button>)}</div><div className="cms-stats"><article><b>{allEvents.length}</b><span>Eventos cadastrados</span></article><article><b>{pending.length}</b><span>Memórias aguardando aprovação</span></article><article><b>{published.length}</b><span>Memórias publicadas</span></article></div><p className="cms-tip">Lembre-se de clicar em “Salvar e publicar” após editar páginas, textos, imagens ou cores.</p></>:
   tab==='programacao'?<ProgramAdmin supabase={supabase} data={data} setData={setData} updateAt={updateAt} save={save} notify={notify} allEvents={allEvents} setAllEvents={setAllEvents} setEvents={setEvents} onBack={()=>setTab('dashboard')}/>:
   tab==='memorias'?<><div className="cms-top"><div><button className="cms-back" onClick={()=>setTab('dashboard')}>← Visão geral</button><span className="eyebrow">MODERAÇÃO</span><h1>Memórias</h1><p>Revise os relatos enviados pelos visitantes.</p></div></div><section className="cms-block"><h2>Aguardando aprovação ({pending.length})</h2>{pending.length===0&&<p>Não há memórias pendentes.</p>}{pending.map(m=><article className="pending-card" key={m.id}><div><b>{m.author_name}</b><p>{m.body}</p><small>{m.category} · {m.content_type} · {m.memory_date||''}</small>{m.media_url&&<a href={m.media_url} target="_blank" rel="noreferrer">Visualizar arquivo enviado</a>}{memoryEditing===m.id?<div className="memory-edit-form"><input value={memoryDraft.author_name} onChange={e=>setMemoryDraft({...memoryDraft,author_name:e.target.value})}/><input value={memoryDraft.category} onChange={e=>setMemoryDraft({...memoryDraft,category:e.target.value})}/><textarea value={memoryDraft.body} onChange={e=>setMemoryDraft({...memoryDraft,body:e.target.value})}/><button type="button" onClick={()=>saveMemoryEdit(m)}>Salvar edição</button><button type="button" onClick={()=>setMemoryEditing(null)}>Cancelar</button></div>:<button type="button" onClick={()=>{setMemoryEditing(m.id);setMemoryDraft({author_name:m.author_name||'',category:m.category||'',body:m.body||''});}}>Editar relato</button>}</div><button type="button" onClick={()=>review(m,'approved')}><Check size={16}/> Aprovar</button><button type="button" className="icon-danger" onClick={()=>review(m,'rejected')}><Trash2 size={16}/> Rejeitar</button></article>)}</section><section className="cms-block"><h2>Memórias publicadas ({published.length})</h2>{published.length===0&&<p>Nenhuma memória publicada.</p>}{published.map(m=><article className="pending-card" key={m.id}><div><b>{m.author_name}</b><p>{m.body}</p><small>{m.category}</small>{m.media_url&&<a href={m.media_url} target="_blank" rel="noreferrer">Visualizar arquivo</a>}{memoryEditing===m.id?<div className="memory-edit-form"><input value={memoryDraft.author_name} onChange={e=>setMemoryDraft({...memoryDraft,author_name:e.target.value})}/><input value={memoryDraft.category} onChange={e=>setMemoryDraft({...memoryDraft,category:e.target.value})}/><textarea value={memoryDraft.body} onChange={e=>setMemoryDraft({...memoryDraft,body:e.target.value})}/><button type="button" onClick={()=>saveMemoryEdit(m)}>Salvar edição</button><button type="button" onClick={()=>setMemoryEditing(null)}>Cancelar</button></div>:<button type="button" onClick={()=>{setMemoryEditing(m.id);setMemoryDraft({author_name:m.author_name||'',category:m.category||'',body:m.body||''});}}>Editar relato</button>}</div><button type="button" className="icon-danger" onClick={()=>removePublished(m)}><Trash2 size={16}/> Excluir</button></article>)}</section></>:
   tab==='media'?<><div className="cms-top"><div><button className="cms-back" onClick={()=>setTab('dashboard')}>← Visão geral</button><span className="eyebrow">ARQUIVOS</span><h1>Biblioteca de mídia</h1><p>Envie imagens para usar nas páginas e nos eventos.</p></div></div><section className="cms-block"><label className="media-upload-box"><Upload size={22}/><b>{mediaBusy?'Enviando arquivo…':'Adicionar mídia'}</b><span>JPG, PNG ou WebP · até 10 MB</span><input type="file" accept="image/jpeg,image/png,image/webp" disabled={mediaBusy} onChange={e=>uploadLibraryFile(e.target.files?.[0])}/></label><div className="media-library-grid">{mediaFiles.map(file=><article key={file.path}><img src={file.url} alt={file.name}/><span>{file.name}</span><button type="button" onClick={()=>{navigator.clipboard?.writeText(file.url);notify('URL copiada.');}}>Copiar URL</button><button type="button" className="icon-danger" onClick={()=>deleteMediaFile(file)}>Excluir arquivo</button></article>)}</div></section></>:
   <><div className="cms-top"><div><button className="cms-back" onClick={()=>setTab('dashboard')}>← Visão geral</button><span className="eyebrow">EDITOR DE CONTEÚDO</span><h1>{sections.find(x=>x[0]===tab)?.[1]}</h1><p>Edite os campos e itens desta seção. Adicione ou remova itens quando necessário.</p></div><button className="red-btn" onClick={save}><Save size={16}/> Salvar e publicar</button></div><section className="cms-block">{editorContent}</section><div className="cms-bottom"><button className="red-btn" onClick={save}><Save size={16}/> Salvar e publicar</button><button onClick={()=>setTab('dashboard')}>Voltar ao painel</button></div></>}
  </section>
 </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
