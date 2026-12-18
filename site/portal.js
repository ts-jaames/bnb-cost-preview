(function(){"use strict";var E=window.PROJECT,s=function(e,t){return(t||document).querySelector(e)},u=function(e,t){return Array.prototype.slice.call((t||document).querySelectorAll(e))},C=document.body.getAttribute("data-page"),z=`        <!-- Top Navigation Bar -->
        <header class="top-nav">
            <div class="top-nav-left">
                <a class="brand-lockup" title="Home" aria-label="BNBUILDERS {{SHORT}} home" href="#" data-stub>
                    <span class="brand-logo-stack" aria-hidden="true"><span class="brand-wordmark">BNBUILDERS</span></span>
                    <span class="brand-separator" aria-hidden="true"></span>
                    <span class="project-mark">
                        <span class="project-name">{{SHORT}}</span>
                        <span class="project-address">{{STREET}}</span>
                    </span>
                </a>
            </div>

            <nav class="top-nav-links">
                <a class="nav-link" href="#" data-stub>OVERVIEW</a>

                <a class="nav-link" href="#" data-stub>ABOUT BNB</a>


                <a class="nav-link{{A_COST}}" href="{{COST}}">COST</a>

                <a class="nav-link{{A_SCHEDULE}}" href="{{SCHEDULE}}">SCHEDULE</a>

                <a class="nav-link" href="#" data-stub>SAFETY</a>

                <a class="nav-link" href="#" data-stub>3D MODELS</a>


                <a class="nav-link" href="#" data-stub>DECISIONS</a>
            </nav>

            <div class="top-nav-right">
                <button type="button"
                        class="theme-toggle theme-toggle--desktop"
                        data-theme-toggle
                        aria-pressed="false"
                        aria-label="Switch to light presentation mode"
                        title="Switch to light presentation mode">
                    <span class="theme-toggle-track" aria-hidden="true">
                        <span class="theme-toggle-icon theme-toggle-icon--moon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 3a6 6 0 1 0 9 9 9 9 0 1 1-9-9z"></path>
                            </svg>
                        </span>
                        <span class="theme-toggle-icon theme-toggle-icon--sun">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="4"></circle>
                                <path d="M12 2v2"></path>
                                <path d="M12 20v2"></path>
                                <path d="m4.93 4.93 1.41 1.41"></path>
                                <path d="m17.66 17.66 1.41 1.41"></path>
                                <path d="M2 12h2"></path>
                                <path d="M20 12h2"></path>
                                <path d="m6.34 17.66-1.41 1.41"></path>
                                <path d="m19.07 4.93-1.41 1.41"></path>
                            </svg>
                        </span>
                        <span class="theme-toggle-thumb"></span>
                    </span>
                </button>
                <button class="hamburger-btn" id="hamburgerBtn" aria-label="Toggle navigation">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
                    <div class="user-menu" data-clarity-mask="true">
                        <button class="user-avatar" id="userMenuToggle" aria-label="Account menu">
                            B
                        </button>
                        <div class="user-dropdown" id="userDropdown">
                            <div class="user-dropdown-name">Sample user</div>
                                <button type="button" class="user-dropdown-signout">Sign Out</button>
                        </div>
                    </div>
            </div>
        </header>

        <!-- Mobile slide-out drawer -->
        <div class="mobile-nav-backdrop" id="mobileNavBackdrop"></div>
        <aside class="mobile-drawer" id="mobileDrawer">
            <div class="mobile-drawer-header">
                <span class="mobile-drawer-title">NAVIGATION</span>
                <button class="mobile-drawer-close" id="mobileDrawerClose" aria-label="Close menu">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>

            <nav class="mobile-drawer-nav">
                <a class="mobile-drawer-link" href="#" data-stub>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                    Overview
                </a>
                <a class="mobile-drawer-link" href="#" data-stub>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                    About BNB
                </a>
                <a class="mobile-drawer-link{{A_COST}}" href="{{COST}}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    Cost
                </a>
                <a class="mobile-drawer-link{{A_SCHEDULE}}" href="{{SCHEDULE}}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    Schedule
                </a>
                <a class="mobile-drawer-link" href="#" data-stub>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    Safety
                </a>
                <a class="mobile-drawer-link" href="#" data-stub>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                    3D Models
                </a>
                <a class="mobile-drawer-link" href="#" data-stub>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                    Decisions
                </a>
            </nav>

            <div class="mobile-drawer-footer">
                <div class="mobile-theme-panel">
                    <div class="mobile-theme-copy">
                        <span class="mobile-theme-kicker">Mode</span>
                        <span class="mobile-theme-label" data-theme-toggle-label>Brand View</span>
                    </div>
                    <button type="button"
                            class="theme-toggle theme-toggle--mobile"
                            data-theme-toggle
                            aria-pressed="false"
                            aria-label="Switch to light presentation mode"
                            title="Switch to light presentation mode">
                        <span class="theme-toggle-track" aria-hidden="true">
                            <span class="theme-toggle-icon theme-toggle-icon--moon">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M12 3a6 6 0 1 0 9 9 9 9 0 1 1-9-9z"></path>
                                </svg>
                            </span>
                            <span class="theme-toggle-icon theme-toggle-icon--sun">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="4"></circle>
                                    <path d="M12 2v2"></path>
                                    <path d="M12 20v2"></path>
                                    <path d="m4.93 4.93 1.41 1.41"></path>
                                    <path d="m17.66 17.66 1.41 1.41"></path>
                                    <path d="M2 12h2"></path>
                                    <path d="M20 12h2"></path>
                                    <path d="m6.34 17.66-1.41 1.41"></path>
                                    <path d="m19.07 4.93-1.41 1.41"></path>
                                </svg>
                            </span>
                            <span class="theme-toggle-thumb"></span>
                        </span>
                    </button>
                </div>
                    <div class="mobile-drawer-profile" data-clarity-mask="true">
                        <div class="mobile-drawer-profile-info">
                            <div class="mobile-drawer-avatar">
                                B
                            </div>
                            <div class="mobile-drawer-user-details">
                                <span class="mobile-drawer-user-name">Sample user</span>
                                <span class="mobile-drawer-user-label">Signed in</span>
                            </div>
                        </div>
                            <button type="button" class="mobile-drawer-signout-btn">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                                    Sign Out
                                </button>
                    </div>
            </div>
        </aside>`,Y='<footer class="site-footer"><span>BNBUILDERS | '+E.project.footer.toUpperCase()+" | "+E.project.street.toUpperCase()+"</span></footer>",T=s("#app"),_=T.innerHTML;T.className="app-layout",T.innerHTML=z.replace(/\{\{SHORT\}\}/g,E.project.short).replace(/\{\{STREET\}\}/g,E.project.street).replace(/\{\{COST\}\}/g,C==="cost"?"index.html":"../cost/index.html").replace(/\{\{SCHEDULE\}\}/g,C==="schedule"?"index.html":"../schedule/index.html").replace(/\{\{A_COST\}\}/g,C==="cost"?" active":"").replace(/\{\{A_SCHEDULE\}\}/g,C==="schedule"?" active":"")+'<main class="main-content" id="main">'+_+"</main>"+Y,u("[data-stub]").forEach(function(e){e.addEventListener("click",function(t){t.preventDefault()})}),u(".user-dropdown-signout, .mobile-drawer-signout-btn").forEach(function(e){e.disabled=!0,e.title="Sample page"});var g=document.documentElement;function D(e,t){if(g.setAttribute("data-theme",e),g.setAttribute("data-bs-theme",e),g.style.colorScheme=e,u("[data-theme-toggle]").forEach(function(r){var o=e==="dark",l=o?"Switch to light presentation mode":"Switch to dark brand view";r.setAttribute("aria-pressed",String(o)),r.setAttribute("aria-label",l),r.title=l}),u("[data-theme-toggle-label]").forEach(function(r){r.textContent=e==="dark"?"Brand View":"Presentation View"}),t)try{localStorage.setItem("bnb-theme",e)}catch{}}u("[data-theme-toggle]").forEach(function(e){e.addEventListener("click",function(){D(g.getAttribute("data-theme")==="dark"?"light":"dark",!0)})}),D(g.getAttribute("data-theme")==="dark"?"dark":"light",!1);var G=s("#mobileDrawer"),O=s("#mobileNavBackdrop");function S(e){G.classList.toggle("open",e),O.classList.toggle("show",e)}s("#hamburgerBtn").addEventListener("click",function(){S(!0)}),s("#mobileDrawerClose").addEventListener("click",function(){S(!1)}),O.addEventListener("click",function(){S(!1)});var H=s("#userDropdown");s("#userMenuToggle").addEventListener("click",function(e){e.stopPropagation(),H.classList.toggle("show")}),document.addEventListener("click",function(){H.classList.remove("show")});var R=["current","refined","reimagined"],j=new URLSearchParams(location.search),J=[[".ce-card-h h2","Direct by trade group","Direct cost by trade"],[".ce-card-h h2","Finish level \xB7 budget options","Budget options"],[".ce-card-h h2","Oct 14 estimate \u2192 GMP","What changed since Oct 14"],[".ce-card-h h2","Cascade","From direct cost to total"],[".pg-heading","Manufacturer Origins","Where the products came from"],[".pq-tile-label","After need-by","Arrived late"],[".pq-toggle","Late vs need-by","Late"],[".pq-toggle","Lead \u2265 8 wk","Long lead"],[".ce-card-r","by CSI division \xB7 share of direct \xB7 $ / SF","by division \xB7 share of direct \xB7 $ per SF"],[".top-nav-links .nav-link","OVERVIEW","Overview"],[".top-nav-links .nav-link","ABOUT BNB","About BNB"],[".top-nav-links .nav-link","COST","Cost"],[".top-nav-links .nav-link","SCHEDULE","Schedule"],[".top-nav-links .nav-link","SAFETY","Safety"],[".top-nav-links .nav-link","3D MODELS","3D models"],[".top-nav-links .nav-link","DECISIONS","Decisions"],[".site-footer span","BNBUILDERS | HARLOW YARD OFFICE TENANT IMPROVEMENT | 1140 MARLOW STREET","BNBuilders \xB7 Harlow Yard office tenant improvement \xB7 1140 Marlow Street"],[".sg-project-name","BNBUILDERS HARLOW YARD","BNBuilders Harlow Yard"],[".page-toc-link","Schedule","Summary"]];function k(){var e=s(".ce")||s(".schedule-hero"),t=document.documentElement.style;if(!e||!e.offsetWidth){t.removeProperty("--nav-l"),t.removeProperty("--nav-r");return}var r=e.getBoundingClientRect(),o=r.right,l=document.documentElement.clientWidth;t.setProperty("--nav-l",Math.max(32,Math.round(r.left))+"px"),t.setProperty("--nav-r",Math.max(32,Math.round(l-o))+"px")}window.addEventListener("resize",k),window.addEventListener("load",k),setTimeout(k,250),setTimeout(k,1e3),document.fonts&&document.fonts.ready&&document.fonts.ready.then(k);function X(e){var t=function(o){var l=s(".ce-card-r",o),d=l&&/from\s+(.+)$/i.exec(l.textContent);return d?"vs "+d[1].trim():"Change"},r={"ce-h-grp":{labels:["Division","Mix","Cost","Share","$ per SF"],hint:!0},"ce-h-pkg":{labels:["Package","","Mix","Direct cost",t],hint:!0},"ce-h-type":{labels:["Type","Cost","Share"]},"ce-h-cas":{labels:["Item","Rate","","Running total"],hint:!0},"ce-h-cont":{labels:["Component","Cost","$ per SF"]},"ce-h-oth":{labels:["Item","Cost","$ per SF"]}};u(".ce-card").forEach(function(o){var l=s(".ce-card-h h2",o),d=l&&r[l.id],c=s(".ce-rows",o),i=s(".rf-colhead",o);if(!e||!d||!c){i&&i.parentNode.removeChild(i),o.classList.remove("rf-hascols");return}var a=s("li.ce-row",c);if(a&&!(i&&i.parentNode===c&&c.firstChild===i)){i&&i.parentNode.removeChild(i);var n=document.createElement("li");n.className=a.className.replace(/\s*\bis-sel\b/,"")+" rf-colhead",n.setAttribute("aria-hidden","true"),Array.prototype.forEach.call(a.children,function(y,v){var p=document.createElement("span"),f=d.labels[v],m=getComputedStyle(y).textAlign;p.textContent=typeof f=="function"?f(o):f||"",p.style.textAlign=m==="start"?"left":m,n.appendChild(p)}),c.insertBefore(n,c.firstChild),d.hint&&o.classList.add("rf-hascols")}})}var A="bnb-cost-breakdown";function ee(){try{return sessionStorage.getItem(A)==="1"}catch{return!1}}function te(e){try{sessionStorage.setItem(A,e?"1":"0")}catch{}}function I(e){var t=e.target,r=s(".rf-bd-btn",e.host);if(t.classList.add("rf-bd"),t.id=e.id,!r){var o=function(){try{return sessionStorage.getItem(e.key)==="1"}catch{return!1}},l=function(a){try{sessionStorage.setItem(e.key,a?"1":"0")}catch{}},d=o();t.classList.toggle("rf-bd-closed",!d),t.inert=!d,r=document.createElement("button"),r.type="button",r.className="rf-bd-btn",r.setAttribute("data-for",e.id);var c=function(a){var n=(a?"Hide ":"Show ")+e.noun;r.setAttribute("aria-expanded",String(a)),r.setAttribute("aria-label",n),r.title=n};r.setAttribute("aria-controls",e.id),c(d),r.innerHTML='<svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';var i=null;r.addEventListener("click",function(a){a.stopPropagation();var n=r.getAttribute("aria-expanded")!=="true";c(n),l(n),i&&(i.cancel(),i=null);var y=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(y||!t.animate){t.classList.toggle("rf-bd-closed",!n),t.inert=!n;return}n&&(t.classList.toggle("rf-bd-closed",!1),t.inert=!1);var v=getComputedStyle(t),p={height:t.getBoundingClientRect().height+"px",paddingTop:v.paddingTop,paddingBottom:v.paddingBottom,borderBottomWidth:v.borderBottomWidth,opacity:1},f={height:e.dropBorder?"0px":"1px",paddingTop:"0px",paddingBottom:"0px",borderBottomWidth:e.dropBorder?"0px":v.borderBottomWidth,opacity:0};t.classList.add("rf-bd-anim"),i=t.animate(n?[f,p]:[p,f],{duration:220,easing:"cubic-bezier(0.32, 0.72, 0, 1)"}),i.onfinish=function(){n||(t.classList.add("rf-bd-closed"),t.inert=!0),t.classList.toggle("rf-bd-anim",!1),i=null},i.oncancel=function(){t.classList.toggle("rf-bd-anim",!1)}}),e.host.appendChild(r)}}function q(e){if(e){var t=s('.rf-bd-btn[data-for="'+e.id+'"]');t&&t.parentNode.removeChild(t),e.classList.toggle("rf-bd-closed",!1),e.classList.toggle("rf-bd",!1),e.id="",e.inert=!1}}function K(e){var t=s(".ce-strip");if(t)if(!e)q(t);else{var r=null;u(".ce-kpi").forEach(function(i){var a=s(".ce-l",i);a&&/^total project cost/i.test(a.textContent.trim())&&(r=i)});var o=r&&s(".ce-kpi-v",r);o&&I({target:t,host:o,id:"ceStrip",key:A,noun:"breakdown"})}u(".schedule-metric-card").forEach(function(i){var a=s(".schedule-metric-detail",i);a&&(e&&!i.dataset.rlTip?(i.dataset.rlTip="1",i.setAttribute("data-tip",a.textContent.trim()),i.setAttribute("tabindex","0"),a.classList.add("rf-sronly")):!e&&i.dataset.rlTip&&(delete i.dataset.rlTip,i.toggleAttribute("data-tip",!1),i.toggleAttribute("tabindex",!1),a.classList.toggle("rf-sronly",!1)))});var l=s("#milestones");if(l)if(!e)q(l);else{var d=null;u(".schedule-metric-card").forEach(function(i){var a=s(".schedule-metric-label",i);a&&/program to move-in/i.test(a.textContent)&&(d=i)});var c=d&&s(".schedule-metric-value",d);c&&I({target:l,host:c,id:"milestones",key:"bnb-schedule-timeline",noun:"timeline",dropBorder:!0})}}var b=null,B=!1;function P(e){J.forEach(function(i){u(i[0]).forEach(function(a){if(!a.children.length){var n=a.textContent.trim();e&&n===i[1]?(a.dataset.rl=i[1],a.textContent=i[2]):!e&&a.dataset.rl&&(a.textContent=a.dataset.rl,delete a.dataset.rl)}})});var t=s(".ce-head"),r=window.derive&&window.PROJECT&&window.derive.deriveCost?window.derive.deriveCost(window.PROJECT):null,o=s(".rf-lede");if(o&&(!e||!t))o.parentNode.removeChild(o);else if(e&&t&&r&&!o){var l=function(i){return"$"+Math.abs(Math.round(i)).toLocaleString("en-US")},d=document.createElement("p");d.className="rf-lede",d.innerHTML="The GMP is <b>"+l(r.totalProject)+"</b>, "+l(r.gmpChange)+(r.gmpChange>=0?" above":" below")+" the "+(window.PROJECT.cost.may22_label||"earlier")+" estimate.";var c=s(".ce-title",t);(c&&c.parentNode?c.parentNode:t).appendChild(d)}u(".pq-toolbar").forEach(function(i){var a=s(".rf-div",i),n=s(".pq-chips",i);if(!e){a&&a.parentNode.removeChild(a);return}if(n){var y=s(".pq-chip.is-on",n),v=y?y.dataset.div:"all";if(!(a&&a.dataset.val===v&&a.dataset.n===String(n.children.length))){a&&a.parentNode.removeChild(a);var p=document.createElement("label");p.className="rf-div",p.dataset.val=v,p.dataset.n=String(n.children.length);var f=document.createElement("select");f.setAttribute("aria-label","Division"),u(".pq-chip",n).forEach(function(m){var L=document.createElement("option");L.value=m.dataset.div,L.textContent=m.dataset.div==="all"?"All divisions":m.textContent.trim().replace(/^(\S+)\s+/,"$1  "),m.dataset.div===v&&(L.selected=!0),f.appendChild(L)}),f.addEventListener("change",function(){var m=s('.pq-chip[data-div="'+f.value+'"]',n);m&&m.click()}),p.appendChild(f),i.insertBefore(p,i.firstChild)}}}),u(".schedule-section-label").forEach(function(i){var a=/·\s*saved\s+(.+)$/i.exec(i.textContent),n=i.parentElement&&i.parentElement.querySelector(".schedule-section-copy");n&&(e&&a&&!n.dataset.rlHtml?(n.dataset.rlHtml=n.innerHTML,n.appendChild(document.createTextNode(" Log saved "+a[1].trim()+"."))):!e&&n.dataset.rlHtml&&(n.innerHTML=n.dataset.rlHtml,delete n.dataset.rlHtml))}),X(e),K(e)}function Q(e){b&&(b.disconnect(),b=null),P(e);var t=s(".main-content");!e||!t||!window.MutationObserver||(b=new MutationObserver(function(){B||(B=!0,requestAnimationFrame(function(){B=!1,b&&(b.disconnect(),P(!0),b.observe(t,{childList:!0,subtree:!0}))}))}),b.observe(t,{childList:!0,subtree:!0}))}function U(e){g.dataset.view=e,R.forEach(function(a){var n=s("#css-"+a);n&&(n.media=a===e?"all":"not all")});var t=u('link[id^="css-rx"]'),r=s("#rxApp");if(t.length&&r){var o=e==="reimagined";if(t.forEach(function(a){a.media=o?"all":"not all"}),o){var l=s("#css-reimagined");l&&(l.media="not all")}r.hidden=!o;var d=s("#app");d&&(d.style.display=o?"none":"");var c=s(".page-toc");c&&(c.style.display=o?"none":""),window.rxSchedule&&window.rxSchedule.mount(o),window.rxCost&&window.rxCost.mount(o)}window.rx&&window.rx.layout(e==="reimagined"),window.portal&&window.portal.redraw&&window.portal.redraw(),Q(e==="refined"),k(),u(".viewswitch button").forEach(function(a){a.setAttribute("aria-pressed",String(a.dataset.set===e))}),window.vsThumb&&window.vsThumb();try{var i=new URL(location.href);i.searchParams.set("view",e),history.replaceState(null,"",i)}catch{}u(".top-nav-links a.nav-link, .mobile-drawer-link").forEach(function(a){var n=a.getAttribute("href");!n||n.charAt(0)==="#"||a.setAttribute("href",n.split("?")[0]+"?view="+e)})}var Z=[[".top-nav .brand-lockup","brand"],[".rx-app .rx-wm","brand"],[".top-nav .nav-link","nav"],[".top-nav .theme-toggle","theme"],[".rx-app #rxTheme","theme"],[".top-nav .user-menu","user"],[".rx-app .rx-avatar","user"],[".site-footer","footer"],[".page-toc","toc"],[".rx-rail","rail"],[".ce-title","title"],[".schedule-title","title"],[".rx-app .rx-ph h1","title"],[".ce-head","ce-head"],[".ce-title","ce-title"],[".ce-source","ce-source"],[".ce-kpi","kpi"],[".ce-strip li","strip"],[".ce-card","card"],[".ce-sources","ce-sources"],[".schedule-kicker","s-kicker"],[".schedule-title","s-title"],[".schedule-subtitle","s-sub"],[".schedule-metric-card","s-metric"],["#milestones .ms-header","ms-head"],["#msCard","ms-card"],["#phases .schedule-section-header","ph-head"],["#phases .schedule-card","ph-card"],["#procurement .schedule-section-header","pq-head"],["#procurement .pq-tile","pq-tile"],["#procurement .pq","pq"],["#sourcing .pg-root","globe"]];function M(e){Z.forEach(function(t){u(t[0]).forEach(function(r,o){r.style.viewTransitionName=e?t[1]+"-"+o:""})})}var N=!0,V=null;function W(e){var t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=function(){if(!N&&!t&&document.startViewTransition&&g.dataset.view!==e){M(!0);var o=document.startViewTransition(function(){U(e),window.dispatchEvent(new Event("resize"))});o.finished.then(function(){M(!1)},function(){M(!1)})}else U(e);N=!1};V=e,!N&&!t&&g.dataset.view!==e?(u(".viewswitch button").forEach(function(o){o.setAttribute("aria-pressed",String(o.dataset.set===e))}),window.vsThumb&&window.vsThumb(),setTimeout(function(){V===e&&r()},250)):r()}var x=document.createElement("div");x.className="vs-root",x.innerHTML='<div class="vs-wrap"><span class="vs-glass" aria-hidden="true"></span></div><p class="vs-tag">Built for you by <b>Sparq</b></p>';var w=document.createElement("div");w.className="viewswitch",w.setAttribute("role","group"),w.setAttribute("aria-label","Page version"),w.innerHTML='<span class="vs-thumb" aria-hidden="true"></span><button type="button" data-set="current">Current</button><button type="button" data-set="refined">Refined</button><button type="button" data-set="reimagined">Reimagined</button>',x.firstChild.appendChild(w),document.body.appendChild(x),window.vsThumb=function(){var e=w.querySelector('button[aria-pressed="true"]'),t=w.querySelector(".vs-thumb");!e||!t||!e.offsetWidth||(t.style.width=e.offsetWidth+"px",t.style.transform="translateX("+e.offsetLeft+"px)")},window.addEventListener("resize",window.vsThumb),document.fonts&&document.fonts.ready&&document.fonts.ready.then(window.vsThumb),u("button",w).forEach(function(e){e.addEventListener("click",function(){W(e.dataset.set)})});var F=j.get("view")==="proposed"?"refined":j.get("view");W(R.indexOf(F)>-1?F:"current"),window.vsThumb(),requestAnimationFrame(function(){requestAnimationFrame(function(){x.classList.add("is-ready")})});var h=document.createElement("div");h.className="ce-tip",h.id="ceTip",h.setAttribute("role","tooltip"),h.hidden=!0,document.body.appendChild(h);function $(e,t,r){h.textContent=e.getAttribute("data-tip"),h.hidden=!1;var o=h.offsetWidth,l=h.offsetHeight,d=Math.min(t+14,window.innerWidth-o-8),c=r+16;c+l>window.innerHeight-8&&(c=Math.max(8,r-l-12)),h.style.left=Math.max(8,d)+"px",h.style.top=c+"px"}document.addEventListener("mousemove",function(e){var t=e.target.closest&&e.target.closest("[data-tip]");t?$(t,e.clientX,e.clientY):h.hidden=!0}),document.addEventListener("focusin",function(e){var t=e.target.closest&&e.target.closest("[data-tip]");if(t){var r=t.getBoundingClientRect();$(t,r.left+24,r.top+r.height/2)}}),document.addEventListener("focusout",function(){h.hidden=!0}),document.addEventListener("keydown",function(e){e.key==="Escape"&&(h.hidden=!0,S(!1))}),window.portal={$:s,$$:u,project:E,makeTipsFocusable:function(){u("[data-tip]").forEach(function(e){e.hasAttribute("tabindex")||e.setAttribute("tabindex","0")})}}})();
