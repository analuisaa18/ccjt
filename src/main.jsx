@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Lexend:wght@600&family=Playfair+Display:wght@600;700&family=Playfair+Display+SC:wght@600;700&display=swap');
:root{--red:#c9000b;--darkred:#b80008;--gold:#e9a83e;--paper:#f4f1ef;--ink:#171515;--line:#d8d2d0;--serif:'Playfair Display',Georgia,serif;--sans:'DM Sans',Arial,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#fff;color:var(--ink);font-family:var(--sans);font-size:16px}button,input,textarea{font:inherit}button{cursor:pointer}.header{height:82px;background:rgba(248,246,245,.97);display:flex;align-items:center;justify-content:space-between;padding:0 5%;position:sticky;top:0;z-index:30;border-bottom:1px solid #e8e4e2}.brand{width:64px;height:64px;flex:0 0 64px;text-decoration:none;display:block;position:relative}.desktop-nav{display:flex;align-items:center;gap:clamp(24px,5vw,84px)}.desktop-nav button,.mobile-nav button{background:none;border:0;text-transform:uppercase;font:700 14px var(--serif);color:#171515;padding:12px 0}.desktop-nav button.active,.desktop-nav button:hover,.mobile-nav button.active{color:var(--red)}.hamb{display:none;background:none;border:0;color:var(--red)}.home-hero{min-height:550px;display:grid;grid-template-columns:32% 68%;background:#e6e1df}.home-intro{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:48px 12%}.big-logo{width:min(100%,430px);height:216px;flex:0 0 auto;position:relative}.home-intro p{font-size:15px;line-height:1.55;max-width:290px;margin:28px 0}.red-btn{display:inline-flex;gap:12px;align-items:center;justify-content:center;background:var(--red);color:white;border:0;padding:15px 24px;font-weight:700;transition:background .2s,transform .2s}.red-btn:hover{background:#a90008;transform:translateY(-1px)}.home-building{background:url('/assets/fachada-ilustrada.jpg') center/cover no-repeat;min-height:550px}.section-pad{padding:36px max(4%,calc((100% - 1320px)/2)) 55px}.wide-photo{width:100%;height:330px;object-fit:cover;display:block}.ribbon-title{background:#e5e1df;padding:17px 32px;width:max-content;min-width:245px;font:700 20px var(--serif);text-transform:uppercase}.history-copy{padding:26px 0;display:grid;grid-template-columns:1fr 1fr;gap:50px;font-size:14px;line-height:1.6}.photo-story{display:grid;grid-template-columns:65% 35%;align-items:center;gap:22px}.photo-story img{width:100%;height:260px;object-fit:cover}.photo-story p{font-size:14px;line-height:1.6;background:#e8e4e2;padding:24px}.red-band{background:var(--red);color:white;text-align:center;padding:22px 5%;font:700 14px var(--serif);margin:28px 0}.team{display:grid;grid-template-columns:35% 65%;gap:28px;align-items:center}.team>img{width:100%;height:340px;object-fit:cover}.team h2,.section-heading{font:700 20px var(--serif)}.people-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 30px;font-size:14px;line-height:1.5}.people-grid b{color:var(--red)}.section-heading{margin:36px 0 18px}.milestones{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.milestones article{font-size:13px;line-height:1.55}.milestones img{width:100%;height:170px;object-fit:cover}.milestones h3{font:700 16px var(--serif);margin:14px 0 6px}.inner-hero{height:420px;position:relative;background-size:cover;background-position:center;display:flex;align-items:flex-end}.collection-hero{background-image:url('/assets/fundo-acervo.jpg')}.program-hero{background-image:url('/assets/fundo-programacao.jpg')}.projects-hero{background-image:url('/assets/fundo-projetos.jpg')}.memories-hero{background-image:url('/assets/fundo-memorias.jpg');background-position:center 43%}.hero-title{background:#e5e1df;padding:20px 6%;min-width:260px;font:700 24px var(--serif);text-transform:uppercase}.lead{font-size:16px;line-height:1.5;margin:0 0 30px}.collection-grid{display:grid;grid-template-columns:1fr 1fr;gap:5%;}.collection-card{position:relative;display:grid;grid-template-columns:50% 50%;align-items:end}.collection-card>img{width:100%;height:330px;object-fit:cover;grid-row:span 2}.caption-card{background:#e5e1df;padding:22px 16px;min-height:90px;display:flex;flex-direction:column;gap:6px}.caption-card span{color:var(--red);font-size:14px}.collection-card>p{grid-column:1/-1;font-size:14px;line-height:1.55;margin-top:16px}.support{background:var(--gold);padding:28px 4%;display:grid;grid-template-columns:repeat(3,1fr);gap:4%}.support article{padding:0 20px;border-right:1px solid rgba(0,0,0,.45)}.support article:last-child{border:0}.support span{font:700 18px var(--serif)}.support h3{font:700 18px var(--serif);margin:6px 0 10px}.support p{font-size:14px;line-height:1.5;margin:0}.footer{background:var(--red);color:#fff;padding:36px 5%;display:grid;grid-template-columns:1.1fr 1.1fr 1fr .45fr;gap:28px;align-items:center}.footer>div{min-height:95px;border-right:1px solid rgba(255,255,255,.7);display:flex;flex-direction:column;justify-content:center;padding-left:20px}.footer>div:last-child{border:0}.footer span{font:18px var(--serif);margin-bottom:8px}.footer p,.footer a{display:flex;align-items:center;gap:8px;color:#fff;text-decoration:none;font-size:14px;margin:3px 0}.seal{width:70px;height:70px;border:2px dotted white;border-radius:50%;background:#fff;color:#143b70;font:700 10px var(--serif);text-align:center;align-items:center;justify-content:center!important;margin:auto}.credits{text-align:center;padding:12px 25px;font-size:12px;position:relative}.credits button{border:0;background:transparent;color:#aaa;font-size:12px}.program-note{font:700 17px/1.5 var(--serif);margin:0 0 26px}.event{margin:0 auto 45px;max-width:1100px}.event>img{width:100%;height:450px;object-fit:cover}.event .ribbon-title{margin-top:-42px;position:relative}.event-copy{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;padding:20px 2%;font-size:14px;line-height:1.55}.event-copy p{margin:4px 0}.projects-content .lead{max-width:900px}.project-feature{display:grid;grid-template-columns:55% 45%;align-items:center;gap:30px;margin:30px 0 50px}.project-feature img{width:100%;height:330px;object-fit:cover}.project-feature h2{font:700 28px var(--serif)}.project-feature p,.project-grid p{line-height:1.6}.eyebrow{color:var(--red);font-size:12px;font-weight:700;letter-spacing:1px}.project-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.project-grid img{width:100%;height:190px;object-fit:cover}.project-grid h3{font:700 19px var(--serif)}.memory-wrap{padding:40px 5%;background:#42c5c9 url('/assets/fundo-memorias.jpg') center/cover}.memory-form{max-width:980px;margin:auto;background:#f0f2f1;padding:36px 4%;box-shadow:0 8px 25px #0002}.memory-form h1{text-align:center;text-transform:capitalize;font:700 28px var(--serif);margin:0 0 14px}.form-intro{text-align:center;line-height:1.5;margin:0 0 30px}.memory-form label{display:block;font-size:14px;font-weight:600;margin:14px 0}.form-row{display:grid;grid-template-columns:1fr 1fr;gap:26px}.memory-form input:not([type=file]),.memory-form select,.memory-form textarea,.admin-login input,.event-admin input,.event-admin textarea{display:block;width:100%;border:1px solid #e4e4e4;background:white;padding:15px;margin-top:8px;outline-color:var(--red)}.memory-form textarea{resize:vertical}.type-options{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.type-options button{border:1px solid transparent;background:#fff;padding:26px 10px;font-weight:600}.type-options button.selected{border:2px solid var(--red);color:var(--red)}.type-options small,.muted{display:block;color:#888;font-weight:400;font-size:12px}.filebox{position:relative;display:flex;align-items:center;gap:12px;background:#fff;padding:24px;margin-top:8px;color:#777;font-size:13px}.filebox input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}.submit-btn{display:flex;margin:22px 0 0 auto;min-width:220px}.approved h2{font:700 22px var(--serif)}.memory-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.memory-grid article{padding:20px;background:#f4f1ef}.memory-grid span{color:var(--red);font-size:12px}.memory-grid p{font-size:14px;line-height:1.5}.admin-login{min-height:65vh;display:grid;place-items:center;background:#f4f1ef;padding:35px}.admin-login form{width:min(430px,100%);background:white;padding:36px;display:flex;flex-direction:column;gap:12px}.admin-login h1,.admin-heading h1{font:700 28px var(--serif)}.admin-panel{max-width:1050px;margin:auto;padding:50px 5%;min-height:60vh}.admin-heading{display:flex;justify-content:space-between;align-items:center}.admin-heading button,.pending-card button{display:inline-flex;gap:8px;align-items:center;border:1px solid var(--line);background:white;padding:10px}.admin-panel h2{font:700 21px var(--serif);margin-top:35px}.pending-card{display:flex;gap:15px;align-items:center;border:1px solid var(--line);padding:15px;margin:12px 0}.pending-card>div{flex:1}.pending-card p{font-size:14px}.event-admin{display:grid;gap:12px;max-width:650px}.event-admin textarea{min-height:100px}.toast{position:fixed;z-index:80;bottom:25px;left:50%;transform:translateX(-50%);background:#211d1d;color:#fff;padding:14px 22px;box-shadow:0 5px 20px #0003;max-width:90vw}.veil{position:fixed;inset:0;background:#0006;z-index:39}.mobile-nav{position:fixed;z-index:40;right:0;top:0;height:100dvh;width:min(82vw,360px);background:var(--paper);padding:90px 28px 30px;display:flex;flex-direction:column}.mobile-nav button{display:flex;justify-content:space-between;border-bottom:1px solid var(--line);text-align:left;padding:20px 0}
@media(max-width:760px){.header{height:68px;padding:0 18px}.brand{width:48px;height:48px;flex-basis:48px}.desktop-nav{display:none}.hamb{display:block}.home-hero{grid-template-columns:1fr;min-height:0}.home-intro{padding:48px 10%}.big-logo{width:min(100%,360px);height:190px}.home-building{min-height:310px;grid-row:1}.home-intro{grid-row:2}.section-pad{padding:24px 5% 36px}.wide-photo{height:230px}.history-copy,.photo-story,.team,.collection-grid,.event-copy,.project-feature{grid-template-columns:1fr;gap:16px}.photo-story img{height:220px}.photo-story p{margin:0}.team>img{height:260px}.people-grid{grid-template-columns:1fr 1fr}.milestones{grid-template-columns:1fr 1fr;gap:16px}.milestones img{height:120px}.inner-hero{height:260px}.hero-title{min-width:200px;padding:15px 6%;font-size:20px}.collection-card>img{height:230px}.collection-card>p{font-size:13px}.support{grid-template-columns:1fr;padding:24px 6%;gap:18px}.support article{border-right:0;border-bottom:1px solid #0005;padding:0 0 18px}.support article:last-child{border:0}.footer{grid-template-columns:1fr 1fr;padding:26px 5%;gap:15px}.footer>div{padding-left:4px;min-height:85px}.footer>div:nth-child(2){border:0}.footer>div:nth-child(3){border:0}.seal{margin:0 auto}.credits{font-size:10px;line-height:1.5;padding:12px 25px}.event>img{height:240px}.program-note{font-size:14px}.project-feature img{height:230px}.project-feature h2{font-size:24px}.project-grid{grid-template-columns:1fr 1fr;gap:16px}.project-grid img{height:130px}.project-grid article:last-child{grid-column:1/-1}.memory-wrap{padding:20px 3%}.memory-form{padding:25px 5%}.memory-form h1{font-size:22px}.form-row{grid-template-columns:1fr;gap:0}.type-options{gap:7px}.type-options button{font-size:12px;padding:18px 5px}.type-options small{font-size:10px}.submit-btn{width:100%}.memory-grid{grid-template-columns:1fr}.admin-panel{padding:30px 5%}.pending-card{flex-wrap:wrap}.pending-card>div{flex-basis:100%}}

/* CMS editorial: painel inspirado na simplicidade de um gerenciador de conteúdo */
.cms{min-height:78vh;background:#f4f5f7;display:grid;grid-template-columns:255px minmax(0,1fr);font-family:var(--sans)}
.cms-sidebar{background:#202040;color:#fff;padding:26px 16px;display:flex;flex-direction:column;gap:5px;min-height:78vh}
.cms-logo{font:700 16px/1.35 var(--serif);padding:8px 12px 25px;border-bottom:1px solid #ffffff30;margin-bottom:12px}
.cms-logo small{font:600 10px var(--sans);letter-spacing:1.4px;color:#e7a63e}
.cms-sidebar>button{display:flex;align-items:center;gap:12px;padding:12px 13px;color:#f4f1ef;border:0;background:transparent;text-align:left;border-radius:4px;font-size:14px}
.cms-sidebar>button:hover,.cms-sidebar>button.selected{background:#ffffff1b;color:#ffc15d}
.cms-sidebar .cms-logout{margin-top:auto;color:#ffc6c6}
.cms-main{padding:34px clamp(20px,4vw,60px);max-width:1500px;width:100%;margin:0 auto}
.cms-top{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:26px}
.cms-top h1{font:700 clamp(24px,3vw,34px) var(--serif);margin:8px 0}
.cms-top p{color:#666;margin:0;font-size:14px}
.cms-top .red-btn{white-space:nowrap}
.cms-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.cms-cards button{background:white;border:1px solid #e4e5e8;border-radius:6px;padding:23px;display:flex;flex-direction:column;align-items:flex-start;gap:12px;text-align:left;color:#202040;min-height:135px}
.cms-cards button:hover{border-color:var(--red);box-shadow:0 5px 20px #0000000a}
.cms-cards button b{font:700 17px var(--serif)}
.cms-cards button span{font-size:12px;color:#777}
.cms-stats{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px}
.cms-stats article{background:#fff;border:1px solid #e4e5e8;padding:20px;display:flex;flex-direction:column;gap:6px}
.cms-stats b{font-size:26px;color:var(--red)}
.cms-stats span,.cms-tip{font-size:13px;color:#777}
.cms-tip{background:#fff8e8;padding:15px;border-left:3px solid #e9a83e;margin-top:22px;line-height:1.5}
.cms-back{display:block;background:none;border:0;color:#777;padding:0 0 12px;font-size:13px}
.cms-block{background:white;border:1px solid #e2e3e6;border-radius:6px;padding:24px;margin:20px 0}
.cms-block h2{font:700 22px var(--serif);margin:0 0 20px;color:#202040}
.cms-fieldset{border:1px solid #e6e6e8;padding:18px;margin:14px 0;border-radius:5px;min-width:0}
.cms-fieldset legend{font:700 17px var(--serif);padding:0 8px;color:#202040}
.cms-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 20px}
.cms-field{display:flex;flex-direction:column;gap:7px;margin:10px 0;font-size:13px;font-weight:600;color:#333;min-width:0}
.cms-field input,.cms-field textarea,.event-admin input,.event-admin textarea{width:100%;border:1px solid #d9dce1;border-radius:4px;background:#fff;padding:11px 12px;font:14px var(--sans);color:#222}
.cms-field textarea{resize:vertical;line-height:1.5}
.cms-field input:focus,.cms-field textarea:focus{outline:2px solid #c9000b33;border-color:var(--red)}
.cms-upload{display:flex;align-items:center;gap:8px;color:var(--red);font-size:12px;font-weight:600;position:relative;border:1px dashed #d5d5d5;padding:10px;width:max-content;max-width:100%}
.cms-upload input{position:absolute;inset:0;opacity:0;cursor:pointer}
.cms-image-preview{display:block;max-width:190px;max-height:110px;object-fit:cover;margin-top:5px;border:1px solid #ddd}
.cms-array{border:1px solid #e6e6e8;border-radius:5px;padding:15px;margin:16px 0}
.cms-array-head,.cms-array-title{display:flex;justify-content:space-between;align-items:center;gap:12px}
.cms-array-head h4{font:700 17px var(--serif);margin:0}
.cms-array-head button,.cms-array-title button{display:inline-flex;gap:6px;align-items:center;background:#f4f1ef;border:1px solid #ddd;padding:8px 10px;font-size:12px}
.cms-array-item{border-top:1px solid #eee;margin-top:12px;padding-top:12px}
.cms-array-title{margin-bottom:6px;font-size:13px}
.cms-bottom{display:flex;align-items:center;gap:15px;margin:24px 0}
.cms-bottom>button:last-child{background:none;border:0;color:#555}
.cms-event{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid #eee}
.cms-event p{font-size:13px;color:#666;margin:6px 0}
.cms-event small{font-size:11px;color:#888}
.cms-event button,.pending-card button{display:inline-flex;align-items:center;gap:6px;padding:8px 11px;border:1px solid #ddd;background:#fff;font-size:12px}
.icon-danger{color:#b9000a!important}
.cms-block h3{font:700 18px var(--serif);margin:25px 0 10px}
.event-admin{max-width:700px;display:grid;gap:10px}
.event-admin textarea{min-height:85px}
.cms .pending-card{display:flex;align-items:center;gap:12px;border-bottom:1px solid #eee;padding:15px 0}
.cms .pending-card>div{flex:1}
.cms .pending-card p{font-size:13px;line-height:1.5}
@media(max-width:800px){.cms{grid-template-columns:1fr}.cms-sidebar{min-height:0;padding:10px;display:flex;flex-direction:row;overflow-x:auto;align-items:center}.cms-logo{display:none}.cms-sidebar>button{white-space:nowrap;font-size:12px;padding:10px}.cms-sidebar .cms-logout{margin:0}.cms-main{padding:24px 14px}.cms-top{align-items:flex-start;flex-direction:column}.cms-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.cms-fields{grid-template-columns:1fr}.cms-block{padding:16px}.cms-stats{grid-template-columns:1fr}}

/* Painel editorial inspirado na experiência do WordPress */
.admin-shell{min-height:100vh;background:#f0f0f1;color:#1d2327;font-family:Arial,Helvetica,sans-serif}
.wp-admin{--wp-dark:#1d2327;--wp-dark-hover:#2c3338;--wp-blue:#2271b1;--wp-muted:#646970;min-height:100vh;background:#f0f0f1;display:grid;grid-template-columns:230px minmax(0,1fr);grid-template-rows:32px 1fr;font-family:Arial,Helvetica,sans-serif}
.wp-admin .wp-adminbar{grid-column:1/-1;height:32px;background:#1d2327;color:#f0f0f1;display:flex;align-items:center;justify-content:space-between;padding:0 18px;font-size:12px;position:sticky;top:0;z-index:50}
.wp-adminbar-brand{display:flex;align-items:center;gap:8px;font-weight:600}.wp-mark{width:20px;height:20px;border:1px solid #f0f0f1;border-radius:50%;display:inline-grid;place-items:center;font:700 13px Georgia}.wp-adminbar-label{color:#a7aaad;font-weight:400}.wp-admin .wp-adminbar button{border:0;background:transparent;color:#f0f0f1;font-size:12px;padding:6px 10px}.wp-admin .wp-adminbar button:hover{background:#3c434a}
.wp-admin .cms-sidebar{grid-column:1;grid-row:2;background:#1d2327;color:#f0f0f1;min-height:calc(100vh - 32px);padding:14px 0 18px;gap:2px;position:sticky;top:32px;height:calc(100vh - 32px);overflow:auto}
.wp-admin .cms-logo{font:700 14px/1.35 Arial,sans-serif;padding:8px 18px 18px;margin:0 0 12px;border-bottom:1px solid #3c434a;color:#fff}.wp-admin .cms-logo small{display:inline-block;margin-top:5px;color:#72aee6;font:600 10px Arial,sans-serif;letter-spacing:1.2px}
.wp-menu-label{padding:10px 18px 5px;color:#a7aaad;font-size:9px;font-weight:700;letter-spacing:1.2px}.wp-tools-label{margin-top:22px}
.wp-admin .cms-sidebar>button{border-radius:0;color:#c3c4c7;padding:10px 17px;font-size:13px;gap:11px;border-left:3px solid transparent}.wp-admin .cms-sidebar>button:hover{background:#2c3338;color:#72aee6}.wp-admin .cms-sidebar>button.selected{background:#2271b1;color:white;border-left-color:#72aee6}.wp-admin .cms-sidebar>button svg{width:17px;height:17px}.wp-admin .cms-sidebar .cms-logout{margin-top:auto;color:#f0b8b8}
.wp-admin .cms-main{grid-column:2;grid-row:2;width:100%;max-width:none;margin:0;padding:34px clamp(22px,3vw,48px) 60px}.wp-admin .cms-top{align-items:center;margin:0 0 25px;padding-bottom:20px;border-bottom:1px solid #dcdcde}.wp-admin .cms-top h1{font:400 23px Arial,sans-serif;color:#1d2327;margin:7px 0}.wp-admin .cms-top p{font-size:13px;color:#646970}.wp-admin .eyebrow{color:#646970;font-size:10px;letter-spacing:1px}.wp-admin .red-btn{background:#2271b1;border-radius:3px;padding:9px 14px;font-size:13px;box-shadow:0 1px 0 #135e96}.wp-admin .red-btn:hover{background:#135e96;transform:none}
.wp-welcome{display:flex;justify-content:space-between;align-items:center;background:#fff;border:1px solid #c3c4c7;border-left:4px solid #2271b1;padding:18px 22px;margin:0 0 22px}.wp-welcome b{font-size:17px;font-weight:600}.wp-welcome p{font-size:13px;color:#646970;line-height:1.5;margin:6px 0 0}.wp-welcome>span{font-size:28px;color:#2271b1;padding:0 14px}
.wp-admin .cms-cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.wp-admin .cms-cards button{border:1px solid #c3c4c7;border-radius:0;min-height:120px;padding:18px;background:#fff;color:#2271b1;gap:10px}.wp-admin .cms-cards button:hover{border-color:#2271b1;box-shadow:0 1px 3px #00000012}.wp-admin .cms-cards button b{font:600 14px Arial,sans-serif;color:#1d2327}.wp-admin .cms-cards button span{font-size:12px;color:#646970}.wp-admin .cms-stats{margin-top:18px}.wp-admin .cms-stats article{border:1px solid #c3c4c7;border-radius:0;padding:17px}.wp-admin .cms-stats b{font-size:26px;color:#2271b1}.wp-admin .cms-stats span{color:#646970}.wp-admin .cms-tip{background:#fff;border:1px solid #c3c4c7;border-left:4px solid #dba617;color:#646970;padding:13px 16px}
.wp-admin .cms-back{color:#2271b1;text-decoration:underline;font-size:12px}.wp-admin .cms-block{background:#fff;border:1px solid #c3c4c7;border-radius:0;padding:22px;margin:18px 0}.wp-admin .cms-block h2{font:600 18px Arial,sans-serif;color:#1d2327;margin-bottom:16px}.wp-admin .cms-block h3{font:600 15px Arial,sans-serif;color:#1d2327}.wp-admin .cms-fieldset{border:1px solid #dcdcde;border-radius:0}.wp-admin .cms-fieldset legend{font:600 14px Arial,sans-serif;color:#1d2327}.wp-admin .cms-field{font-size:12px;color:#1d2327}.wp-admin .cms-field input,.wp-admin .cms-field textarea,.wp-admin .event-admin input,.wp-admin .event-admin textarea{border:1px solid #8c8f94;border-radius:3px;padding:8px 10px;font:13px Arial,sans-serif}.wp-admin .cms-field input:focus,.wp-admin .cms-field textarea:focus{outline:1px solid #2271b1;border-color:#2271b1}.wp-admin .cms-array{border:1px solid #dcdcde;border-radius:0}.wp-admin .cms-array-head button,.wp-admin .cms-array-title button{border-radius:3px;background:#f6f7f7;border:1px solid #c3c4c7;color:#2271b1}.wp-admin .cms-upload{border-radius:3px;color:#2271b1}.wp-admin .cms-event button,.wp-admin .pending-card button{border-radius:3px;color:#2271b1}.wp-admin .cms-bottom{border-top:1px solid #dcdcde;padding-top:18px}.wp-admin .cms-bottom>button:last-child{color:#2271b1}
.wp-section-heading{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:22px}.wp-section-heading h2{margin:5px 0!important;font:600 22px Arial,sans-serif!important}.wp-section-heading p{margin:0;color:#646970;font-size:13px}.wp-count{background:#e5f0fa;color:#135e96;border-radius:20px;padding:6px 11px;font-size:11px;font-weight:700;white-space:nowrap}
.wp-login{min-height:100vh;background:#f0f0f1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:18px}.wp-login-brand{font:700 21px Georgia,serif;color:#1d2327;text-align:center;letter-spacing:.4px}.wp-login-brand span{display:block;font:700 10px Arial,sans-serif;letter-spacing:3px;color:#2271b1;margin-top:5px}.wp-login form{width:min(380px,100%);padding:28px 26px;background:#fff;border:1px solid #c3c4c7;box-shadow:0 1px 3px #00000012;gap:13px}.wp-login form>svg{color:#2271b1}.wp-login h1{font:500 21px Arial,sans-serif;margin:2px 0}.wp-login p{font-size:13px;line-height:1.5;color:#646970;margin:0 0 6px}.wp-login input{border:1px solid #8c8f94!important;border-radius:3px!important;padding:10px!important;margin:0!important;font-size:14px}.wp-login .red-btn{width:100%;border-radius:3px;background:#2271b1;padding:10px}.wp-login .red-btn:hover{background:#135e96}
@media(max-width:850px){.wp-admin{grid-template-columns:1fr;grid-template-rows:32px auto 1fr}.wp-admin .cms-sidebar{grid-column:1;grid-row:2;position:static;height:auto;min-height:0;display:flex;flex-direction:row;overflow-x:auto;align-items:center;padding:5px 8px}.wp-admin .cms-logo,.wp-menu-label{display:none}.wp-admin .cms-sidebar>button{white-space:nowrap;padding:9px 11px;font-size:11px}.wp-admin .cms-sidebar .cms-logout{margin:0}.wp-admin .cms-main{grid-column:1;grid-row:3;padding:22px 14px 45px}.wp-admin .cms-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.wp-admin .cms-fields{grid-template-columns:1fr}.wp-admin .cms-top{align-items:flex-start;flex-direction:column}.wp-admin .cms-top .red-btn{align-self:flex-start}.wp-admin .cms-block{padding:15px}.wp-admin .cms-stats{grid-template-columns:1fr}.wp-admin .cms .pending-card{align-items:flex-start;flex-wrap:wrap}.wp-admin .wp-adminbar{padding:0 10px}.wp-adminbar-label{display:none}}
@media(max-width:480px){.wp-admin .cms-cards{grid-template-columns:1fr 1fr;gap:8px}.wp-admin .cms-cards button{padding:13px;min-height:105px}.wp-admin .cms-cards button b{font-size:12px}.wp-admin .cms-cards button span{font-size:10px}.wp-welcome{padding:14px}.wp-welcome>span{display:none}.wp-section-heading{align-items:flex-start;flex-direction:column}.wp-admin .cms-event{align-items:flex-start;flex-wrap:wrap}}
.wp-forgot{background:none;border:0;color:#2271b1;text-decoration:underline;font-size:12px;align-self:center;padding:5px}

/* WordPress-inspired CMS improvements */
.wp-adminbar-actions{display:flex;align-items:center;gap:6px}
.wp-adminbar-actions button{cursor:pointer}
.wp-admin .cms-main{min-width:0}
.wp-admin .cms-event{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid #dcdcde}
.wp-admin .cms-event>img{width:76px;height:58px;object-fit:cover;border:1px solid #dcdcde}
.cms-event-info{flex:1;min-width:0}
.cms-event-info p{margin:5px 0;color:#646970;font-size:13px}
.cms-event-info small{color:#646970;font-size:11px}
.wp-section-heading{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px}
.wp-section-heading h2{margin:0 0 5px!important}
.wp-section-heading p{margin:0;color:#646970;font-size:13px}
.wp-count{background:#f0f0f1;border:1px solid #dcdcde;padding:6px 10px;font-size:12px;color:#50575e}
.cms-array-head small{display:block;color:#646970;font-size:11px;margin-top:4px}
.cms-array-title button{display:inline-flex;align-items:center;gap:5px}
.cms-color-input{display:flex;gap:9px;align-items:center}
.cms-color-input input[type=color]{width:48px;height:38px;padding:3px;cursor:pointer}
.cms-form-actions{display:flex;align-items:center;gap:12px;margin-top:10px}
.cms-form-actions>button+button{border:1px solid #c3c4c7;background:#f6f7f7;border-radius:3px;padding:9px 13px;color:#2271b1}
.event-admin label{display:flex;flex-direction:column;gap:7px;color:#1d2327;font-size:12px;font-weight:600}
.wp-admin .event-admin textarea{min-height:85px;resize:vertical}
.wp-admin .pending-card{align-items:flex-start}
.wp-admin .pending-card>div{min-width:180px}
.wp-admin .pending-card a{display:block;color:#2271b1;font-size:12px;margin-top:8px}
.media-upload-box{position:relative;display:flex;align-items:center;gap:12px;padding:20px;border:2px dashed #c3c4c7;background:#f6f7f7;color:#2271b1;cursor:pointer;margin-bottom:22px}
.media-upload-box span{color:#646970;font-size:12px}
.media-upload-box input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}
.media-library-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.media-library-grid article{display:flex;flex-direction:column;gap:7px;border:1px solid #dcdcde;background:#fff;padding:8px;min-width:0}
.media-library-grid img{width:100%;height:115px;object-fit:cover;background:#f0f0f1}
.media-library-grid span{font-size:11px;color:#50575e;overflow-wrap:anywhere}
.media-library-grid button{align-self:flex-start;border:1px solid #c3c4c7;background:#f6f7f7;padding:5px 8px;font-size:11px;color:#2271b1}
.wp-back-site{display:block;text-align:center;color:#2271b1;font-size:12px;text-decoration:none;margin-top:4px}
.wp-login .wp-forgot{border:0;background:none;color:#2271b1;font-size:12px;text-align:left;padding:4px 0;cursor:pointer}
@media(max-width:850px){
 .wp-admin .cms-event{flex-wrap:wrap;align-items:flex-start}
 .wp-admin .cms-event-info{flex-basis:calc(100% - 100px)}
 .wp-admin .cms-event>button{margin-left:0}
 .wp-section-heading{align-items:flex-start;flex-direction:column}
 .cms-form-actions{flex-wrap:wrap}
}
.memory-edit-form{display:grid;gap:8px;margin-top:10px;max-width:520px}
.memory-edit-form input,.memory-edit-form textarea{width:100%;border:1px solid #8c8f94;padding:8px;font:13px Arial,sans-serif}
.memory-edit-form button{justify-self:start}
.credits button{margin-left:12px;text-decoration:underline;cursor:pointer}
.memory-grid img{display:block;width:100%;max-height:260px;object-fit:cover;margin-top:12px}
.memory-grid audio{display:block;width:100%;margin-top:12px}



/* Aplicação da marca oficial: PNG original presente em public/assets. */
.official-logo-crop{
  position:relative;
  display:flex;
  align-items:center;
  justify-content:center;
  overflow:hidden;
  isolation:isolate;
}
.official-logo-crop>img{
  position:static;
  display:block;
  width:100%;
  height:100%;
  max-width:100%;
  max-height:100%;
  object-fit:contain;
  object-position:center;
  transform:none;
}
.brand.official-logo-crop{width:64px;height:64px;flex:0 0 64px}
.big-logo.official-logo-crop{
  width:min(100%,430px);
  height:216px;
  flex:0 0 auto;
  border:0;
  padding:0;
}
.wp-login-logo{width:126px;height:126px}
.wp-adminbar-logo{width:27px;height:27px;flex:0 0 27px}
.cms-logo-mark{width:88px;height:88px;flex:0 0 88px}
@media(max-width:760px){
  .brand.official-logo-crop{width:48px;height:48px;flex-basis:48px}
  .big-logo.official-logo-crop{width:min(100%,360px);height:190px}
}

/* Nossa História — composição desktop Figma + sequência própria mobile */
.history-section{padding-top:20px}
.history-main-photo{position:relative;width:100%;margin:0}
.history-main-photo .wide-photo{height:clamp(260px,28vw,390px);object-fit:cover;object-position:center}
.history-ribbon{position:absolute;left:0;bottom:0;background:#e5e1df;padding:17px 32px;min-width:245px;max-width:80%;font:700 20px var(--serif);text-transform:uppercase;line-height:1.2}
.history-copy{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5.5%;padding:26px 0;font-size:14px;line-height:1.6}
.history-copy p{margin:0}
.photo-story{grid-template-columns:minmax(0,65%) minmax(0,35%);gap:0;align-items:end}
.photo-story img{width:100%;height:clamp(190px,20vw,270px);object-fit:cover;display:block}
.photo-story p{align-self:end;margin:0;background:#e5e1df;padding:18px 16px;font-size:12px;line-height:1.4}
.history-copy-bottom{padding-top:26px;padding-bottom:26px}
.history-section>.red-band{margin:20px 0 28px;padding:17px 5%;font-size:14px;line-height:1.45}
.cms-editor-help{font-size:13px;line-height:1.55;color:#646970;margin:-5px 0 18px}
.cms-remove-image{display:block;margin-top:8px;border:1px solid #c3c4c7;background:#f6f7f7;color:#b32d2e;border-radius:3px;padding:7px 10px;font-size:12px}
@media(max-width:760px){
 .history-section{padding:0 0 36px}
 .history-main-photo .wide-photo{height:auto;aspect-ratio:1.72/1;object-fit:cover}
 .history-ribbon{min-width:0;max-width:78%;padding:11px 18px;font-size:16px}
 .history-copy{display:grid;grid-template-columns:1fr;gap:17px;padding:19px 5%;font-size:14px;line-height:1.48}
 .photo-story{display:grid;grid-template-columns:1fr;gap:0;align-items:stretch;padding:0 5%}
 .photo-story img{width:100%;height:auto;aspect-ratio:1.9/1;object-fit:cover}
 .photo-story p{width:100%;margin:0;padding:10px 12px;font-size:11px;line-height:1.4;min-height:0}
 .history-copy-bottom{padding-top:18px;padding-bottom:20px}
 .history-section>.red-band{margin:0;padding:13px 5%;font-size:12px;line-height:1.4;width:100%;}
}

/* Ajuste de enquadramento da seção Nossa História para corresponder ao protótipo Figma */
.history-main-photo .wide-photo {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2.35 / 1;
  object-fit: cover;
  object-position: center 42%;
}
.photo-story img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2.4 / 1;
  object-fit: cover;
  object-position: center 38%;
}
@media (max-width: 760px) {
  .history-main-photo .wide-photo {
    aspect-ratio: 1.72 / 1;
    object-position: center 40%;
  }
  .photo-story img {
    aspect-ratio: 1.9 / 1;
    object-position: center 38%;
  }
}

/* Equipe, galeria e linha do tempo — composição editorial Figma */
.team{grid-template-columns:minmax(0,35%) minmax(0,65%);gap:clamp(22px,3vw,42px);align-items:center}
.team>img{width:100%;height:clamp(300px,31vw,430px);object-fit:cover;object-position:center}
.team-content{min-width:0}
.team h2{margin:0 0 34px}
.people-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 34px;font-size:15px}
.people-grid p{margin:0}
.section-heading{margin:44px 0 22px}
.milestone-gallery{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:clamp(150px,17vw,230px) clamp(150px,17vw,230px);gap:8px;margin:0 0 30px}
.milestone-gallery-item{min-width:0;min-height:0;overflow:hidden;background:#eee9e6}
.milestone-gallery-item img{width:100%;height:100%;display:block;object-fit:cover}
.milestone-gallery-placeholder{width:100%;height:100%;background:#eee9e6}
.milestone-gallery-1{grid-column:1;grid-row:1}
.milestone-gallery-2{grid-column:2;grid-row:1}
.milestone-gallery-3{grid-column:1;grid-row:2}
.milestone-gallery-4{grid-column:2;grid-row:2}
.milestones{display:flex;flex-direction:column;gap:24px}
.milestones article{display:grid;grid-template-columns:76px minmax(0,1fr);gap:20px;align-items:start;font-size:14px;line-height:1.55}
.milestone-year{display:inline-block;background:var(--red);color:#fff;padding:5px 9px;font:700 13px var(--serif);text-align:center}
.milestone-detail h3{font:700 17px var(--serif);margin:0 0 8px;text-transform:uppercase}
.milestone-detail p{margin:0 0 8px}
.milestone-detail ul{margin:8px 0 0;padding-left:19px}
.red-band{width:100vw;max-width:100vw;position:relative;left:50%;transform:translateX(-50%);margin:28px 0;padding:20px max(5%,calc((100vw - 1320px)/2));}
@media(max-width:760px){
 .team{grid-template-columns:minmax(0,1fr);gap:18px}
 .team>img{height:auto;aspect-ratio:1.12/1;object-fit:cover}
 .team h2{margin:0 0 16px;font-size:18px}
 .people-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px;font-size:12px;line-height:1.4}
 .section-heading{margin:30px 0 14px}
 .milestone-gallery{grid-template-columns:1fr 1fr;grid-template-rows:repeat(2,clamp(105px,34vw,170px));gap:5px;margin-bottom:22px}
 .milestones{gap:20px}
 .milestones article{grid-template-columns:52px minmax(0,1fr);gap:10px;font-size:13px}
 .milestone-year{font-size:11px;padding:5px 4px}
 .milestone-detail h3{font-size:14px}
 .red-band{width:100vw;max-width:100vw;padding:16px 5%;margin:20px 0;font-size:12px;line-height:1.45;white-space:normal}
}

/* Correção fiel da composição editorial de Equipe e Principais Marcos */
.team {
  display: grid;
  grid-template-columns: minmax(0, 35%) minmax(0, 65%);
  gap: clamp(22px, 3vw, 42px);
  align-items: center;
}
.team > img {
  width: 100%;
  height: clamp(300px, 31vw, 430px);
  object-fit: cover;
  object-position: center;
}
.team-content { min-width: 0; }
.people-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  font-size: 14px;
  line-height: 1.45;
}
.people-grid p { margin: 0; }
.people-grid b { color: var(--red); }
.milestones {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.milestones article {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 22px;
  align-items: start;
  font-size: 14px;
  line-height: 1.5;
}
.milestone-year-wrap { display: flex; justify-content: flex-start; }
.milestone-year {
  display: inline-flex;
  min-width: 76px;
  min-height: 25px;
  align-items: center;
  justify-content: center;
  padding: 4px 9px;
  background: var(--red);
  color: #fff;
  font: 700 13px var(--serif);
  text-align: center;
  line-height: 1.1;
}
.milestone-detail {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(20px, 4vw, 60px);
  min-width: 0;
}
.milestone-copy h3 {
  margin: 0 0 10px;
  font: 700 17px var(--serif);
  text-transform: uppercase;
}
.milestone-copy p { margin: 0; }
.milestone-items {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  line-height: 1.45;
}
.milestone-items li { margin: 0 0 3px; }
@media (max-width: 760px) {
  .team {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .team > img {
    width: 100%;
    height: auto;
    aspect-ratio: 1.12 / 1;
    object-fit: cover;
  }
  .team h2 { margin: 0 0 16px; font-size: 18px; }
  .people-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    font-size: 11px;
    line-height: 1.35;
  }
  .section-heading { margin: 30px 0 14px; }
  .milestones { gap: 22px; }
  .milestones article {
    display: flex;
    flex-direction: column;
    gap: 7px;
    font-size: 13px;
    line-height: 1.5;
  }
  .milestone-year { min-width: 54px; min-height: 23px; font-size: 11px; }
  .milestone-detail {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
  }
  .milestone-copy h3 { font-size: 14px; margin-bottom: 6px; }
  .milestone-items { font-size: 12px; padding-left: 17px; }
}


/* Página Sobre Nós — composição desktop conforme referência Figma.
   Todas as regras ficam restritas a desktop (min-width:761px) para preservar o mobile. */
@media (min-width: 761px) {
  /* --w = largura útil do conteúdo (mesma regra do .section-pad) */
  .team {
    --w: min(1320px, 92vw);
    display: grid;
    grid-template-columns: 35% minmax(0, 1fr);
    column-gap: 14px;
    align-items: start;
    margin-top: 34px;
    margin-bottom: 0;
  }
  .team > img,
  .team > .team-photo-placeholder {
    width: 100%;
    height: auto;
    min-height: 0;
    max-height: none;
    aspect-ratio: 350 / 522;
    object-fit: cover;
    background: #eee9e6;
  }
  .team-mobile-content { display: none !important; }
  .team-desktop-content {
    display: block !important;
    min-width: 0;
    padding: calc(var(--w) * .078) 0 0 clamp(4px, .6vw, 8px);
  }
  .team-desktop-content h2 {
    margin: 0 0 calc(var(--w) * .066);
    max-width: 12.5em;
    font: 700 clamp(19px, 1.95vw, 26px)/1.2 var(--serif);
    font-variant: small-caps;
    text-transform: none;
  }
  .team-desktop-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 5%;
    grid-auto-rows: minmax(calc(var(--w) * .16), auto);
    row-gap: 0;
  }
  .team-person { min-width: 0; }
  .team-person h3 {
    margin: 0 0 calc(var(--w) * .0125);
    color: var(--red);
    font: 400 clamp(14px, 1.3vw, 17px)/1.25 var(--sans);
  }
  .team-person p {
    margin: 0;
    color: #111;
    font: 400 clamp(12px, 1.1vw, 14.5px)/1.4 var(--sans);
  }

  .section-heading {
    margin: 40px 0 22px;
    font: 700 clamp(19px, 1.7vw, 23px)/1.2 var(--serif);
    text-transform: uppercase;
  }

  /* Galeria assimétrica (PRINT 4): linha 1 = 453:313, linha 2 = 267:488 */
  .milestone-gallery {
    --w: min(1320px, 92vw);
    display: grid;
    grid-template-columns: repeat(100, minmax(0, 1fr));
    grid-template-rows: calc(var(--w) * .351) calc(var(--w) * .46);
    row-gap: calc(var(--w) * .022);
    column-gap: 0;
    margin: 0 0 44px;
  }
  .milestone-gallery-1 { grid-column: 1 / 58;  grid-row: 1; }
  .milestone-gallery-2 { grid-column: 61 / 101; grid-row: 1; }
  .milestone-gallery-3 { grid-column: 1 / 35;  grid-row: 2; }
  .milestone-gallery-4 { grid-column: 38 / 101; grid-row: 2; }
  .milestone-gallery-item { position: relative; min-width: 0; min-height: 0; background: #eee9e6; overflow: hidden; }
  .milestone-gallery-item img,
  .milestone-gallery-placeholder {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Linha do tempo (PRINTS 5 e 6): faixa do ano, título, depois texto | lista */
  .milestones-desktop {
    display: flex;
    flex-direction: column;
    gap: clamp(20px, 2vw, 28px);
    margin-bottom: 20px;
  }
  .milestones-desktop .milestone-block {
    display: block;
    font: 400 clamp(13px, 1.05vw, 14.5px)/1.45 var(--sans);
  }
  .milestones-desktop .milestone-year-wrap { display: block; padding: 0; }
  .milestones-desktop .milestone-year {
    display: inline-block;
    width: auto;
    min-width: 92px;
    min-height: 0;
    padding: 3px 16px 4px;
    background: var(--red);
    color: #fff;
    text-align: center;
    font: 700 clamp(17px, 1.5vw, 21px)/1.2 var(--serif);
  }
  .milestones-desktop .milestone-content {
    min-width: 0;
    padding-left: clamp(20px, 2.4vw, 36px);
  }
  .milestones-desktop .milestone-content > h3 {
    margin: clamp(14px, 1.4vw, 20px) 0 clamp(16px, 1.6vw, 24px);
    font: 700 clamp(16px, 1.45vw, 20px)/1.2 var(--serif);
    font-variant: small-caps;
    text-transform: none;
  }
  .milestones-desktop .milestone-two-columns {
    display: grid;
    grid-template-columns: 45fr 49fr;
    column-gap: 6%;
    align-items: start;
  }
  .milestones-desktop .milestone-two-columns > p,
  .milestones-desktop .milestone-intro-full { margin: 0; }
  .milestones-desktop .milestone-intro-full { margin-bottom: 14px; }
  .milestones-desktop .milestone-two-columns > ul {
    margin: 0;
    padding-left: 16px;
    list-style: disc;
  }
  .milestones-desktop .milestone-two-columns > ul li { margin: 0; padding-left: 2px; }
  .milestones-desktop .milestone-columns {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: clamp(20px, 2.6vw, 38px);
    align-items: start;
  }
  .milestones-desktop .milestone-columns p { margin: 0; text-align: center; }
}

/* Variação exclusiva para separar a composição desktop sem alterar o fluxo mobile atual. */
@media (min-width: 761px) {
  .team-desktop-content { display: block !important; }
  .milestones-desktop { display: flex !important; }
}

.cms-array-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cms-array-actions button{font-size:12px;padding:5px 8px}
.cms-array-actions button:disabled{opacity:.35;cursor:not-allowed}

@media (min-width: 761px) {
  .team-mobile-photo { display: none !important; }
  .team-desktop-photo { display: block !important; }
}

/* Painel — blocos por ano da linha do tempo */
.cms-year{border:1px solid #dcdcde;background:#fff;margin:0 0 10px;border-radius:4px}
.cms-year>summary{cursor:pointer;padding:12px 14px;font-weight:700;background:#f6f7f7}
.cms-year[open]>summary{border-bottom:1px solid #dcdcde}
.cms-year-body{padding:14px;display:grid;gap:14px}
.cms-array-item>textarea{width:100%;box-sizing:border-box;font:inherit;padding:8px;border:1px solid #8c8f94;border-radius:4px}

/* ===== MOBILE — Equipe, Galeria e Linha do tempo (referência Figma) =====
   Usa os MESMOS dados do desktop (teamDesktop, milestoneGallery, milestonesDesktop).
   Regras restritas a até 760px; o desktop não é afetado. */
@media (max-width: 760px) {
  .history-section { --m: 6%; --wm: calc(100vw * .88); }

  /* Equipe */
  .history-section > .team {
    display: block;
    margin: 30px var(--m) 0;
  }
  .history-section > .team > .team-desktop-photo,
  .history-section > .team > img.team-desktop-photo {
    display: block !important;
    width: 53%;
    height: auto;
    aspect-ratio: 156 / 239;
    margin: 0 auto;
    object-fit: cover;
    background: #eee9e6;
  }
  .team-desktop-content { display: block !important; padding: 0; }
  .team-desktop-content h2 {
    order: -1;
    margin: 0 0 16px;
    max-width: none;
    text-align: center;
    font: 700 clamp(15px, 4.6vw, 19px)/1.2 var(--serif);
    text-transform: uppercase;
    font-variant: normal;
  }
  /* título acima da foto */
  .history-section > .team { display: flex; flex-direction: column; }
  .history-section > .team > .team-desktop-content { display: contents !important; }
  .history-section > .team > .team-desktop-content > h2 { order: 0; }
  .history-section > .team > .team-desktop-photo { order: 1; }
  .history-section > .team > .team-desktop-content > .team-desktop-grid { order: 2; }
  .team-desktop-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 4%;
    row-gap: 26px;
    grid-auto-rows: auto;
    margin-top: 22px;
  }
  .team-person h3 {
    margin: 0 0 6px;
    color: var(--red);
    font: 400 clamp(10px, 2.9vw, 12px)/1.25 var(--sans);
    overflow-wrap: anywhere;
  }
  .team-person p {
    margin: 0;
    color: #111;
    font: 400 clamp(9.5px, 2.7vw, 11.5px)/1.4 var(--sans);
    overflow-wrap: break-word;
  }

  /* Principais marcos — título */
  .history-section > .section-heading {
    margin: 40px var(--m) 14px;
    font: 700 clamp(16px, 4.8vw, 20px)/1.2 var(--serif);
    text-transform: uppercase;
    text-align: left;
  }

  /* Galeria assimétrica: linha 1 = 57/40, linha 2 = 34/63 (mesmas proporções do desktop) */
  .milestone-gallery {
    --w: var(--wm);
    display: grid;
    grid-template-columns: repeat(100, minmax(0, 1fr));
    grid-template-rows: calc(var(--w) * .351) calc(var(--w) * .46);
    row-gap: calc(var(--w) * .022);
    column-gap: 0;
    margin: 0 var(--m) 34px;
  }
  .milestone-gallery-1 { grid-column: 1 / 58;  grid-row: 1; }
  .milestone-gallery-2 { grid-column: 61 / 101; grid-row: 1; }
  .milestone-gallery-3 { grid-column: 1 / 35;  grid-row: 2; }
  .milestone-gallery-4 { grid-column: 38 / 101; grid-row: 2; }
  .milestone-gallery-item { position: relative; min-width: 0; min-height: 0; background: #eee9e6; overflow: hidden; }
  .milestone-gallery-item img,
  .milestone-gallery-placeholder {
    position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover;
  }

  /* Linha do tempo: tudo em uma coluna */
  .milestones-desktop {
    display: flex !important;
    flex-direction: column;
    gap: 22px;
    margin: 0 var(--m) 0;
  }
  .milestones-desktop .milestone-block {
    display: block;
    font: 400 13px/1.5 var(--sans);
  }
  .milestones-desktop .milestone-year-wrap { display: block; padding: 0; }
  .milestones-desktop .milestone-year {
    display: block;
    width: 100%;
    min-width: 0;
    padding: 2px 0 2px 8px;
    background: var(--red);
    color: #fff;
    text-align: left;
    font: 700 12px/1.3 var(--serif);
  }
  .milestones-desktop .milestone-content { padding: 0; min-width: 0; }
  .milestones-desktop .milestone-content > h3 {
    margin: 14px 0 12px;
    font: 700 15px/1.25 var(--serif);
    font-variant: small-caps;
    text-transform: none;
  }
  .milestones-desktop .milestone-two-columns {
    display: block;
  }
  .milestones-desktop .milestone-two-columns > p,
  .milestones-desktop .milestone-intro-full { margin: 0 0 12px; }
  .milestones-desktop .milestone-two-columns > ul {
    margin: 0;
    padding-left: 22px;
    list-style: disc;
  }
  .milestones-desktop .milestone-two-columns > ul li { margin: 0; padding-left: 2px; }
  .milestones-desktop .milestone-columns {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .milestones-desktop .milestone-columns p { margin: 0; text-align: left; }
}

/* Hero da página inicial em tela cheia (primeira tela = apresentação institucional) */
:root{--header-h:82px}
.home-hero{min-height:calc(100vh - var(--header-h));min-height:calc(100svh - var(--header-h))}
.home-hero .home-building{min-height:0}
#historia{scroll-margin-top:var(--header-h)}
@media(max-width:760px){
  :root{--header-h:68px}
  .home-hero{grid-template-columns:1fr;grid-template-rows:minmax(150px,1fr) auto;min-height:calc(100vh - var(--header-h));min-height:calc(100svh - var(--header-h))}
  .home-hero .home-building{grid-row:1;min-height:0;background-position:center 40%}
  .home-hero .home-intro{grid-row:2;padding:clamp(18px,3.4svh,34px) 10% clamp(22px,4svh,40px)}
  .home-hero .big-logo.official-logo-crop{width:min(100%,360px);height:clamp(110px,21svh,190px)}
  .home-hero .home-intro p{margin:clamp(12px,2.2svh,22px) 0;font-size:clamp(13.5px,2svh,15px)}
}

/* Selo oficial de Ponto de Cultura no rodapé (PNG original) */
.footer>.seal{width:auto;height:auto;border:0;border-radius:0;background:none;margin:0;padding:0 0 0 20px;align-items:flex-end;justify-content:center}
.footer>.seal img{display:block;width:100px;max-width:100%;height:auto}
@media(max-width:760px){.footer>.seal{padding-left:4px}.footer>.seal img{width:96px}}

/* Ajustes pontuais da linha do tempo: divisores e alinhamento dos textos de 2021 */
.milestones-desktop {
  gap: 48px;
}
.milestones-desktop .milestone-block {
  position: relative;
}
.milestones-desktop .milestone-block:not(:last-child)::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -24px;
  width: 100%;
  height: 0;
  min-height: 0;
  border: 0;
  border-top: 1px solid #000000;
  background: transparent;
  box-shadow: none;
  transform: none;
}
.milestones-desktop .milestone-block:first-child .milestone-columns p {
  text-align: left;
}

/* Ajustes exclusivos para a linha do tempo no mobile */
@media (max-width: 760px) {
  .milestones-desktop {
    gap: 32px; /* 16px acima e abaixo de cada divisor */
  }

  .milestones-desktop .milestone-year {
    display: inline-block;
    width: max-content;
    min-width: 0;
    padding: 2px 8px;
  }

  .milestones-desktop .milestone-block:not(:last-child)::after {
    bottom: -16px;
  }
}


/* Rodapé: redes sociais oficiais */
.footer-socials {
  align-items: flex-start;
  gap: 8px;
}
.footer-socials a {
  min-height: 22px;
  gap: 10px;
}
.footer-socials a svg {
  width: 22px;
  height: 22px;
  flex: 0 0 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}

/* Composição do rodapé mobile conforme referência do Figma */
@media (max-width: 760px) {
  .footer {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 18px 13% 16px;
    width: 100%;
    box-sizing: border-box;
  }
  .footer > div {
    width: 100%;
    min-width: 0;
    min-height: 0;
    box-sizing: border-box;
    border-right: 0;
    border-bottom: 1px solid rgba(255,255,255,.85);
    padding: 14px 0 16px;
    margin: 0;
    align-items: flex-start;
  }
  .footer > .footer-contact {
    padding-top: 0;
  }
  .footer > .footer-address p {
    align-items: flex-start;
  }
  .footer > .footer-socials {
    align-items: stretch;
    gap: 0;
    padding: 8px 0 12px;
  }
  .footer-socials a {
    justify-content: center;
    min-height: 42px;
    margin: 0;
    gap: 10px;
    font-size: 14px;
  }
  .footer-socials a svg {
    width: 22px;
    height: 22px;
    flex-basis: 22px;
  }
  .footer > .seal {
    border: 0;
    padding: 18px 0 0;
    align-items: center;
    justify-content: center !important;
  }
  .footer > .seal img {
    width: 76px;
    max-width: 100%;
    height: auto;
  }
}


/* Correcoes exclusivas do rodape mobile: divisor visivel antes das redes e alinhamento a esquerda */
@media (max-width: 760px) {
  /* Linha horizontal imediatamente acima do Instagram, abaixo do endereco. */
  .footer > div.footer-socials {
    border-top: 1px solid rgba(255,255,255,.85);
    padding-top: 14px;
    align-items: flex-start;
  }

  .footer > .footer-socials a {
    justify-content: flex-start;
  }
}

/* Acervo — composição alinhada aos layouts desktop e mobile do Figma.
   O mural/hero existente permanece intocado. */
.acervo-section{padding-top:36px}
.acervo-section>.lead{font-size:16px;line-height:1.5;margin:0 0 28px;max-width:none}
.collection-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:5.5%;row-gap:44px;align-items:start}
.collection-card{display:block;min-width:0;position:relative}
.collection-visual{height:300px;position:relative;width:100%;display:flex;align-items:flex-end}
.collection-photo-placeholder{width:50%;height:100%;background:transparent;flex:0 0 50%}
.caption-card{position:absolute;right:0;bottom:0;width:50%;min-height:108px;box-sizing:border-box;background:#e5e1df;padding:18px 16px;display:flex;flex-direction:column;justify-content:center;gap:5px}
.caption-card b{font-size:15px;line-height:1.25;font-weight:700;color:#171515}
.caption-card span{font-size:13px;line-height:1.35;color:var(--red)}
.collection-card>p{font-size:13px;line-height:1.55;margin:12px 0 0;max-width:100%;white-space:pre-line}
@media(max-width:760px){
 .acervo-section{padding:18px 5% 36px}
 .acervo-section>.lead{font-size:clamp(16px,4.2vw,20px);line-height:1.5;margin:0 0 30px}
 .collection-grid{grid-template-columns:minmax(0,1fr);gap:42px}
 .collection-card{width:100%}
 .collection-visual{height:245px}
 .collection-photo-placeholder{width:50%;flex-basis:50%}
 .caption-card{width:50%;min-height:0;padding:13px 12px;gap:4px}
 .caption-card b{font-size:15px;line-height:1.3}
 .caption-card span{font-size:13px;line-height:1.35}
 .collection-card>p{font-size:14px;line-height:1.55;margin-top:12px;white-space:pre-line}
}


/* ACERVO — estrutura e alinhamento padronizados (desktop e mobile) */
.acervo-section .collection-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  column-gap:24px;
  row-gap:24px;
  align-items:start;
}
.acervo-section .collection-card{
  display:block;
  position:relative;
  min-width:0;
}
.acervo-section .collection-visual{
  display:grid;
  grid-template-columns:49% 51%;
  align-items:end;
  width:100%;
  height:298px;
  position:relative;
  overflow:hidden;
}
.acervo-section .collection-photo,
.acervo-section .collection-photo-placeholder{
  display:block;
  width:100%;
  height:298px;
  min-width:0;
  min-height:0;
  margin:0;
  object-fit:contain;
  object-position:center center;
  background:transparent;
}
.acervo-section .collection-photo-placeholder{
  background:transparent;
}
.acervo-section .caption-card{
  position:static;
  align-self:end;
  width:100%;
  height:108px;
  min-height:108px;
  margin:0;
  padding:14px 12px;
  box-sizing:border-box;
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap:4px;
  background:#e2dfe0;
}
.acervo-section .collection-card>p{
  margin:11px 0 0;
  max-width:100%;
  white-space:pre-line;
  font-size:13px;
  line-height:1.35;
}
@media(max-width:760px){
  .acervo-section .collection-grid{
    grid-template-columns:minmax(0,1fr);
    column-gap:0;
    row-gap:24px;
  }
  .acervo-section .collection-visual{
    grid-template-columns:46% 54%;
    height:245px;
  }
  .acervo-section .collection-photo,
  .acervo-section .collection-photo-placeholder{
    width:100%;
    height:245px;
  }
  .acervo-section .caption-card{
    width:100%;
    height:auto;
    min-height:92px;
    padding:10px 11px;
  }
  .acervo-section .collection-card>p{
    margin-top:10px;
    font-size:14px;
    line-height:1.35;
  }
}


/* ACERVO — correção visual final: foto e legenda compartilham a mesma base */
.acervo-section .collection-grid{
  display:grid !important;
  grid-template-columns:repeat(2,minmax(0,1fr)) !important;
  column-gap:24px !important;
  row-gap:24px !important;
  align-items:start !important;
}
.acervo-section .collection-card{
  display:block !important;
  min-width:0 !important;
}
.acervo-section .collection-visual{
  display:flex !important;
  flex-flow:row nowrap !important;
  align-items:flex-end !important;
  justify-content:flex-start !important;
  gap:0 !important;
  width:100% !important;
  height:298px !important;
  min-height:298px !important;
  overflow:hidden !important;
}
.acervo-section .collection-visual > .collection-photo,
.acervo-section .collection-visual > .collection-photo-placeholder{
  position:static !important;
  display:block !important;
  flex:0 0 49% !important;
  width:49% !important;
  max-width:49% !important;
  height:298px !important;
  min-height:298px !important;
  margin:0 !important;
  object-fit:cover !important;
  object-position:center center !important;
  background:#e2dfe0 !important;
}
.acervo-section .collection-visual > .caption-card{
  position:static !important;
  flex:0 0 51% !important;
  width:51% !important;
  max-width:51% !important;
  height:108px !important;
  min-height:108px !important;
  margin:0 !important;
  box-sizing:border-box !important;
  align-self:flex-end !important;
}
.acervo-section .collection-card > p{
  margin:11px 0 0 !important;
}
@media(max-width:760px){
  .acervo-section .collection-grid{
    grid-template-columns:minmax(0,1fr) !important;
    row-gap:24px !important;
  }
  .acervo-section .collection-visual{
    height:245px !important;
    min-height:245px !important;
  }
  .acervo-section .collection-visual > .collection-photo,
  .acervo-section .collection-visual > .collection-photo-placeholder{
    flex-basis:46% !important;
    width:46% !important;
    max-width:46% !important;
    height:245px !important;
    min-height:245px !important;
    object-fit:cover !important;
  }
  .acervo-section .collection-visual > .caption-card{
    flex-basis:54% !important;
    width:54% !important;
    max-width:54% !important;
    height:auto !important;
    min-height:92px !important;
  }
}

/* Fundo configurável somente na área do formulário de Memórias */
.memory-wrap{position:relative;isolation:isolate;overflow:hidden}
.memory-wrap::before{
 content:"";position:absolute;inset:0;z-index:-1;
 background-image:var(--memory-bg-image,none);
 background-position:var(--memory-bg-position,center);
 background-size:var(--memory-bg-fit,cover);
 background-repeat:no-repeat;
 transform:scale(var(--memory-bg-zoom,1));
 transform-origin:center;pointer-events:none;
}
.memory-bg-admin{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(220px,.7fr);gap:20px;align-items:start;margin:18px 0 28px}
.memory-bg-preview{min-height:180px;background:#f2efed;border:1px solid #ddd;display:grid;place-items:center;overflow:hidden}
.memory-bg-preview img{display:block;width:100%;max-height:340px;object-fit:contain}
.memory-bg-empty{padding:28px;text-align:center;color:#666;font-size:14px}
.memory-bg-actions{display:grid;gap:12px}
.memory-bg-controls{display:grid;grid-template-columns:1fr 1fr;gap:16px 24px;margin:24px 0}
.memory-bg-controls h3{grid-column:1/-1;font:700 17px var(--serif);margin:12px 0 0}
.memory-bg-controls label{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;font-size:14px}
.memory-bg-controls output{font-size:12px;color:#777}
.memory-bg-controls input[type=range]{grid-column:1/-1;width:100%;accent-color:var(--red)}
.memory-bg-controls select{grid-column:1/-1;width:100%;padding:10px;border:1px solid #ddd;background:#fff}
@media(max-width:760px){
 .memory-wrap::before{background-position:var(--memory-bg-mobile-position,var(--memory-bg-position,center));background-size:var(--memory-bg-mobile-fit,var(--memory-bg-fit,cover));transform:scale(var(--memory-bg-mobile-zoom,var(--memory-bg-zoom,1)))}
 .memory-bg-admin,.memory-bg-controls{grid-template-columns:1fr}
 .memory-bg-controls h3{grid-column:1}
}


/* MEMÓRIAS — composição conforme referência visual enviada */
.memory-wrap{
  min-height:calc(100vh - 82px);
  box-sizing:border-box;
  padding:13px 0 12px !important;
  display:flex;
  align-items:flex-start;
  justify-content:center;
  background:#42c5c9 url('/assets/fundo-memorias.jpg') center center/cover no-repeat !important;
}
.memory-wrap::before{
  background-image:var(--memory-bg-image,none);
  background-position:var(--memory-bg-position,center);
  background-size:var(--memory-bg-fit,cover);
  transform:scale(var(--memory-bg-zoom,1));
}
.memory-form{
  width:65vw;
  max-width:900px;
  min-width:540px;
  box-sizing:border-box;
  margin:0 auto !important;
  padding:17px 19px 16px !important;
  background:#f0f2f1 !important;
  box-shadow:none !important;
  color:#111;
}
.memory-form h1{
  margin:0 0 17px !important;
  text-align:center;
  font-family:Georgia,'Times New Roman',serif;
  font-variant:small-caps;
  font-size:19px;
  line-height:1.25;
  font-weight:700;
}
.memory-form .form-intro{
  max-width:420px;
  margin:0 auto 19px !important;
  text-align:center;
  font-size:11px;
  line-height:1.25;
}
.memory-form label{
  display:block;
  margin:0;
  font-size:10px;
  line-height:1.2;
  font-weight:500;
}
.memory-form .form-row{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:20px;
  margin-bottom:15px;
}
.memory-form input:not([type="file"]):not([type="range"]),
.memory-form select,
.memory-form textarea{
  display:block;
  width:100%;
  min-width:0;
  box-sizing:border-box;
  margin-top:4px;
  padding:0 7px;
  border:0;
  border-radius:0;
  background:#fff;
  color:#222;
  font-family:inherit;
  font-size:9px;
  outline-offset:2px;
}
.memory-form .form-row input{
  height:38px;
}
.memory-type-field{
  min-width:0;
  padding:0;
  margin:0 0 14px;
  border:0;
}
.memory-type-field legend{
  padding:0;
  margin:0 0 6px;
  font-size:10px;
  line-height:1.2;
}
.memory-form .type-options{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:13px;
}
.memory-form .memory-type-card{
  min-width:0;
  height:78px;
  margin:0;
  padding:8px;
  border:0;
  border-radius:0;
  background:#fff;
  color:#111;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:1px;
  text-align:center;
  font-family:inherit;
  cursor:pointer;
}
.memory-form .memory-type-card strong{
  font-size:10px;
  line-height:1.25;
  font-weight:500;
}
.memory-form .memory-type-card span{
  color:#777;
  font-size:9px;
  line-height:1.2;
}
.memory-form .memory-type-card.selected{
  outline:0;
  background:#fff;
  box-shadow:inset 0 0 0 1px #e7e7e7;
}
.memory-form .memory-body-label{
  margin-bottom:13px;
}
.memory-form textarea{
  min-height:88px;
  height:88px;
  padding:9px 8px;
  resize:vertical;
  line-height:1.35;
}
.memory-form .memory-upload-label{
  margin:0;
}
.memory-form .memory-upload-label small{
  display:block;
  color:#777;
  font-size:9px;
  line-height:1.3;
}
.memory-form .filebox{
  height:136px;
  box-sizing:border-box;
  position:relative;
  display:block;
  margin-top:5px;
  padding:12px 8px;
  background:#fff;
  color:#777;
  font-size:9px;
  line-height:1.35;
}
.memory-form .filebox svg{display:none}
.memory-form .filebox input[type="file"]{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  opacity:0;
  cursor:pointer;
}
.memory-form .submit-btn{
  display:flex;
  align-items:center;
  justify-content:center;
  width:171px;
  min-width:0;
  height:42px;
  margin:14px 0 0 auto !important;
  padding:0 12px;
  border:0;
  border-radius:0;
  background:#d00008;
  color:#fff;
  font-size:11px;
  font-weight:700;
}
@media(max-width:760px){
  .memory-wrap{
    min-height:calc(100vh - 70px);
    padding:12px 0 18px !important;
    background-position:center center !important;
  }
  .memory-form{
    width:92vw;
    min-width:0;
    max-width:560px;
    padding:18px 15px 16px !important;
  }
  .memory-form h1{font-size:18px;margin-bottom:14px !important}
  .memory-form .form-intro{font-size:11px;margin-bottom:17px !important}
  .memory-form .form-row{grid-template-columns:1fr 1fr;gap:10px;margin-bottom:13px}
  .memory-form .type-options{gap:7px}
  .memory-form .memory-type-card{height:72px;padding:5px}
  .memory-form .memory-type-card strong{font-size:9px}
  .memory-form .memory-type-card span{font-size:8px}
  .memory-form textarea{height:90px;min-height:90px}
  .memory-form .filebox{height:118px}
  .memory-form .submit-btn{width:171px;height:42px}
}
@media(max-width:390px){
  .memory-form{width:94vw;padding:16px 12px !important}
  .memory-form .form-row{grid-template-columns:1fr;gap:10px}
  .memory-form .memory-type-card{height:68px}
}


/* Projetos Especiais — composição conforme Figma (desktop e mobile) */
.projects-hero{
  position:relative;display:block;
  height:clamp(220px,34vw,480px);min-height:0;
  background:#e6ed8c center/cover no-repeat;background-image:none;
}
.projects-hero-title{
  position:absolute;left:0;bottom:0;
  background:#e3dee2;color:#171515;
  padding:13px 30px 13px calc(max(4%,(100% - 1320px)/2) + 1.4%);
  font:700 clamp(17px,1.7vw,24px)/1.2 var(--serif);text-transform:uppercase;
}
.projects-content{width:100%;margin:0;padding:26px 0 0;min-width:0}
.special-project{min-width:0;margin:0 0 30px}
.special-wrap{width:min(1320px,92%);margin:0 auto;min-width:0}
.special-project>.special-wrap>h2{
  font:700 20px/1.25 var(--serif);text-transform:uppercase;
  margin:0 0 14px;padding-left:3.2%;
}
.special-project-subtitle{
  font:400 14px/1.35 var(--serif);text-transform:uppercase;
  margin:-6px 0 14px;padding-left:3.2%;
}
.special-gallery{--special-gap:10px;width:min(83%,1000px);margin:0 0 18px;display:flex;flex-direction:column;gap:var(--special-gap)}
.special-row{display:flex;align-items:flex-start;gap:var(--special-gap);width:100%;min-width:0}
.special-gallery-slot{margin:0;min-width:0}
.special-gallery-slot img{display:block;width:100%;height:auto}
.special-project-copy{
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:3%;
  padding:0 3.2%;font-size:14px;line-height:1.5;color:#171515;
}
.special-project-copy p{margin:0;white-space:pre-line}
.special-project-copy p+p,.special-project-copy p+ul,.special-project-copy ul+p{margin-top:17px}
.special-project-copy ul{margin:0;padding-left:20px;list-style:disc}
.special-project-copy li{margin:0}
.special-project-copy>div{min-width:0}
.special-project-copy>div> :last-child{margin-bottom:0}
.special-project-details-title{font:700 16px/1.3 var(--serif);text-transform:uppercase;margin:0 0 6px}
.special-project-banner{
  margin:26px 0 0;padding:12px 4%;background:#c9000b;color:#fff;
  text-align:center;font:700 13px/1.3 var(--serif);text-transform:uppercase;
}
.special-project:last-child{margin-bottom:0}
.projects-content+.support{margin-top:40px}
@media(max-width:760px){
  .projects-hero{height:42vw;min-height:150px}
  .projects-hero-title{font-size:16px;padding:7px 4% 7px 4%}
  .projects-content{padding:18px 0 0}
  .special-wrap{width:100%}
  .special-project{margin-bottom:22px}
  .special-project>.special-wrap>h2{font-size:16px;padding:0 4%;margin-bottom:12px}
  .special-project-subtitle{font-size:12px;padding:0 4%;margin:-4px 0 12px}
  .special-gallery{--special-gap:6px;width:92%;margin-bottom:16px}
  .special-project-copy{grid-template-columns:minmax(0,1fr);row-gap:12px;padding:0 5%;font-size:14px;line-height:1.5}
  .special-project-details-title{font-size:14px}
  .special-project-banner{margin-top:18px;padding:10px 5%;font-size:12px}
}

/* Painel — Projetos Especiais */
.cms-project{border:1px solid #dcdcde;background:#fff;margin:0 0 10px;border-radius:4px}
.cms-project.dragging{opacity:.5}
.cms-project-head{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#f6f7f7;flex-wrap:wrap}
.cms-project.open .cms-project-head{border-bottom:1px solid #dcdcde}
.cms-drag{cursor:grab;font-size:20px;color:#787c82;user-select:none}
.cms-project-title{flex:1;min-width:180px;text-align:left;background:none;border:0;cursor:pointer;display:grid;gap:2px;padding:0;font:inherit}
.cms-project-title small{color:#646970}
.cms-project-body{padding:14px;display:grid;gap:16px}
.cms-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}
.cms-thumb{border:1px solid #dcdcde;padding:8px;display:grid;gap:6px;background:#fafafa;cursor:grab}
.cms-thumb.dragging{opacity:.4}
.cms-thumb-img{height:120px;display:flex;align-items:center;justify-content:center;background:#eee;overflow:hidden}
.cms-thumb-img img{max-width:100%;max-height:100%;object-fit:contain}
.cms-thumb input:not([type=file]){width:100%;box-sizing:border-box;padding:5px;font-size:12px}
.cms-thumb-actions{display:flex;gap:4px;flex-wrap:wrap;align-items:center}
.cms-thumb-actions .cms-upload{padding:4px 8px;font-size:12px}
.cms-upload-inline{display:inline-flex;gap:6px;align-items:center;cursor:pointer}
.cms-thumbs{margin-top:10px}

/* ===== DESKTOP APENAS (min-width:761px) — ajustes de alinhamento e tamanho =====
   1) Sobre Nós · Principais Marcos: imagens com o mesmo tamanho das de Projetos Especiais
      (largura da galeria = min(83%,1000px) e altura = 42% dessa largura, igual a .special-gallery).
   2) Projetos Especiais: títulos e textos começam na mesma margem esquerda das imagens,
      como na página Sobre Nós. O mobile (max-width:760px) não é afetado. */
@media (min-width: 761px) {
  .milestone-gallery {
    width: min(83%, 1000px);
    grid-template-rows: auto auto;
    row-gap: 10px;
  }
  .milestone-gallery-1 { aspect-ratio: 57 / 42; }
  .milestone-gallery-2 { aspect-ratio: 40 / 42; }
  .milestone-gallery-3 { aspect-ratio: 34 / 42; }
  .milestone-gallery-4 { aspect-ratio: 63 / 42; }

  .special-project > .special-wrap > h2,
  .special-project-subtitle { padding-left: 0; }
  .special-project-copy { padding: 0; column-gap: 5.5%; }
}

/* ===== MOBILE APENAS (max-width:760px) — Sobre Nós: fotografias rentes à borda esquerda =====
   Mesma lógica de Projetos Especiais: a imagem começa na borda da tela e mantém a borda direita
   e as proporções de antes. Textos, títulos e legenda continuam com as margens atuais. */
@media (max-width: 760px) {
  .photo-story { grid-template-columns: minmax(0, 1fr); }
  .photo-story img {
    width: calc(100% + 5.5556%);
    max-width: none;
    margin-left: -5.5556%;
  }
  .photo-story p {
    width: calc(100% + 5.5556%);
    margin-left: -5.5556%;
  }
  .history-section > .milestone-gallery {
    --w: calc(100vw * .94);
    width: 94%;
    margin-left: 0;
  }
}

/* ===== Página Programação: banner configurável e modelo único de evento (Figma) ===== */
.program-hero-custom{position:relative;overflow:hidden;background:#e6e1df}
.program-hero-custom::before{content:"";position:absolute;inset:0;background-image:var(--hero-img,none);background-repeat:no-repeat;background-size:var(--hf-d,cover);background-position:var(--hp-d,50% 50%);transform:scale(var(--hz-d,1));transform-origin:var(--hp-d,50% 50%)}
.program-hero-custom.inner-hero{height:clamp(220px,34vw,480px)}
.program-hero-custom .hero-title{position:relative;z-index:1;min-width:0;background:#e3dee2;color:#171515;padding:13px 30px 13px max(4%,calc((100% - 1320px)/2));font:700 clamp(17px,1.7vw,24px)/1.2 var(--serif);text-transform:uppercase}

/* Faixa vermelha de destaque */
.prog-band{background:#c9000b;color:#fff;text-align:center;padding:14px 4%}
.prog-band h2{margin:0 0 4px;font:700 clamp(15px,1.5vw,22px)/1.25 var(--serif);text-transform:uppercase;color:#fff}
.prog-band p{margin:0;font:400 clamp(12px,1.05vw,15px)/1.4 var(--sans);color:#fff}
.prog-band .prog-band-extra{white-space:pre-line}

/* Espaço entre o painel principal e a faixa (mesmo padrão de topo de seção: .section-pad = 36px) */
.program-hero-custom+.prog-band{margin-top:36px}

/* Título EVENTOS + lista */
.prog-heading{display:inline-block;margin:0 0 24px;background:#e3dee2;color:#171515;padding:8px 34px;font:700 clamp(18px,1.9vw,26px)/1.2 var(--serif);text-transform:uppercase}
.prog-section{padding-top:clamp(20px,2.6vw,36px)}
.prog-list{display:flex;flex-direction:column}
.prog-event{min-width:0;padding:0 0 clamp(26px,2.6vw,36px);margin:0 0 clamp(26px,2.8vw,40px);border-bottom:1px solid #8d8886}
.prog-event:last-child{border-bottom:0;margin-bottom:0;padding-bottom:0}

/* Data */
.prog-date{display:flex;flex-direction:column;align-items:center;justify-content:center;width:56px;min-height:52px;margin:0 0 10px;background:#e3dee2;color:#171515;font:700 13px/1.15 var(--sans);text-transform:uppercase}
.prog-date b{font-weight:700}

/* Desktop: imagens à esquerda, informações à direita */
.prog-body{display:grid;grid-template-columns:minmax(0,52%) minmax(0,1fr);column-gap:3%;align-items:start}
.prog-event--noimg .prog-body{grid-template-columns:minmax(0,1fr)}
.prog-media{display:flex;flex-direction:column;min-width:0}
.prog-slot{margin:0;min-width:0}
.prog-slot img{display:block;width:100%;height:auto;max-height:min(27vw,380px);object-fit:cover}
.prog-info-col{min-width:0;max-width:560px;color:#171515;font-size:14px;line-height:1.5;padding-top:2px}
.prog-title{margin:0 0 12px;font:700 clamp(16px,1.5vw,22px)/1.2 var(--serif);text-transform:uppercase}
.prog-info-col p{margin:0 0 6px;white-space:pre-line;overflow-wrap:anywhere}
.prog-short{font-weight:700;font-size:15px}
.prog-rule{border:0;border-top:1px solid #8d8886;margin:12px 0}
.prog-details p{margin:0 0 3px}
.prog-details a{color:var(--red)}

@media(max-width:760px){
  .program-hero-custom.inner-hero{height:46vw;min-height:150px}
  .program-hero-custom .hero-title{font-size:16px;padding:7px 4vw}
  .program-hero-custom::before{background-size:var(--hf-m,cover);background-position:var(--hp-m,50% 50%);transform:scale(var(--hz-m,1));transform-origin:var(--hp-m,50% 50%)}
  .program-hero-custom+.prog-band{margin-top:24px}
  .prog-band{padding:12px 5vw}
  .prog-band h2{font-size:16px}
  .prog-band p{font-size:14px;font-weight:600}
  .prog-section{padding-top:18px}
  .prog-heading{margin-bottom:18px;padding:7px 5vw;font-size:17px}
  .prog-event{padding-bottom:22px;margin-bottom:26px}
  .prog-date{width:46px;min-height:50px;margin-bottom:12px}
  .prog-body{grid-template-columns:minmax(0,1fr);row-gap:16px}
  .prog-slot img{max-height:62vw}
  .prog-info-col{max-width:none;font-size:14px}
  .prog-title{font-size:16px;margin-bottom:10px}
  .prog-short{font-size:14.5px}
  .prog-rule{display:none}
  .prog-rule+.prog-details{margin-top:14px}
}

/* Painel — Gerenciar Programação */
.prog-admin-tabs{display:flex;gap:6px;flex-wrap:wrap;border-bottom:1px solid #c3c4c7;margin:0 0 6px}
.prog-admin-tabs button{background:#f6f7f7;border:1px solid #c3c4c7;border-bottom:0;padding:9px 16px;font-size:13px;color:#2271b1}
.prog-admin-tabs button.selected{background:#fff;color:#1d2327;font-weight:600;position:relative;top:1px}
.prog-admin-event{flex-wrap:wrap}
.prog-admin-event .cms-event-info{flex:1;min-width:160px;display:flex;flex-direction:column;gap:4px}
.prog-admin-actions{display:flex;gap:6px;flex-wrap:wrap}
.prog-admin-actions button:disabled{opacity:.35;cursor:not-allowed}
.prog-thumb-empty{width:76px;height:58px;border:1px dashed #c3c4c7;display:grid;place-items:center;font-size:10px;color:#8c8f94}
.prog-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin:14px 0}
.prog-thumb{border:1px solid #dcdcde;background:#fff;padding:6px;display:flex;flex-direction:column;gap:6px}
.prog-thumb img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#eee9e6}
.prog-thumb-actions{display:flex;gap:4px;flex-wrap:wrap}
.prog-thumb-actions button,.prog-thumb-replace{border:1px solid #c3c4c7;background:#f6f7f7;border-radius:3px;padding:5px 8px;font-size:12px;color:#2271b1;position:relative;cursor:pointer}
.prog-thumb-actions button:disabled{opacity:.35;cursor:not-allowed}
.prog-thumb-replace input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}
.prog-preview{border:1px dashed #c3c4c7;padding:18px;background:#fff;overflow:hidden}
.prog-banner-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:20px;align-items:start;margin:8px 0 22px}
.prog-range output{font-weight:400;color:#646970;margin-left:6px}
.prog-hero-preview.inner-hero{height:auto;aspect-ratio:1440/480;min-height:0}
.prog-hero-preview .hero-title{min-width:0;padding:6px 4%;font-size:clamp(9px,1.2vw,14px)}
.prog-hero-preview-m.inner-hero{aspect-ratio:390/179;max-width:390px}
.prog-hero-preview-m .hero-title{font-size:12px;padding:6px 5%}
.prog-hero-preview-m.program-hero-custom::before{background-size:var(--hf-m,cover);background-position:var(--hp-m,50% 50%);transform:scale(var(--hz-m,1));transform-origin:var(--hp-m,50% 50%)}
@media(max-width:850px){.prog-banner-grid{grid-template-columns:1fr}}

.prog-band-preview{margin-top:12px}
.prog-band-preview .prog-band{padding:12px 4%}

/* ===== Padronização dos banners principais (Acervo, Programação, Projetos Especiais) =====
   Uma única regra de dimensão para as três páginas. A altura vem do layout, nunca da imagem.
   Desktop: referência do Figma (1440 x 480). Mobile: referência do Figma (390 x ~179). */
:root{--banner-h:clamp(220px,34vw,480px)}
@media(max-width:760px){:root{--banner-h:max(150px,46vw)}}
.inner-hero.page-banner,.projects-hero.page-banner,.program-hero-custom.page-banner{
  position:relative;display:flex;align-items:flex-end;width:100%;height:var(--banner-h);min-height:0;max-height:none;
  overflow:hidden;flex:none;background-color:#e6e1df;background-image:none;
}
.page-banner::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background-image:var(--hero-img,none);background-repeat:no-repeat;
  background-size:var(--hf-d,cover);background-position:var(--hp-d,50% 50%);
  transform:scale(var(--hz-d,1));transform-origin:var(--hp-d,50% 50%);
}
.page-banner>.hero-title,.page-banner>.projects-hero-title{z-index:1}
.page-banner>.hero-title{position:relative;top:auto;left:auto;float:none}
.page-banner.inner-hero{align-items:flex-end}
@media(max-width:760px){
  .page-banner::before{background-size:var(--hf-m,cover);background-position:var(--hp-m,50% 50%);transform:scale(var(--hz-m,1));transform-origin:var(--hp-m,50% 50%)}
}
/* Prévia no painel administrativo: mesmas proporções do site, independentes da largura da janela */
.page-banner.page-banner-preview{height:auto;aspect-ratio:1440/480;min-height:0}
.page-banner.page-banner-preview-m{aspect-ratio:390/179;max-width:390px}
.page-banner-preview>.hero-title,.page-banner-preview>.projects-hero-title{min-width:0;padding:6px 4%;font-size:clamp(9px,1.2vw,14px)}
.page-banner-preview-m>.hero-title,.page-banner-preview-m>.projects-hero-title{font-size:12px;padding:6px 5%}
.page-banner-preview-m::before{background-size:var(--hf-m,cover);background-position:var(--hp-m,50% 50%);transform:scale(var(--hz-m,1));transform-origin:var(--hp-m,50% 50%)}
.banner-manager .banner-preview-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:18px;align-items:start;margin:0 0 14px}
.banner-manager .banner-preview-grid h4{margin:0 0 6px;font-size:13px}
.banner-manager .cms-editor-help{margin:0 0 12px}
@media(max-width:850px){.banner-manager .banner-preview-grid{grid-template-columns:1fr}}


/* ===== Retângulos de identificação dos banners públicos =====
   Títulos curtos ficam centralizados; títulos longos podem ampliar a largura.
   Não altera as dimensões dos banners nem as prévias/controles do painel. */
.page-banner:not(.page-banner-preview) > .hero-title,
.page-banner:not(.page-banner-preview) > .projects-hero-title{
  box-sizing:border-box;
  display:flex;
  align-items:center;
  justify-content:center;
  text-align:center;
  white-space:nowrap;
  width:max-content;
  min-width:260px;
  max-width:min(420px,90vw);
  height:55px;
  padding:13px 36px;
  flex:0 1 auto;
}
@media(max-width:760px){
  .page-banner:not(.page-banner-preview) > .hero-title,
  .page-banner:not(.page-banner-preview) > .projects-hero-title{
    min-width:200px;
    max-width:min(300px,90vw);
    height:40px;
    padding:7px 24px;
    flex:0 1 auto;
  }
}

/* Memórias: a estampa acompanha o formulário e toda a lista compartilhada. */
.memories-page-background{
  position:relative;
  isolation:isolate;
  overflow:hidden;
  background:transparent;
}
.memories-page-background::before{
  content:"";
  position:absolute;
  inset:0;
  z-index:-1;
  pointer-events:none;
  background-image:var(--memory-bg-image);
  background-position:var(--memory-bg-position,center);
  background-size:var(--memory-bg-fit,cover);
  background-repeat:no-repeat;
  transform:scale(var(--memory-bg-zoom,1));
  transform-origin:center;
}
.memory-wrap{
  background:transparent !important;
}
.memory-wrap::before{content:none !important;display:none !important}
.memories-page-background > .section-pad{
  position:relative;
  background:transparent !important;
}
@media(max-width:760px){
  .memories-page-background::before{
    background-position:var(--memory-bg-mobile-position,var(--memory-bg-position,center));
    background-size:var(--memory-bg-mobile-fit,var(--memory-bg-fit,cover));
    transform:scale(var(--memory-bg-mobile-zoom,var(--memory-bg-zoom,1)));
  }
}

/* ===== Ajustes pontuais de alinhamento — somente mobile ===== */
@media (max-width: 760px) {
  /* Programação: elementos visuais na borda; textos mantêm o recuo editorial. */
  .prog-section {
    padding-left: 0;
    padding-right: 5%;
  }

  .prog-heading,
  .prog-date,
  .prog-media,
  .prog-slot,
  .prog-slot img {
    margin-left: 0;
  }

  /* Somente a coluna textual recebe a margem interna da página. */
  .prog-info-col {
    padding-left: 5vw;
    padding-right: 0;
  }

  /* Sobre Nós: desloca apenas a etiqueta do ano até a borda da tela.
     O conteúdo textual permanece na posição original. */
  .milestones-desktop .milestone-year-wrap {
    margin-left: calc(-1 * var(--m));
    position: relative;
    left: -0.75vw;
  }
}


/* Memórias compartilhadas: faixa editorial exclusiva para mobile. */
@media (max-width: 760px) {
  .memories-page-background > .section-pad > .memory-shared-title {
    display: table;
    width: max-content;
    max-width: 100vw;
    margin: 0 0 18px -5vw;
    padding: 9px 5vw;
    background: #e5e1df;
    color: #171515;
    font-family: 'Playfair Display SC', Georgia, serif;
    font-size: clamp(14px, 4.2vw, 17px);
    font-weight: 700;
    line-height: 1.25;
    text-transform: uppercase;
    box-sizing: border-box;
  }
}

/* Memórias compartilhadas: título em retângulo exclusivo para desktop. */
@media (min-width: 761px) {
  .memories-page-background > .section-pad > .memory-shared-title {
    display: table;
    width: max-content;
    max-width: 100%;
    min-width: 245px;
    margin: 0 0 18px 0;
    padding: 17px 32px;
    background: #e5e1df;
    color: #171515;
    font-family: 'Playfair Display SC', Georgia, serif;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.25;
    text-transform: uppercase;
    box-sizing: border-box;
  }
}

/* Linha divisória dos eventos: recuo lateral igual ao conteúdo textual — somente mobile. */
@media (max-width: 760px) {
  .prog-event {
    position: relative;
    border-bottom: 0;
  }

  .prog-event:not(:last-child)::after {
    content: "";
    position: absolute;
    left: 5vw;
    right: 0;
    bottom: 0;
    border-bottom: 1px solid #8d8886;
    pointer-events: none;
  }
}


/* HOME MOBILE — composição de apresentação em tela cheia.
   Regras isoladas para não interferir no layout desktop nem nas páginas internas. */
@media (max-width:760px){
  .header.home-header{
    position:absolute;
    inset:0 0 auto 0;
    width:100%;
    height:0;
    min-height:0;
    padding:0;
    border:0;
    background:transparent;
    z-index:35;
    pointer-events:none;
  }
  .header.home-header .brand{display:none}
  .header.home-header .hamb{
    display:flex;
    align-items:center;
    justify-content:center;
    position:absolute;
    top:17px;
    right:13px;
    left:auto;
    width:38px;
    height:38px;
    padding:4px;
    color:var(--red);
    pointer-events:auto;
  }
  .header.home-header .hamb svg{width:30px;height:30px;stroke-width:1.25}
  .home-hero{
    display:grid;
    grid-template-columns:minmax(0,1fr);
    grid-template-rows:46% 54%;
    width:100%;
    height:100vh; /* fallback para navegadores antigos */
    height:100dvh;
    min-height:0;
    margin:0;
    padding:0;
    overflow:hidden;
  }
  .home-hero .home-intro{
    grid-column:1;
    grid-row:1;
    width:100%;
    min-width:0;
    min-height:0;
    padding:clamp(53px,9dvh,72px) 8% clamp(13px,2.5svh,22px);
    justify-content:center;
    align-items:center;
    background:#e6e1df;
  }
  .home-hero .big-logo.official-logo-crop{
    width:min(58%,210px);
    height:clamp(76px,15dvh,112px);
    flex:0 0 auto;
    margin:0 auto;
  }
  .home-hero .home-intro p{
    width:min(100%,300px);
    max-width:300px;
    margin:clamp(7px,1.5dvh,13px) 0 clamp(10px,2dvh,17px);
    font-size:clamp(11px,3.2vw,13px);
    line-height:1.2;
    text-align:center;
  }
  .home-hero .home-intro .red-btn{
    min-height:32px;
    padding:8px 20px;
    gap:7px;
    font-size:11px;
  }
  .home-hero .home-intro .red-btn svg{width:12px;height:12px}
  .home-hero .home-building{
    grid-column:1;
    grid-row:2;
    width:100%;
    height:100%;
    min-height:0;
    margin:0;
    background-position:center 40%;
    background-size:cover;
    background-repeat:no-repeat;
  }

  /* Navbar reaparece sobre o conteúdo depois que a pessoa começa a rolar a HOME. */
  .header.home-header.home-nav-visible{
    position:fixed;
    inset:0 0 auto 0;
    width:100%;
    height:68px;
    min-height:68px;
    padding:0 18px;
    background:rgba(248,246,245,.97);
    border-bottom:1px solid #e8e4e2;
    pointer-events:auto;
    z-index:50;
  }
  .header.home-header.home-nav-visible .hamb{
    top:15px;
    right:13px;
    left:auto;
  }
  #historia{scroll-margin-top:78px}
}

/* Exibe a marca institucional na navbar recolhida durante a rolagem da HOME mobile. */
@media (max-width:760px){
  .header.home-header.home-nav-visible .brand{
    display:block;
    position:absolute;
    left:14px;
    top:9px;
    width:50px;
    height:50px;
    flex:0 0 50px;
    pointer-events:auto;
  }
  .header.home-header.home-nav-visible .hamb{
    right:13px;
    left:auto;
  }
}

/* HOME MOBILE: apresentação + fotografia ocupam exatamente a primeira tela. */
@media (max-width:760px){
  main.home-main{
    display:block;
    width:100%;
    max-width:none;
    min-width:0;
    margin:0;
    padding:0 !important;
  }
  main.home-main > .home-hero{
    box-sizing:border-box;
    display:grid;
    grid-template-columns:minmax(0,1fr);
    grid-template-rows:46% 54%;
    width:100%;
    max-width:none;
    height:100vh;
    height:100dvh;
    height:var(--ios-home-height,100dvh);
    min-height:0;
    margin:0;
    padding:0;
    overflow:hidden;
  }
  main.home-main > .home-hero > .home-intro,
  main.home-main > .home-hero > .home-building{
    min-height:0;
    width:100%;
    margin:0;
  }
}


/* HOME — proporções e enquadramento alinhados às referências mobile e desktop */
.home-hero{
  grid-template-columns:35% 65%;
  min-height:calc(100svh - var(--header-h, 0px));
}
.home-hero > .home-intro{
  background:#e6e1df;
}
.home-hero > .home-building{
  min-width:0;
  min-height:0;
  background-size:cover;
  background-position:center center;
  background-repeat:no-repeat;
}

@media (max-width:760px){
  .home-hero{
    grid-template-columns:minmax(0,1fr) !important;
    grid-template-rows:47.5% 52.5% !important;
    height:100vh !important;
    height:100dvh !important;
    min-height:0 !important;
  }
  .home-hero > .home-intro{
    grid-column:1 !important;
    grid-row:1 !important;
    width:100%;
    min-height:0;
    padding:clamp(48px,9dvh,68px) 8% clamp(14px,2.5dvh,22px);
    justify-content:center;
    background:#e6e1df;
  }
  .home-hero > .home-building{
    grid-column:1 !important;
    grid-row:2 !important;
    width:100%;
    height:100%;
    min-height:0;
    background-position:center center;
    background-size:cover;
  }
}


/* Enquadramento configurável da fotografia principal da Home */
.home-building{position:relative;overflow:hidden;background:#e6e1df}
.home-building-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:var(--home-desktop-x,50%) var(--home-desktop-y,50%);transform:scale(var(--home-desktop-zoom,1));transform-origin:center;transition:transform .15s ease}
.home-crop-editor{margin-top:22px}
.home-crop-device{padding:18px 0;border-top:1px solid #d9dce2;display:grid;grid-template-columns:minmax(220px,320px) minmax(220px,1fr);gap:12px 24px;align-items:center}
.home-crop-device h4{grid-column:1/-1;margin:0;font-size:15px}
.home-crop-preview{height:170px;overflow:hidden;background:#e6e1df;position:relative;border:1px solid #c9cbd1}
.home-crop-preview.is-mobile{width:140px;height:250px;justify-self:center}
.home-crop-preview img{width:100%;height:100%;display:block;object-fit:cover;transform-origin:center}
.home-crop-device label{display:grid;grid-template-columns:1fr auto;gap:6px;font-size:13px}
.home-crop-device label input{grid-column:1/-1;width:100%;accent-color:var(--red)}
.cms-secondary-button{justify-self:start;padding:8px 12px;border:1px solid #c9cbd1;background:#fff;border-radius:4px;font-size:12px}
@media(max-width:760px){
 .home-building-image{object-position:var(--home-mobile-x,50%) var(--home-mobile-y,50%);transform:scale(var(--home-mobile-zoom,1))}
 .home-crop-device{grid-template-columns:1fr}
 .home-crop-device h4{grid-column:1}
}

/* Editor visual de corte da fotografia principal da Home */
.home-building-image{object-position:var(--home-desktop-x,50%) var(--home-desktop-y,50%);transform:scale(var(--home-desktop-zoom,1));}
.home-crop-preview{width:100%;aspect-ratio:16/9;height:auto;max-height:250px;touch-action:none;cursor:grab;user-select:none;}
.home-crop-preview:active{cursor:grabbing;}
.home-crop-preview img{object-fit:cover;pointer-events:none;}
.home-crop-preview.is-mobile{width:150px;height:auto;aspect-ratio:9/16;max-height:260px;}
.home-crop-grid{position:absolute;inset:0;pointer-events:none;border:1px solid rgba(255,255,255,.9);background:linear-gradient(to right,transparent 33.15%,rgba(255,255,255,.55) 33.33%,transparent 33.5%,transparent 66.5%,rgba(255,255,255,.55) 66.67%,transparent 66.85%),linear-gradient(to bottom,transparent 33.15%,rgba(255,255,255,.55) 33.33%,transparent 33.5%,transparent 66.5%,rgba(255,255,255,.55) 66.67%,transparent 66.85%);box-shadow:inset 0 0 0 1px rgba(0,0,0,.15);}
.home-crop-hint{position:absolute;left:8px;bottom:8px;padding:5px 8px;background:rgba(0,0,0,.62);color:#fff;font-size:11px;letter-spacing:.02em;pointer-events:none;}
@media(max-width:760px){.home-building-image{object-position:var(--home-mobile-x,50%) var(--home-mobile-y,50%);transform:scale(var(--home-mobile-zoom,1));}}
