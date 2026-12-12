(function(){
// EN translations. Bulgarian is the default text kept in the HTML itself.
var EN={
  "hub.classic": "With an external antenna",
  "hub.classic.desc": "A hub with an external antenna for Zigbee devices and STEVORA OS pre-installed.",
  "hub.standard": "With built-in Zigbee",
  "hub.standard.desc": "Our new base model is in development. Pair compatible Zigbee devices directly with the hub, without buying a separate adapter.",
  "hub.matter": "With Zigbee and Matter",
  "hub.matter.desc": "A new model in development with built-in Zigbee and an additional module for Matter devices that use Thread.",
"nav.video":"Video","vd.h":"A walk through STEVORA","vd.apps.h":"The apps live","vd.apps.lead":"iPhone and Android: home, climate, energy and the AI assistant with the breathing orb.","vd.live.h":"STEVORA OS live","vd.live.lead":"The whole system in action: lighting, climate, security, the live energy flow, the AI assistant and settings.","vd.lead":"The hub, the browser, iPhone and iPad, Android and the wall panel — with a voice-over explaining what happens.",
"nav.idea":"Idea","nav.features":"Features","nav.how":"How it works","nav.install":"Installation","nav.compare":"Comparison","nav.faq":"FAQ","nav.cta":"Enquire",
"hero.eyebrow":"A smart home operating system",
"hero.h1":"A smart home <em>your way.</em>",
"hero.lead":"Connect your devices once and the home presents itself. The same view in the browser, on Android and on iPhone/iPad, in Bulgarian and English, with control over your data.",
"hero.cta1":"Request an installation","hero.cta2":"See the idea",
"hero.note":"Under active development. Version 2.0 is not yet fully verified on physical hardware — see “Status” below.",
"strip.1b":"Local first","strip.1":"The home runs at home","strip.2b":"3 platforms","strip.2":"OS, Android, iPhone/iPad","strip.3b":"BG + EN","strip.3":"Bulgarian and English","strip.4b":"No mandatory cloud","strip.4":"for everyday control",
"idea.h":"The idea",
"idea.lead":"A modern home can do a lot, but using it often means dashboards to build, technical names to decipher and a different experience on every screen. STEVORA starts from a simple idea: <b>connect your devices once and the home presents itself.</b>",
"idea.c1h":"It adapts to your home","idea.c1":"Rooms, devices and controls come from what is really installed. Nothing is preset for a particular house.",
"idea.c2h":"It shows only what is true","idea.c2":"A control appears only when the device supports it. A device that is offline is shown as unavailable.",
"idea.c3h":"The same home everywhere","idea.c3":"The browser, Android and iPhone/iPad read the same rooms, permissions and settings from the system.",
"idea.c4h":"Your data stays yours","idea.c4":"Local first. Remote access to the home only with the home's consent.",
"feat.h":"What you get",
"feat.1h":"Home and Rooms","feat.1":"Devices are grouped by room, with the room taken from the device's settings.",
"feat.2h":"Climate","feat.2":"Zones by room, measured temperature first, and a climate centre for the whole home.",
"feat.3h":"Energy","feat.3":"Grid, solar, battery and individual devices — when your home measures them.",
"feat.4h":"Robots and appliances","feat.4":"One card per robot vacuum or mower, with the commands it really offers.",
"feat.5h":"Automations and scenes","feat.5":"A visual editor, helpers and ready-made blueprints.",
"feat.6h":"AI assistant","feat.6":"Text and voice through the assistants you configure.",
"feat.7h":"People and access","feat.7":"Accounts, roles, per-user visibility and two-factor sign-in.",
"feat.8h":"System care","feat.8":"Integrations, network, backups, logs, repairs and updates — all inside STEVORA.",
"how.h":"How it works","how.lead":"Three parts, one home. STEVORA OS is the brain; the apps and panels are its faces.",
"how.1":"Runs on a small hub at home. Built on open-source Home Assistant, it provides its own interface in the browser. Device compatibility comes from that foundation.",
"how.2h":"Android and iPhone/iPad apps","how.2":"The same home in your pocket. The apps read rooms, permissions and available controls from your system and show only what devices can really do.",
"how.3h":"Wall panels","how.3":"An Android tablet becomes a room or central panel: kiosk mode, admin PIN, pairing by short code or QR, silent automatic updates.",
"how.fine":"Screens from the STEVORA apps.",
"st.h":"Status — honestly","st.lead":"STEVORA is under active development. Here is what is built and what is not yet verified.",
"st.a":"Available, tested in simulations","st.a1":"STEVORA OS 2.0 (interface, rooms, climate, energy, robots, automations)","st.a2":"Android app (2.x), including wall-panel mode","st.a3":"iPhone/iPad app (installed via Xcode for testing)","st.a4":"Signed updates with a full backup before installing",
"st.b":"Not yet verified in a real home","st.b1":"Over-the-network updates and automatic restart on physical hardware","st.b2":"Pairing and automatic updates on a real panel tablet","st.b3":"“Hey Stevora” (experimental) with real voices","st.b4":"CarPlay, camera and voice on device in iOS",
"st.c":"In development / planned","st.c1":"Public distribution of the apps (today: test invitations, not on Google Play / App Store)","st.c2":"A central system-health service (anonymous technical reports) and a paid AI assistant — not yet released in the OS and apps","st.c3":"Warranty, terms and subscriptions: not yet defined",
"lite.eyebrow":"Starter package","lite.p":"A home hub with the system ready and a phone app. Everything you need to get started.",
"lite.i1":"Hub: compact computer with 4 GB of memory, built-in Zigbee module, case with STEVORA engraving, power supply, cooling and STEVORA OS pre-installed","lite.i2":"STEVORA app for an Android phone","lite.i3":"Preparation and testing before dispatch",
"lite.fine":"The phone is not included. The app is provided by invitation. All prices include VAT. Travel costs: €0.37 for each kilometre of distance (there and back) beyond the first 20 km from Plovdiv.",
"lite.vat":"incl. VAT","lite.cta":"Request Lite","inst.sub":"Services separately",
"inst.h":"Installation and services","inst.lead":"Start with the STEVORA Lite starter package or request an on-site installation. All prices include VAT.",
"inst.p1h":"Consultation","inst.p1":"Survey of the home and devices, what is compatible, a plan for rooms and panels.",
"inst.p2h":"System installation","inst.p2":"STEVORA OS on the hardware, device pairing, rooms, users, backups.",
"inst.p3h":"Wall panels","inst.p3":"A tablet prepared and set up as a room or central panel. The price includes the tablet and the app setup.",
"inst.p4h":"Training and support","inst.p4":"We show how to use it, set up automations and help when something goes wrong.",
"inst.pr1":"Price: 50 € + travel costs outside 20 km from Plovdiv","inst.pr2":"Price: 120 € + travel costs outside 20 km from Plovdiv. The consultation fee is deducted when you buy the installation.",
"inst.terms":"The consultation fee is deducted from the installation price only when the system is purchased with installation from us. If you prefer to install it yourself, the consultation fee is not refunded.",
"pk1.d":"A hub for self-installation.","pk.fin":"incl. VAT","pk.w":"1-year warranty for factory defects","pk.cta":"Request","pk.pop":"Most popular start","pk.travel":"+ travel costs outside 20 km from Plovdiv",
"pk2.d":"We come, install and configure.","pk2.i1":"Everything in Lite","pk2.i2":"On-site survey, installation and setup (€120; the consultation fee is deducted)","pk2.i3":"Training during the installation — included",
"pk3.h":"STEVORA Home","pk3.d":"Hub, installation and two wall panels.","pk3.p":"from €904","pk3.i1":"Everything in Lite + Installation","pk3.i2":"2 wall panels: tablet, app setup and mounting (from €250 each)","pk3.i3":"1-year warranty for factory defects of all elements",
"pk4.h":"Custom","pk4.d":"More panels, specific devices or support.","pk4.p":"by agreement","pk4.s":"after a consultation (€50)","pk4.i1":"Survey and plan for your home","pk4.i2":"Support on site or remote — by agreement, depending on the problem",
"inst.pr3":"Price: from €250 each","inst.pr4":"Training is included with installation. Otherwise €25 + possible travel costs. Support: by agreement, on site or remote.",
"ad.h":"Add-ons",
"ad.1h":"Switches and modules for lighting and appliances","ad.1":"Control of lamps and other compatible devices.","ad.1p":"from €21 each",
"ad.2h":"Modules for LED strips and similar","ad.2":"On/off, dimming and scenes for light strips and similar loads.","ad.2p":"from €82 each",
"ad.3h":"Smart breaker with metering","ad.3":"Protection and consumption metering in the electrical panel. Installed only by a qualified electrician.","ad.3p":"from €116 each",
"ad.4h":"Smart radiator thermostat","ad.4":"Temperature by room, schedules and the climate centre. Valve compatibility is checked at the survey. Connects directly to the hub — the Zigbee module is built in.","ad.4p":"€35 each",
"ad.ph":"“Heating” package","ad.pd":"Smart heating by room.","ad.pi1":"4 smart radiator thermostats","ad.pi3":"Setup in STEVORA (rooms, temperatures, schedules) — included when ordered with installation",
"ad.fine":"Prices are for the devices themselves, excluding installation and travel. Connecting electrical modules and breakers is agreed according to the electrical system. Compatibility with a specific device is confirmed at the survey.",
"nav.soon":"Coming soon",
"sn.h":"Coming soon","sn.lead":"We are working on cloud services and an AI assistant that will extend STEVORA. The home keeps working locally without them.","sn.badge":"Coming soon",
"sn.1h":"STEVORA Cloud Basic","sn.1d":"Basic system monitoring.","sn.1p":"€0","sn.1s":"included","sn.1i1":"Anonymous system-health reports: version, hardware, issues","sn.1i2":"Notifications about problems and recommendations right in STEVORA","sn.1i3":"No name, address or contacts",
"sn.2h":"STEVORA Cloud Care","sn.2d":"Support and remote help.","sn.2p":"€3.99/mo","sn.2s":"incl. VAT","sn.2i1":"A linked home profile and support history","sn.2i2":"Remote access by a technician only with your consent, limited in time","sn.2i3":"Priority help when something goes wrong",
"sn.3h":"STEVORA AI","sn.3d":"A home assistant with voice and text commands.","sn.3p":"from €2.99/mo","sn.3s":"incl. VAT","sn.3i1":"Control and questions about the home in Bulgarian and English","sn.3i2":"Processed on servers in the EU","sn.3i3":"3-day free trial on request","sn.3i4":"<b>Standard €2.99/mo</b> — a fast assistant for everyday commands","sn.3i5":"<b>Plus €15.99/mo</b> — more accurate for complex requests",
"sn.fine":"Cloud Care and STEVORA AI are optional. There is no remote access to the home without the home's consent. Payment will be through STEVORA and later also through the app stores.",
"alt.hub":"STEVORA hub","hub.h":"STEVORA Hub","hub.p":"A small hub for the home with a built-in Zigbee module, a case carrying the STEVORA engraving, cooling and a status light. It arrives with STEVORA OS pre-installed.",
"inst.price":"Price: [to be filled in]",
"inst.s1":"Enquiry","inst.s2":"Survey and quote","inst.s3":"Installation","inst.s4":"Training",

"cmp.h":"How it is different",
"cmp.lead":"We do not claim STEVORA is “the best”. Here is where we bet differently and what the vendors say about themselves. Checked on 9 Dec 2026 against public pages — please re-check before deciding.",
"cmp.ha":"An open platform with local control and privacy by principle; the cloud is optional. <b>STEVORA is built on it</b> — device support comes from there. The difference is the experience: a ready, tidy interface for household members, the same on three platforms, and installation as a service so you need not learn setup.",
"cmp.apple":"According to Apple, remote control, sharing and automations need a home hub (HomePod or Apple TV). It works within the Apple ecosystem. STEVORA has its own app for both Android and iPhone/iPad, plus wall panels.",
"cmp.google":"Some features (e.g. longer video history, Gemini for Home) are part of the paid Google Home Premium subscription. STEVORA aims at everyday control without a subscription; additional services are optional.",
"cmp.st":"According to Samsung, SmartThings Edge runs automations on the hub rather than in the cloud for Zigbee, Z-Wave and Wi-Fi devices. STEVORA is open to other brands and comes with a Bulgarian interface and an installation service.",
"cmp.c4":"Professionally installed custom systems through authorised dealers — Control4 stresses the installer's role in reliability and support. STEVORA aims at similar care (installation + support) on an open foundation.",
"cmp.lox":"Loxone says its core automation runs locally, without internet, via the Miniserver and a network of certified partners. STEVORA targets homes with mixed devices, without needing a dedicated wiring project.",
"cmp.whyh":"In short, what we bet on",
"cmp.w1":"Local first and privacy by default.","cmp.w2":"The same interface on browser, Android, iPhone/iPad and wall panel.","cmp.w3":"Bulgarian and English from the start, not as an add-on.","cmp.w4":"An open base for many device brands + an installation service.","cmp.w5":"Shows only controls that are really supported — no dead buttons.",
"cmp.fine":"These are goals and design principles. We have not compared the systems side by side in a real home and do not claim better reliability or lower cost.",
"faq.h":"Frequently asked questions",
"faq.q1":"What is STEVORA?","faq.a1":"A smart home operating system with its own interface, built on open-source Home Assistant, plus apps for Android and iPhone/iPad.",
"faq.q2":"Do I need Home Assistant?","faq.a2":"Not separately. STEVORA OS includes it. STEVORA apps work with a STEVORA OS system and do not sign in to a plain Home Assistant server.",
"faq.q3":"Does it work without internet?","faq.a3":"The system is “local first”: controlling local devices does not depend on a manufacturer's cloud. Devices that themselves require a cloud remain dependent on it.",
"faq.q4":"Which devices are supported?","faq.a4":"The foundation supports thousands of integrations. We check specific compatibility at the consultation — we do not guarantee every device.",
"faq.q5":"Are the apps in the stores?","faq.a5":"The app is provided by invitation. Contact us for access.",
"faq.q6":"How much does it cost?","faq.a6":"The STEVORA Lite starter package is €284, or €404 with installation. Consultation and survey €50, installation €120, wall panel from €250. All prices include VAT. Travel costs: €0.37 per km of distance (there and back) beyond the first 20 km from Plovdiv. Warranty: 1 year for factory defects of the hardware.",
"faq.q7":"What happens to my data?","faq.a7":"The home's data stays in the home. Remote access to your home happens only with consent.Details are in the privacy policy.",
"faq.q8":"Is it affiliated with Home Assistant / Open Home Foundation?","faq.a8":"No. STEVORA is an independent project, not affiliated with or endorsed by it. Home Assistant is a trademark of the Open Home Foundation.",
"ct.h":"Installation enquiry","ct.lead":"Fill in the form — it opens your email app with a ready message. Nothing is sent from this page and nothing is stored without your action.",
"ct.name":"Name","ct.email":"Email","ct.phone":"Phone (optional)","ct.city":"City / region","ct.type":"What are you interested in?","ct.msg":"Message",
"ct.consent":"I agree that the data I enter will be included in an email to STEVORA to answer my enquiry.",
"ct.send":"Open email","ct.c1":"Email","ct.c2":"Phone","ct.c3":"Owner",
"ft.p":"STEVORA is an independent project, not affiliated with or endorsed by Home Assistant or the Open Home Foundation. All trademarks belong to their respective owners.",
"ft.priv":"Privacy","ft.terms":"Licences and terms","ft.draft":"Draft for review — not published.",
"pv.h":"Privacy","pv.p1":"This site uses no tracking cookies, ads or external scripts. The enquiry form does not send data by itself: it opens your email client and you decide whether to send the message.",
"pv.p2":"The STEVORA product has its own privacy policy, shown at installation. The full text: <a data-site-href=\"privacy\" href=\"#privacy\" target=\"_blank\" rel=\"noopener\">PRIVACY.md</a>.",
"tm.h":"Licences and terms","tm.p1":"STEVORA is proprietary software; terms of use and the licence are provided with the product. Open-source components (e.g. Home Assistant, Apache License 2.0 for the apps' base) keep their own licences — see NOTICE and THIRD_PARTY_NOTICES. Full texts: <a data-site-href=\"terms\" href=\"#terms\" target=\"_blank\" rel=\"noopener\">TERMS.md</a> · <a data-site-href=\"license\" href=\"#terms\" target=\"_blank\" rel=\"noopener\">LICENSE</a> · <a data-site-href=\"notices\" href=\"#terms\" target=\"_blank\" rel=\"noopener\">THIRD_PARTY_NOTICES.md</a>.",
"alt.ipad":"STEVORA on a tablet: home screen","alt.phone":"STEVORA on iPhone","alt.climate":"Climate","alt.energy":"Energy","alt.ai":"AI assistant","alt.room":"Room panel","alt.penergy":"Panel: energy",
"js.noemail":"Contact email is not configured yet (config.js). Nothing was opened.","js.consent":"Please tick the consent box and fill in name and email.","js.ok":"Your email app should open. If not, copy the text and send it manually.",
"js.sub":"STEVORA enquiry"
};
var BG_MSG={"js.noemail":"Имейлът за контакт още не е настроен (config.js). Нищо не е отворено.","js.consent":"Моля, отбележи съгласието и попълни име и имейл.","js.ok":"Пощата ти трябва да се отвори. Ако не, копирай текста и го изпрати ръчно.","js.sub":"Запитване за STEVORA"};
var lang="bg";
var els=document.querySelectorAll("[data-i18n]"),alts=document.querySelectorAll("[data-i18n-alt]");
els.forEach(function(e){e.dataset.bg=e.innerHTML});
alts.forEach(function(e){e.dataset.bg=e.getAttribute("alt")});
function t(k){return lang==="en"?EN[k]:BG_MSG[k]}
function setLang(l){
  lang=l;document.documentElement.lang=l;
  els.forEach(function(e){var k=e.dataset.i18n;e.innerHTML=(l==="en"&&EN[k]!==undefined)?EN[k]:e.dataset.bg});
  alts.forEach(function(e){var k=e.dataset.i18nAlt;e.setAttribute("alt",(l==="en"&&EN[k])?EN[k]:e.dataset.bg)});
  document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.lang===l)});
  document.title=l==="en"?"STEVORA — A smart home your way":"STEVORA — Умният дом по твоя начин";
  var tv=document.getElementById('tour');if(tv){var wasPlaying=false;tv.poster='assets/video/poster-'+l+'.jpg';tv.querySelector('source').src='assets/video/stevora-'+l+'.mp4';tv.load()}var lv=document.getElementById('live');if(lv){lv.poster='assets/video/os-live-poster-'+l+'.jpg';lv.querySelector('source').src='assets/video/os-live-'+l+'.mp4';lv.load()}['ios','android'].forEach(function(d){var v=document.getElementById('app-'+d);if(v){v.poster='assets/video/app-'+d+'-poster-'+l+'.jpg';v.querySelector('source').src='assets/video/app-'+d+'-'+l+'.mp4';v.load()}});
  fillSite();
  try{localStorage.setItem("stevora-lang",l)}catch(e){}
}
function fillSite(){
  var S=window.SITE||{};
  document.querySelectorAll("[data-site]").forEach(function(e){var v=S[e.dataset.site];if(v){e.textContent=v}else if(!e.dataset.ph){e.dataset.ph=e.textContent}else{e.textContent=e.dataset.ph}});
  document.querySelectorAll("[data-site-href]").forEach(function(e){var v=S[e.dataset.siteHref];if(v){e.href=v}});
}
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){setLang(b.dataset.lang)})});
var burger=document.getElementById("burger"),menu=document.getElementById("menu");
burger.addEventListener("click",function(){var o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
menu.addEventListener("click",function(){menu.classList.remove("open")});
var f=document.getElementById("form"),m=document.getElementById("form-msg");
f.addEventListener("submit",function(ev){
  ev.preventDefault();var d=new FormData(f),S=window.SITE||{};
  if(!d.get("consent")||!d.get("name")||!d.get("email")){m.textContent=t("js.consent");return}
  if(!S.email){m.textContent=t("js.noemail");return}
  var body=["Име/Name: "+d.get("name"),"Email: "+d.get("email"),"Телефон/Phone: "+(d.get("phone")||"-"),"Град/City: "+(d.get("city")||"-"),"Тема/Topic: "+d.get("type"),"","Съобщение/Message:",d.get("msg")||""].join("\n");
  m.textContent=t("js.ok");
  location.href="mailto:"+encodeURIComponent(S.email).replace("%40","@")+"?subject="+encodeURIComponent(t("js.sub"))+"&body="+encodeURIComponent(body);
});
document.querySelectorAll("[data-pack]").forEach(function(b){b.addEventListener("click",function(){var s=f.querySelector("select[name=type]");for(var i=0;i<s.options.length;i++){if(s.options[i].value===b.dataset.pack)s.selectedIndex=i}})});
var saved=null;try{saved=localStorage.getItem("stevora-lang")}catch(e){}
fillSite();
if(saved==="en"||(!saved&&(navigator.language||"").slice(0,2)!=="bg"))setLang("en");
})();
