const navItems=[["Work","/work"],["Videos","/videos"],["Designs","/designs"],["Masterclass","/masterclass"],["Services","/#services"],["Pricing","/#pricing"],["Blog","/blog/"],["About","/about"]];
function header(){const p=location.pathname.replace(/\.html$/,"");return `<div class="scroll-progress" aria-hidden="true"><span></span></div><header class="site-header"><div class="header-inner"><a class="brand" href="/"><span class="brand-mark">MP</span><span class="brand-copy"><strong>Mohit Parmar</strong><small>Creative Strategy · Performance · CRO</small></span></a><div class="header-actions"><a class="mobile-blog-link" href="/blog/" ${p.startsWith("/blog")?'aria-current="page"':''}>Blog</a><button class="menu" aria-controls="site-nav" aria-expanded="false">Menu</button></div><nav class="nav" id="site-nav" aria-label="Main navigation">${navItems.map(([n,h])=>`<a href="${h}" ${(p===h||(h==="/blog/"&&(p.startsWith("/blog/")||p==="/insights"))) ? 'aria-current="page"':''}>${n}</a>`).join("")}<a class="nav-cta" href="https://wa.me/919372857140">Get a Quote</a></nav></div></header>`}
function footer(){return `<footer class="mp-footer" aria-label="Site footer"><div class="mp-footer-wrap"><div class="mp-footer-grid"><div class="mp-footer-brand"><a class="mp-footer-name" href="/">Mohit Parmar</a><p>Creative strategy, performance marketing and ecommerce consulting.</p><p class="mp-footer-location">Mumbai, India<br>Working with teams worldwide.</p></div><nav class="mp-footer-group" aria-label="Services"><h2>Services</h2><ul><li><a href="/strategy">Creative strategy</a></li><li><a href="/paid-media">Performance creative &amp; paid media</a></li><li><a href="/commerce">Shopify &amp; conversion optimisation</a></li><li><a href="/motion">Motion &amp; video production</a></li><li><a href="/ai-systems">AI &amp; creative systems</a></li></ul></nav><nav class="mp-footer-group" aria-label="Work and profile"><h2>Work &amp; profile</h2><ul><li><a href="/work">Portfolio &amp; case studies</a></li><li><a href="/videos">Videos</a></li><li><a href="/designs">Designs</a></li><li><a href="/masterclass">Masterclass</a></li><li><a href="/about">About Mohit Parmar</a></li></ul></nav><nav class="mp-footer-group" aria-label="Blog and resources"><h2>Blog &amp; resources</h2><ul><li><a href="/blog/">All blog articles</a></li><li><a href="/blog/roas-vs-profit-ecommerce">ROAS and ecommerce profitability</a></li><li><a href="/blog/shopify-product-page-cro-checklist">Shopify product page checklist</a></li><li><a href="/blog/ecommerce-ad-creative-testing-framework">Ad creative testing</a></li><li><a href="/audit-tool">Website audit: SEO, AEO, GEO &amp; CRO</a></li></ul></nav><div class="mp-footer-group mp-footer-contact"><h2>Get in touch</h2><a class="mp-footer-cta" href="/contact?intent=consultation">Book a consultation</a><a href="/contact?intent=quote">Request a project quote</a><a href="/#pricing">Content packages &amp; pricing</a><a class="mp-footer-email" href="mailto:mohit.parmar110@gmail.com">mohit.parmar110@gmail.com</a></div></div><div class="mp-footer-bottom"><span>© ${new Date().getFullYear()} Mohit Parmar</span><nav aria-label="Legal"><a href="/privacy-policy">Privacy policy</a><a href="/terms-of-service">Terms of service</a><a href="/refund-policy">Refund policy</a><a href="/sitemap.xml">Sitemap</a></nav></div></div></footer>`}
document.querySelectorAll("[data-site-header]").forEach(el=>el.outerHTML=header());document.querySelectorAll("[data-site-footer]").forEach(el=>el.outerHTML=footer());
const menu=document.querySelector(".menu"),nav=document.querySelector(".nav");if(menu&&nav)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
const progress=document.querySelector(".scroll-progress span");function updateProgress(){if(!progress)return;const d=document.documentElement,max=d.scrollHeight-innerHeight;progress.style.width=(max>0?(scrollY/max)*100:0)+"%"}addEventListener("scroll",updateProgress,{passive:true});updateProgress();
const els=[...document.querySelectorAll(".reveal")];if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.06});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add("in"));
const clientLogos=["logo-urban-deco.webp","logo-auraz.webp","logo-apka-jyotish.webp","logo-accura.webp","logo-security-loyals.webp","logo-wild-camp.webp","client-0.webp","client-1.webp","client-2.webp","client-3.webp","client-4.webp","client-5.webp","client-6.webp","client-7.webp","client-8.webp","client-9.webp","client-10.webp","client-12.webp","client-13.webp","client-14.webp","client-15.webp","client-16.webp","client-17.webp","client-18.webp","client-19.webp","client-20.webp","client-21.webp","client-22.webp","client-23.webp","client-24.webp","client-25.webp","client-26.webp","client-27.webp","client-28.webp","client-29.webp","client-30.webp","client-31.webp","client-32.webp"];
document.querySelectorAll("[data-client-logos]").forEach(t=>{t.innerHTML=clientLogos.map((f,i)=>`<div class="logo-item"><img src="/assets/${f}" alt="Client logo ${i+1}" loading="lazy" decoding="async"></div>`).join("")});

if(menu&&nav){nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}})}

// Match each video frame to the source dimensions, including portrait reels.
document.querySelectorAll('video:not([data-manual-playback])').forEach(video => {
  const frame = video.closest('.project-media, .sofa-stage, figure');
  if (frame?.classList.contains('project-media')) frame.classList.add('video-frame');
  const fit = (width, height) => {
    if (width > 0 && height > 0) frame?.style.setProperty('--video-ratio', String(width / height));
  };
  video.addEventListener('loadedmetadata', () => fit(video.videoWidth, video.videoHeight));
  if (video.videoWidth) fit(video.videoWidth, video.videoHeight);
  else if (video.poster) {
    const poster = new Image();
    poster.onload = () => { if (!video.videoWidth) fit(poster.naturalWidth, poster.naturalHeight); };
    poster.src = video.poster;
  }
  video.muted = true;
  video.defaultMuted = true;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.controls = true;
  video.preload = 'metadata';
  video.play().catch(() => {});
});
