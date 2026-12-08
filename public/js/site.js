/* WOW Marketing — shared content, chrome (nav, footer, space) and motion for every page.
   Load it with a plain <script> at the end of <body>, before the page's own scripts. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const p2 = n => String(n).padStart(2, '0');
const PHONE = '966595797076';
const wa = t => 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(t);
const waSvc = s => wa('السلام عليكم، حاب أعرف أكثر عن خدمة: ' + s);

// ---------- content (the live wow-saudiarabia.com copy, plus detail written for these pages) ----------
const SVC = [
 {k:'الاستراتيجية',sub:'الاستراتيجية التسويقية',d:'نبني لك خارطة واضحة تبدأ من فهم السوق والجمهور والمنافسين، وتنتهي بخطة قابلة للتنفيذ والقياس.',
  inc:['تحليل السوق والمنافسين وفرص التميّز','تحديد الشرائح المستهدفة وشخصيات العملاء','تموضع العلامة ورسائلها الأساسية','خطة القنوات وتوزيع الميزانية','مؤشرات أداء واضحة ولوحة قياس'],fit:'تبي تعرف وين تصرف، وليش، وكيف تقيس النتيجة.'},
 {k:'الإعلانات',sub:'إدارة الإعلانات المدفوعة',d:'نخطط وننفذ ونحسن الحملات الإعلانية بهدف واضح: نتائج أفضل، وإنفاق أذكى، ونمو قابل للقياس.',
  inc:['إعداد الحسابات وربط التتبع والتحويلات','حملات على سناب شات وتيك توك وميتا وجوجل وX','اختبار المواد الإعلانية والجماهير باستمرار','تحسين الإنفاق حسب العائد، مو حسب الانطباع','تقارير أداء مفهومة مع توصيات'],fit:'تصرف على الإعلانات وما تعرف بالضبط وش اللي يجيب مبيعات.'},
 {k:'التجارة الإلكترونية',sub:'',d:'نساعد المتاجر الإلكترونية على تحسين التجربة، ورفع التحويل، وبناء رحلة شراء أكثر كفاءة.',
  inc:['تحليل رحلة الشراء ونقاط التسرّب','تحسين صفحات المنتجات والعروض','استعادة السلات المتروكة','رفع متوسط قيمة الطلب','خطط المواسم: رمضان، اليوم الوطني، الجمعة البيضاء'],fit:'متجرك يجيب زيارات، لكن الطلبات أقل من المتوقع.'},
 {k:'متاجر زد',sub:'تطوير وتحسين متاجر زد',d:'من تأسيس المتجر وتحسين تجربة المستخدم إلى تطوير صفحات المنتجات ومسار الشراء.',
  inc:['تأسيس المتجر وإعداده على منصة زد','تصميم الواجهة وتجربة المستخدم','صفحات منتجات مقنعة وواضحة','تبسيط مسار الدفع والشحن','ربط أدوات التتبع والتسويق'],fit:'تبدأ متجرك على زد، أو تبي تطوّر متجر قائم.'},
 {k:'المحتوى',sub:'صناعة المحتوى',d:'نحوّل استراتيجية العلامة إلى محتوى بصري وكتابي يخدم الهدف، وليس مجرد محتوى للنشر.',
  inc:['استراتيجية المحتوى وخطة النشر','كتابة إبداعية بصوت علامتك','تصوير المنتجات والفيديو القصير','محتوى إعلاني بأسلوب صنّاع المحتوى','إدارة حسابات التواصل الاجتماعي'],fit:'تنشر باستمرار، لكن المحتوى ما يخدم هدف واضح.'},
 {k:'الهوية والتصميم',sub:'',d:'نبني حضورًا بصريًا واضحًا ومميزًا وقابلًا للتطبيق على مختلف نقاط التواصل.',
  inc:['الشعار والهوية البصرية','دليل استخدام الهوية','صوت العلامة ونبرتها','التغليف والمطبوعات','قوالب جاهزة للمنصات الرقمية'],fit:'علامتك جديدة، أو حضورها البصري ما يعكس قيمتها.'},
 {k:'التحليلات',sub:'التحليلات وتحسين الأداء',d:'نقرأ البيانات، ونكتشف فرص التحسين، ونحوّل الأرقام إلى قرارات تسويقية.',
  inc:['إعداد GA4 وأدوات التتبع','لوحات قياس مخصصة لعلامتك','تحليل القمع ومعدلات التحويل','اختبارات A/B مبنية على فرضيات','تقارير دورية بتوصيات عملية'],fit:'عندك أرقام كثيرة، وقرارات قليلة.'},
 {k:'الحلول الرقمية',sub:'',d:'نربط التسويق والمحتوى والمتجر والتجربة الرقمية ضمن منظومة واحدة.',
  inc:['صفحات هبوط للحملات والإطلاقات','أتمتة الرسائل عبر واتساب والبريد','ربط الأنظمة والتكاملات','تجربة رقمية موحّدة عبر كل القنوات'],fit:'أدواتك كثيرة، لكنها ما تشتغل مع بعض.'}];
SVC.forEach(s => s.t = s.sub || s.k);
const FUN = ['زيارة', 'تفاعل', 'إضافة للسلة', 'شراء', 'عميل', 'نمو'];
const THINK = [['الاستراتيجية', 'قبل التنفيذ.'], ['التجربة', 'قبل الإعلان.'], ['البيانات', 'قبل القرار.'], ['النمو', 'قبل الضجة.']];
const JOUR = ['نفهم', 'نحلل', 'نخطط', 'نبني', 'نطلق', 'نحسن', 'نوسع'];
const ARTS = [
 {s:'ads',t:'كيف تعرف أن إعلانك يحتاج تعديل؟',c:'إعلانات مدفوعة',d:'قراءة عملية للإشارات التي تسبق القرار.'},
 {s:'store',t:'المتجر الجميل مو دائمًا متجر يبيع.',c:'تجارة إلكترونية',d:'الجمال بداية، لكن الرحلة هي ما يصنع التحويل.'},
 {s:'growth',t:'وش الفرق بين الظهور والنمو؟',c:'استراتيجية',d:'لماذا لا تكفي المشاهدات وحدها لصناعة أثر.'}];

// shared gradients + the eight arrangements of the WOW mark's shapes (portrait 400x640 windows)
const D = '<defs><radialGradient id="gS" cx="35%" cy="30%"><stop offset="0" stop-color="#9ae6a6"/><stop offset=".65" stop-color="#1f8247"/><stop offset="1" stop-color="#0b4423"/></radialGradient><linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7dcd3"/><stop offset="1" stop-color="#d79f90"/></linearGradient><radialGradient id="gB" cx="35%" cy="25%"><stop offset="0" stop-color="#3a3f3c"/><stop offset=".4" stop-color="#0b0d0c"/><stop offset="1" stop-color="#000"/></radialGradient><clipPath id="zc"><rect x="162" y="232" width="76" height="76" rx="16"/></clipPath></defs>';
const ART = [
 '<circle cx="200" cy="250" r="70" fill="url(#gS)"/><g fill="none" stroke="#8dcd8e"><circle cx="200" cy="250" r="115" opacity=".35"/><circle cx="200" cy="250" r="160" opacity=".2"/><circle cx="200" cy="250" r="205" opacity=".1"/></g>',
 '<polygon points="200,140 360,420 40,420" fill="url(#gP)" transform="rotate(180 200 300)"/><circle cx="200" cy="150" r="56" fill="url(#gS)"/><g stroke="#8dcd8e" opacity=".5"><path d="M200 440 L200 520"/><path d="M140 430 L110 500"/><path d="M260 430 L290 500"/></g>',
 '<rect x="95" y="150" width="210" height="210" rx="34" fill="none" stroke="#8dcd8e" stroke-opacity=".55" stroke-width="2" transform="rotate(-10 200 255)"/><rect x="115" y="170" width="210" height="210" rx="34" fill="none" stroke="#8dcd8e" stroke-opacity=".2" transform="rotate(-10 220 275)"/><circle cx="200" cy="255" r="60" fill="url(#gS)"/>',
 '<g fill="none" stroke="#8dcd8e" stroke-opacity=".35" stroke-width="1.5"><rect x="70" y="140" width="76" height="76" rx="16"/><rect x="162" y="140" width="76" height="76" rx="16"/><rect x="254" y="140" width="76" height="76" rx="16"/><rect x="70" y="232" width="76" height="76" rx="16"/><rect x="254" y="232" width="76" height="76" rx="16"/><rect x="70" y="324" width="76" height="76" rx="16"/><rect x="162" y="324" width="76" height="76" rx="16"/><rect x="254" y="324" width="76" height="76" rx="16"/></g><image href="img/zid.jpg" x="162" y="232" width="76" height="76" clip-path="url(#zc)"/>',
 '<path d="M-20 330 C 80 180, 160 460, 240 300 S 380 160, 440 230" fill="none" stroke="#8dcd8e" stroke-width="3" stroke-opacity=".8"/><path d="M-20 380 C 80 230, 160 510, 240 350 S 380 210, 440 280" fill="none" stroke="#8dcd8e" stroke-opacity=".25"/><circle cx="240" cy="300" r="38" fill="url(#gS)"/>',
 '<circle cx="240" cy="190" r="86" fill="url(#gS)"/><ellipse cx="170" cy="262" rx="96" ry="64" fill="url(#gB)"/><rect x="118" y="254" width="104" height="13" rx="6.5" fill="#f3d6cd" transform="rotate(-22 170 260)"/><polygon points="96,318 268,318 190,470" fill="url(#gP)"/>',
 '<g fill="url(#gS)"><rect x="70" y="360" width="38" height="70" rx="10"/><rect x="128" y="320" width="38" height="110" rx="10"/><rect x="186" y="270" width="38" height="160" rx="10"/><rect x="244" y="210" width="38" height="220" rx="10"/><rect x="302" y="140" width="38" height="290" rx="10"/></g><path d="M70 330 L340 110" stroke="#f0c9be" stroke-width="2.5" stroke-dasharray="7 9"/><circle cx="340" cy="110" r="9" fill="#f0c9be"/>',
 '<g stroke="#8dcd8e" stroke-opacity=".4" stroke-width="1.5"><path d="M110 170 L210 270 L310 180 M210 270 L190 400 M110 170 L190 400 M310 180 L190 400 M110 170 L310 180"/></g><circle cx="110" cy="170" r="20" fill="url(#gS)"/><circle cx="210" cy="270" r="32" fill="url(#gS)"/><circle cx="310" cy="180" r="17" fill="#f0c9be"/><circle cx="190" cy="400" r="24" fill="#fbf1ee"/>'];
const COV = [
 '<rect width="400" height="220" fill="#06180b"/><polygon points="150,40 290,40 220,190" fill="url(#gP)"/><circle cx="300" cy="70" r="30" fill="url(#gS)"/>',
 '<rect width="400" height="220" fill="#f3dbd6"/><circle cx="200" cy="110" r="66" fill="url(#gS)"/><circle cx="200" cy="110" r="96" fill="none" stroke="#13703c" stroke-opacity=".25"/>',
 '<rect width="400" height="220" fill="#8dcd8e"/><ellipse cx="200" cy="112" rx="92" ry="60" fill="url(#gB)"/><rect x="150" y="104" width="100" height="13" rx="6.5" fill="#f3d6cd" transform="rotate(-20 200 110)"/>'];
const art = (i, cls = 'on') => `<svg viewBox="0 0 400 640" preserveAspectRatio="xMidYMid slice" class="${cls}">${ART[i]}</svg>`;
const cover = i => `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">${COV[i]}</svg>`;
const card = (a, i, d = 0) => `<a class="ac rv" data-cat="${a.c}" href="article.html#${a.s}" style="--d:${d}ms"><div class="cv">${cover(i)}</div><div class="bd"><span class="ct">${a.c}</span><h3>${a.t}</h3><p>${a.d}</p><span class="go"><i>←</i>اقرأ المقال</span></div></a>`;

// ---------- chrome ----------
const page = document.body.dataset.page || 'home';
const NAV = [['index.html', 'الرئيسية', 'home'], ['about.html', 'عن واو', 'about'], ['services.html', 'خدماتنا', 'services'], ['ecommerce.html', 'التجارة الإلكترونية', 'ecommerce'], ['insights.html', 'المعرفة', 'insights']];
const WAI = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';
const IGI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
const TTI = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.7-.3-3.9-1.1v5.6c0 3.4-2.3 6-5.7 6-3.1 0-5.4-2.4-5.4-5.3 0-3.3 2.8-5.7 6.2-5.2v3.2c-1.5-.4-3 .6-3 2.1 0 1.2 1 2.1 2.2 2.1 1.3 0 2.3-.9 2.3-2.6V3h3.4Z"/></svg>';
const SCI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3c-3 0-5 2.2-5 5.2v2.3l-1.6-.4c-.6 0-.9.6-.5 1l1.8 1.1c-.5 1.4-1.7 2.8-3.4 3.3.2.7 1.3 1 2.4 1.1l.4 1.2 1.6-.2c.9 0 1.8 1.4 4.3 1.4s3.4-1.4 4.3-1.4l1.6.2.4-1.2c1.1-.1 2.2-.4 2.4-1.1-1.7-.5-2.9-1.9-3.4-3.3l1.8-1.1c.4-.4.1-1-.5-1l-1.6.4V8.2C17 5.2 15 3 12 3Z"/></svg>';
const TT = 'https://www.tiktok.com/@wow_marketing1', SC = 'https://www.snapchat.com/add/wow_marketing1';
const ZID = '<span class="zid"><img src="img/zid.jpg" alt="زد">مزود خدمة معتمد من منصة زد</span>';
const EMAIL = 'info@wow-saudiarabia.com';
const isActive = n => n[2] === page || (page === 'article' && n[2] === 'insights');
document.body.insertAdjacentHTML('afterbegin', `<div id="ld"><div class="pill"><i id="ldb"></i></div></div><div id="space"></div><canvas id="sky"></canvas>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${D}</svg>
<nav><div class="bar"><a href="index.html" class="logo"><img src="img/logo.png" alt="WOW Marketing Agency"></a>
<ul>${NAV.map(n => `<li><a href="${n[0]}"${isActive(n) ? ' class="on"' : ''}>${n[1]}</a></li>`).join('')}</ul>
<a href="contact.html" class="btn mint sm">ابدأ مشروعك <span class="ar">←</span></a><button class="burger" aria-label="القائمة"><i></i><i></i></button></div></nav>
<div id="menu">${NAV.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}<a href="contact.html" style="color:var(--mn)">ابدأ مشروعك</a></div>`);

const main = $('main');
if (document.body.dataset.cta !== 'off' && page !== 'home') main.insertAdjacentHTML('beforeend', `<section class="pcta"><div class="room stage">
 <div class="glow"></div><div class="planet"><span class="rb"></span><i></i><span class="rf"></span></div>
 <div class="wrap"><div class="txt"><span class="tag rv"><i></i>جاهز للخطوة الجاية؟</span>
 <h2 class="H"><span data-split>خل علامتك</span><br><span data-split style="--d:150ms">تصنع</span> <span class="pw rv" style="--d:380ms">أثر.</span></h2>
 <p class="lead rv" style="--d:300ms">احكِ لنا عن مشروعك، ونبدأ من المكان الصحيح.</p>
 <div class="row rv" style="--d:420ms"><a class="btn mint" href="contact.html">ابدأ مشروعك <span class="ar">←</span></a><a class="btn line" href="${wa('السلام عليكم، حاب أبدأ مشروع مع واو.')}">تواصل عبر واتساب</a></div></div></div></div></section>`);

main.insertAdjacentHTML('afterend', `<footer><div class="wrap">
 <div class="fg">
  <div><div class="tg">نصنع الأثر الذي <span class="s">تستحقه علامتك</span></div>
   <div class="soc"><a href="https://wa.me/${PHONE}" aria-label="واتساب">${WAI}</a><a href="https://instagram.com/wow_marketing1" aria-label="إنستغرام">${IGI}</a><a href="${TT}" aria-label="تيك توك">${TTI}</a><a href="${SC}" aria-label="سناب شات">${SCI}</a></div></div>
  <div><h4>روابط</h4><ul>${NAV.map(n => `<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}<li><a href="contact.html">تواصل معنا</a></li></ul></div>
  <div><h4>خدماتنا</h4><ul>${SVC.slice(0, 6).map((s, i) => `<li><a href="services.html#s${i + 1}">${s.t}</a></li>`).join('')}</ul></div>
  <div><h4>تواصل معنا</h4><div class="ci">
   <div><b>واتساب</b><a href="https://wa.me/${PHONE}" dir="ltr">+966 59 579 7076</a></div>
   <div><b>إنستغرام · تيك توك · سناب شات</b><span dir="ltr">@wow_marketing1</span></div>
   <div><b>البريد الإلكتروني</b><a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a></div>
   <div><b>العنوان</b><span>مقر زد، الرياض</span></div>
   <div><b>أوقات العمل</b><span>من الأحد إلى الخميس</span></div></div></div>
 </div>
 <div class="big"><img src="img/logo.png" alt=""></div>
 <div class="legal"><span>© 2026 واو للتسويق. جميع الحقوق محفوظة.</span>
  <div class="ids">${ZID}<span>السجل التجاري <b dir="ltr">7049845923</b></span></div></div>
</div></footer>
<a class="wa" href="https://wa.me/${PHONE}" aria-label="تواصل عبر واتساب">${WAI}</a>`);

$$('[data-art]').forEach(el => el.insertAdjacentHTML('afterbegin', art(+el.dataset.art)));

// client logos, cut out of their backgrounds in one ivory colour: [file in img/clients, name, display height in px]
// heights balance the shapes: wide wordmarks sit lower, round marks taller, so they all read the same size
const CLIENTS = [['oud.png', 'عود المشاري', 54], ['acm.png', 'ACM Laboratoire Dermatologique', 60], ['lufy.png', 'لوفي ستور', 50], ['cor.png', 'COR Chocolate', 74], ['seboradin.png', 'Seboradin', 50], ['brunia.png', 'Brunia', 90], ['nshq-w.svg', 'نشق', 70], ['argan.png', 'Argan & Co.', 50], ['redtable.png', 'Red Table', 76], ['qafela.png', 'قافلة خولان الملاحي', 98]];
const logo = c => `<span class="lg" style="--h:${c[2]}px"><img src="img/clients/${c[0]}" alt="${c[1]}" draggable="false"></span>`;
// one marquee track: the list twice per half so it never shows a gap, then doubled for the -50% loop
const logoTrack = list => { const h = [...list, ...list].map(logo).join(''); return h + h.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"') };
window.WOW = { CLIENTS, logoTrack, SVC, FUN, THINK, JOUR, ARTS, ART, COV, D, art, cover, card, wa, waSvc, p2, ZID, WAI, IGI, TTI, SCI, TT, SC, PHONE, ticks: [], ready: [], lenis: null, time: 0, reduce };
// any <div class="t" data-logos> on a page becomes a moving row of client logos ("b" starts mid-list)
$$('[data-logos]').forEach(el => { const h = Math.ceil(CLIENTS.length / 2); el.innerHTML = logoTrack(el.dataset.logos === 'b' ? [...CLIENTS.slice(h), ...CLIENTS.slice(0, h)] : CLIENTS) });

// ---------- motion (starts once every page script has run) ----------
document.addEventListener('DOMContentLoaded', () => {
 $$('[data-split]').forEach(el => { let i = 0; el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="sw"><span style="--i:${i++}">${w}</span></span>`).join(' ') });
 $$('[data-fill]').forEach(el => { const walk = (n, cls) => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement('span'); s.className = 'wd' + (cls ? ' ' + cls : ''); s.textContent = w; f.append(s) } }); c.replaceWith(f) } else { walk(c, c.className); c.replaceWith(...c.childNodes) } }) }; walk(el, '') });

 const lenis = (reduce || !window.Lenis) ? null : new Lenis({ duration: 1.2, smoothWheel: true, easing: t => 1 - Math.pow(1 - t, 4) });
 WOW.lenis = lenis;
 const go = (t, imm) => { if (lenis) lenis.scrollTo(t, { offset: t === 0 ? 0 : -96, duration: imm ? 0 : 1.6, immediate: !!imm }); else if (t === 0) scrollTo(0, 0); else scrollTo(0, t.getBoundingClientRect().top + scrollY - 96) };
 WOW.go = go;
 const ld = $('#ld');
 document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const href = a.getAttribute('href') || '';
  if (href === '#') return;
  if (href.startsWith('#')) { const t = href === '#top' ? 0 : $(href); if (t === null) return; e.preventDefault(); $('#menu').classList.remove('open'); go(t); return }
  if (!/^[\w-]+\.html(#[\w-]*)?$/.test(href)) return;
  const u = new URL(a.href);
  if (u.pathname === location.pathname && u.hash && $(u.hash)) { e.preventDefault(); $('#menu').classList.remove('open'); go($(u.hash)); history.replaceState(null, '', u.hash); return }
  e.preventDefault(); sessionStorage.setItem('wow-nav', '1'); ld.classList.remove('out'); ld.classList.add('cover');
  setTimeout(() => location.href = a.href, reduce ? 0 : 650);
 });
 addEventListener('pageshow', e => { if (e.persisted) { ld.classList.add('out'); ld.classList.remove('cover') } });
 $('.burger').onclick = () => $('#menu').classList.toggle('open');

 // space: stars drift with scroll at three depths, a shooting star now and then
 const sky = $('#sky'), sx = sky.getContext('2d'); let stars = [], shoot = null, SW = 0, SH = 0;
 const COLS = ['251,241,238', '251,241,238', '251,241,238', '141,205,142', '240,201,190'];
 function initSky() { const d = Math.min(devicePixelRatio, 2); SW = innerWidth; SH = innerHeight; sky.width = SW * d; sky.height = SH * d; sx.setTransform(d, 0, 0, d, 0, 0);
  const n = Math.round(SW * SH / (SW < 821 ? 2200 : 2600)); stars = Array.from({ length: n }, () => ({ x: Math.random() * SW, y: Math.random() * SH, z: Math.random() ** 2.2, t: Math.random() * 6.28, c: COLS[Math.random() * 5 | 0] })) }
 initSky(); addEventListener('resize', initSky);
 function drawSky(dt, y) {
  const time = WOW.time; sx.clearRect(0, 0, SW, SH);
  for (const s of stars) { const yy = ((s.y - y * (.03 + .32 * s.z)) % SH + SH) % SH; const tw = reduce ? 1 : .55 + .45 * Math.sin(time * (.8 + s.z * 2.4) + s.t); const r = .35 + s.z * 1.45;
   sx.globalAlpha = (.25 + .75 * s.z) * tw; sx.fillStyle = `rgb(${s.c})`; sx.beginPath(); sx.arc(s.x, yy, r, 0, 6.283); sx.fill();
   if (s.z > .72) { sx.globalAlpha *= .18; sx.beginPath(); sx.arc(s.x, yy, r * 4, 0, 6.283); sx.fill() } }
  if (!reduce) { if (!shoot && Math.random() < dt * .12) shoot = { x: SW * (.35 + Math.random() * .6), y: SH * Math.random() * .45, p: 0 };
   if (shoot) { shoot.p += dt * 1.25; const L = Math.min(SW, 900) * .32, e = 1 - Math.pow(1 - Math.min(shoot.p, 1), 2), hx = shoot.x - e * L * 1.6, hy = shoot.y + e * L * .7;
    const g = sx.createLinearGradient(hx, hy, hx + L * .5, hy - L * .22); g.addColorStop(0, 'rgba(251,241,238,.9)'); g.addColorStop(1, 'rgba(141,205,142,0)');
    sx.globalAlpha = Math.sin(Math.min(shoot.p, 1) * Math.PI); sx.strokeStyle = g; sx.lineWidth = 1.4; sx.beginPath(); sx.moveTo(hx, hy); sx.lineTo(hx + L * .5, hy - L * .22); sx.stroke(); if (shoot.p >= 1) shoot = null } }
  sx.globalAlpha = 1 }

 const bands = $$('.band').map(b => ({ b, w: $$('.wd', b) })), rp = $('#rp');
 let last = performance.now();
 function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now; WOW.time += dt;
  if (lenis) lenis.raf(now);
  const y = scrollY, H = innerHeight;
  drawSky(dt, y);
  bands.forEach(({ b, w }) => { const r = b.getBoundingClientRect(); const lp = clamp((H * .85 - r.top) / (r.height + H * .25)) * w.length * 1.05; w.forEach((x, j) => x.style.opacity = (.13 + .87 * clamp(lp - j)).toFixed(3)) });
  if (rp) { const art = $('#art'); const r = art.getBoundingClientRect(); rp.style.transform = `scaleX(${clamp(-r.top / (r.height - H * .6))})` }
  for (const f of WOW.ticks) f(dt, y, now);
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);

 // reveals
 const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
 WOW.io = io;
 // stat numbers count up from zero the first time they come into view
 const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, pre = el.dataset.pre || '', t0 = performance.now(), d = 1600;
  if (reduce) return; el.style.minWidth = el.offsetWidth + 'px'; (function step(now) { const p = clamp((now - t0) / d), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = pre + v; if (p < 1) requestAnimationFrame(step) })(t0) }), { threshold: .6 });
 const ldb = $('#ldb'), quick = sessionStorage.getItem('wow-nav'); let lt0 = performance.now();
 const dur = quick ? 380 : 1100;
 function lt(now) { const p = clamp((now - lt0) / dur); ldb.style.transform = `scaleX(${p})`; if (p < 1) return requestAnimationFrame(lt);
  ld.classList.add('out'); document.body.classList.add('ready');
  setTimeout(() => { WOW.ready.forEach(f => f()); $$('[data-split],.rv,[data-io]').forEach(e => io.observe(e)); $$('[data-count]').forEach(e => cio.observe(e));
   if (location.hash.length > 1) { const t = $(location.hash); if (t) setTimeout(() => go(t), 250) } }, 200) }
 (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { lt0 = performance.now(); requestAnimationFrame(lt) });
});
})();
