(function(){
  const toggle=document.querySelector('.menu-toggle');
  const menu=document.querySelector('.mobile-menu');
  const body=document.body;
  function setMenu(open){if(!toggle||!menu)return;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.setAttribute('aria-hidden',String(!open));menu.classList.toggle('open',open);body.style.overflow=open?'hidden':'';}
  if(toggle){toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));}
  if(menu){menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));}
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false);});
  // back: to the page you came from; opened from outside, one step up instead
  const shell=document.querySelector('.nav-shell'),isHome=/\/(index\.html)?$/.test(location.pathname)&&!/\/(segments|solutions|insights|products)\//.test(location.pathname);
  if(shell&&!isHome){
    const crumbs=document.querySelectorAll('.breadcrumbs a'),up=crumbs.length?crumbs[crumbs.length-1].getAttribute('href'):null;
    const home=document.querySelector('.brand').getAttribute('href'),back=document.createElement('a');
    back.className='site-back';back.href=up||(location.pathname.includes('/products/')?'../products.html':home);back.setAttribute('aria-label','Back to the previous page');
    back.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Back</span>';
    let inside=false;try{inside=Boolean(document.referrer)&&new URL(document.referrer).origin===location.origin&&history.length>1;}catch(e){}
    back.addEventListener('click',event=>{if(inside&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){event.preventDefault();history.back();}});
    shell.prepend(back);
  }
  // the loading sign when a tapped link takes a while (made by src/loading.mjs); it goes by itself, or with a tap
  {
    let sign=document.getElementById('sf-load'),timer=0;const hide=()=>{clearTimeout(timer);if(sign)sign.className='is-off';};
    const show=()=>{if(!sign){const s=document.createElement('style');s.textContent="#sf-load{position:fixed;inset:0;z-index:9999;display:grid;place-content:center;justify-items:center;gap:14px;background:#061b3a;color:#fff;font:600 17px/1.4 Outfit,system-ui,sans-serif;text-align:center;opacity:0;animation:sf-in .25s .3s forwards}#sf-load.is-off{display:none}#sf-load.is-tap{background:rgba(6,27,58,.9)}#sf-load svg{width:112px;height:112px;overflow:visible}#sf-load path,#sf-load ellipse{transform-box:view-box}#sf-load .st{stroke-dasharray:40;animation:sf-stem 2s ease-out infinite}#sf-load .l1,#sf-load .l2{transform-origin:60px 66px;animation:sf-leaf 2s cubic-bezier(.3,1.5,.5,1) infinite}#sf-load .l2{animation-name:sf-leaf2}#sf-load .rg{transform-origin:60px 98px;animation:sf-ring 2s ease-out infinite}#sf-load p{margin:0;display:grid}#sf-load span{grid-area:1/1;animation:sf-out .3s 6s forwards}#sf-load span+span{opacity:0;animation-name:sf-in}@keyframes sf-in{to{opacity:1}}@keyframes sf-out{to{opacity:0}}@keyframes sf-stem{0%{stroke-dashoffset:40}25%,88%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}@keyframes sf-leaf{0%,14%{transform:scale(0) rotate(38deg);opacity:1}45%,88%{transform:none;opacity:1}100%{transform:none;opacity:0}}@keyframes sf-leaf2{0%,26%{transform:scale(0) rotate(-38deg);opacity:1}57%,88%{transform:none;opacity:1}100%{transform:none;opacity:0}}@keyframes sf-ring{0%{transform:scale(.3);opacity:0}30%{opacity:.9}100%{transform:scale(1.25);opacity:0}}@media(prefers-reduced-motion:reduce){#sf-load .st,#sf-load .l1,#sf-load .l2,#sf-load .rg{animation:none}}";document.head.append(s);document.body.insertAdjacentHTML('afterbegin',"<div id=\"sf-load\" role=\"status\" data-nosnippet><svg viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\"><ellipse class=\"rg\" cx=\"60\" cy=\"98\" rx=\"40\" ry=\"8\" stroke=\"#7bcb00\" stroke-width=\"2\"/><path class=\"st\" d=\"M60 98C60 86 60 76 60 66\" stroke=\"#7bcb00\" stroke-width=\"5\" stroke-linecap=\"round\"/><path class=\"l1\" d=\"M60 66C30 68 16 50 14 26C42 26 60 40 60 66Z\" fill=\"#7bcb00\"/><path class=\"l2\" d=\"M60 66C60 36 76 16 106 10C108 42 92 64 60 66Z\" fill=\"#a6eb44\"/></svg><p><span>Loading…</span><span>Slow internet. Still loading…</span></p></div>");sign=document.getElementById('sf-load');sign.addEventListener('click',hide);}sign.className='is-tap';clearTimeout(timer);timer=setTimeout(hide,20000);};
    if(sign)sign.addEventListener('click',hide);
    addEventListener('click',event=>{const a=event.target.closest?.('a[href]');if(!a||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
      const back=a.classList.contains('site-back');if(event.defaultPrevented&&!back)return;
      const to=new URL(a.href,location.href);if(to.origin!==location.origin||/\.(pdf|jpe?g|png|webp|zip)$/i.test(to.pathname)||!back&&to.pathname===location.pathname&&to.search===location.search)return;show();});
    addEventListener('pageshow',event=>{if(event.persisted)hide();});
  }
  // phones: the long footer lists open on tap; without this script they are simply open
  document.querySelectorAll('.footer-grid').forEach(grid=>{
    const small=window.matchMedia('(max-width:720px)'),parts=[];
    grid.classList.add('can-fold');
    [...grid.children].forEach(part=>{
      const head=part.querySelector('h3');if(!head)return;
      if(part.querySelector('a[href^="tel:"]')){part.classList.add('stays-open');return;}
      const button=document.createElement('button');button.type='button';button.textContent=head.textContent;head.replaceChildren(button);
      const set=open=>{part.classList.toggle('is-shut',!open);button.setAttribute('aria-expanded',String(open));button.tabIndex=small.matches?0:-1;};
      button.addEventListener('click',()=>set(part.classList.contains('is-shut')));parts.push(set);
    });
    const fit=()=>parts.forEach(set=>set(!small.matches));fit();small.addEventListener('change',fit);
  });
  // the round and floating buttons step aside for the contact form and the footer
  const floats=document.querySelectorAll('.floating-whatsapp,.floating-order'),ends=document.querySelectorAll('.site-footer,.contact-chapter');
  if(floats.length&&ends.length){const near=new Set(),watch=new IntersectionObserver(list=>{list.forEach(x=>near[x.isIntersecting?'add':'delete'](x.target));floats.forEach(x=>x.classList.toggle('at-end',near.size>0));},{rootMargin:'0px 0px -90px 0px'});ends.forEach(x=>watch.observe(x));}
  document.querySelectorAll('[data-year]').forEach(node=>node.textContent=String(new Date().getFullYear()));
  const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});},{threshold:.12,rootMargin:'0px 0px -40px'});
  document.querySelectorAll('.reveal').forEach(node=>revealObserver.observe(node));
  const filterButtons=[...document.querySelectorAll('[data-product-filter]')];
  const productCards=[...document.querySelectorAll('[data-product-card]')];
  filterButtons.forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.productFilter;filterButtons.forEach(item=>item.classList.toggle('active',item===button));productCards.forEach(card=>{const values=(card.dataset.categories||'').split(' ');card.classList.toggle('hidden',filter!=='all'&&!values.includes(filter));});}));
  const productHero=document.querySelector('.product-hero');
  const productName=productHero?.querySelector('h1')?.textContent.trim();
  const productEnquiry=document.querySelector('#product-enquiry');
  if(productHero&&productName&&productEnquiry){
    const whatsappMessage=`Hi. This is a query regarding ${productName}.`;
    const whatsappUrl=`https://wa.me/918919589615?text=${encodeURIComponent(whatsappMessage)}`;
    document.querySelectorAll('a[href*="wa.me/"]').forEach(link=>{link.href=whatsappUrl;});
    productEnquiry.querySelectorAll('form').forEach(form=>{
      const subject=form.querySelector('input[name="_subject"]');
      if(subject){subject.value=`Website product enquiry — ${productName}`;subject.setAttribute('value',subject.value);}
      let productField=form.querySelector('input[name="product"]');
      if(!productField){productField=document.createElement('input');productField.type='hidden';productField.name='product';form.append(productField);}
      productField.value=productName;productField.setAttribute('value',productName);
    });
    const quoteDialog=document.createElement('dialog');
    quoteDialog.className='quote-choice-dialog';
    quoteDialog.setAttribute('aria-labelledby','quote-choice-title');
    const quotePanel=document.createElement('div');quotePanel.className='quote-choice-panel';
    const quoteClose=document.createElement('button');quoteClose.type='button';quoteClose.className='quote-choice-close';quoteClose.setAttribute('aria-label','Close enquiry options');quoteClose.textContent='×';
    const quoteKicker=document.createElement('p');quoteKicker.className='quote-choice-kicker';quoteKicker.textContent='Product enquiry';
    const quoteTitle=document.createElement('h2');quoteTitle.id='quote-choice-title';quoteTitle.textContent='How would you like to contact us?';
    const quoteProduct=document.createElement('p');quoteProduct.className='quote-choice-product';quoteProduct.textContent=productName;
    const quoteActions=document.createElement('div');quoteActions.className='quote-choice-actions';
    const whatsappChoice=document.createElement('a');whatsappChoice.className='quote-choice-option quote-choice-whatsapp';whatsappChoice.href=whatsappUrl;whatsappChoice.target='_blank';whatsappChoice.rel='noopener';whatsappChoice.innerHTML='<span><small>Fastest response</small><strong>Continue on WhatsApp</strong></span><b aria-hidden="true">↗</b>';
    const emailChoice=document.createElement('button');emailChoice.type='button';emailChoice.className='quote-choice-option quote-choice-email';emailChoice.innerHTML='<span><small>Share application details</small><strong>Send an email enquiry</strong></span><b aria-hidden="true">↓</b>';
    quoteActions.append(whatsappChoice,emailChoice);quotePanel.append(quoteClose,quoteKicker,quoteTitle,quoteProduct,quoteActions);quoteDialog.append(quotePanel);document.body.append(quoteDialog);
    const closeQuoteDialog=()=>{if(quoteDialog.open)quoteDialog.close();};
    const openQuoteDialog=event=>{event.preventDefault();quoteDialog.showModal();};
    productHero.querySelectorAll('.hero-actions .button').forEach(button=>button.addEventListener('click',openQuoteDialog));
    quoteClose.addEventListener('click',closeQuoteDialog);
    quoteDialog.addEventListener('click',event=>{if(event.target===quoteDialog)closeQuoteDialog();});
    emailChoice.addEventListener('click',()=>{closeQuoteDialog();productEnquiry.scrollIntoView({behavior:'smooth',block:'start'});window.setTimeout(()=>productEnquiry.querySelector('input,select,textarea')?.focus({preventScroll:true}),650);});
  }
  document.querySelectorAll('[data-product-gallery]').forEach(gallery=>{
    const main=gallery.querySelector('[data-gallery-main]');
    const buttons=[...gallery.querySelectorAll('.product-gallery-thumb')];
    if(!main||!buttons.length)return;
    const imageButtons=buttons.filter(button=>button.dataset.galleryType!=='youtube');
    let activeIndex=Math.max(0,buttons.findIndex(button=>button.classList.contains('active')));
    let lightboxImageIndex=0;
    const previous=document.createElement('button');previous.type='button';previous.className='product-gallery-nav product-gallery-prev';previous.setAttribute('aria-label','Show previous product media');previous.textContent='←';
    const next=document.createElement('button');next.type='button';next.className='product-gallery-nav product-gallery-next';next.setAttribute('aria-label','Show next product media');next.textContent='→';
    const lightbox=document.createElement('div');lightbox.className='product-lightbox';lightbox.hidden=true;lightbox.setAttribute('role','dialog');lightbox.setAttribute('aria-modal','true');lightbox.setAttribute('aria-label','Expanded product image');
    const lightboxClose=document.createElement('button');lightboxClose.type='button';lightboxClose.className='product-lightbox-close';lightboxClose.setAttribute('aria-label','Close expanded image');lightboxClose.textContent='×';
    const lightboxPrevious=document.createElement('button');lightboxPrevious.type='button';lightboxPrevious.className='product-lightbox-nav product-lightbox-prev';lightboxPrevious.setAttribute('aria-label','Show previous expanded product image');lightboxPrevious.textContent='←';
    const lightboxNext=document.createElement('button');lightboxNext.type='button';lightboxNext.className='product-lightbox-nav product-lightbox-next';lightboxNext.setAttribute('aria-label','Show next expanded product image');lightboxNext.textContent='→';
    const lightboxImage=document.createElement('img');const initialImage=main.querySelector(':scope > img');if(initialImage){lightboxImage.src=initialImage.currentSrc||initialImage.src;lightboxImage.alt=initialImage.alt||'Expanded product image';}lightbox.append(lightboxClose,lightboxPrevious,lightboxImage,lightboxNext);document.body.append(lightbox);
    const closeLightbox=()=>{if(lightbox.hidden)return;lightbox.hidden=true;body.style.overflow='';main.focus({preventScroll:true});};
    const updateLightboxNav=()=>{const hidden=imageButtons.length<2;lightboxPrevious.hidden=hidden;lightboxNext.hidden=hidden;};
    const openLightbox=image=>{const activeButton=buttons[activeIndex];const imageIndex=imageButtons.indexOf(activeButton);lightboxImageIndex=imageIndex>=0?imageIndex:0;lightboxImage.src=image.currentSrc||image.src;lightboxImage.alt=image.alt||'Expanded product image';updateLightboxNav();lightbox.hidden=false;body.style.overflow='hidden';lightboxClose.focus();};
    const moveLightbox=direction=>{if(imageButtons.length<2)return;lightboxImageIndex=(lightboxImageIndex+direction+imageButtons.length)%imageButtons.length;const button=imageButtons[lightboxImageIndex];selectMedia(button);lightboxImage.src=button.dataset.gallerySrc;lightboxImage.alt=button.dataset.galleryAlt||'Expanded product image';};
    lightboxClose.addEventListener('click',closeLightbox);lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
    lightboxPrevious.addEventListener('click',event=>{event.stopPropagation();moveLightbox(-1);});
    lightboxNext.addEventListener('click',event=>{event.stopPropagation();moveLightbox(1);});
    document.addEventListener('keydown',event=>{if(lightbox.hidden)return;if(event.key==='Escape')closeLightbox();if(event.key==='ArrowLeft'){event.preventDefault();moveLightbox(-1);}if(event.key==='ArrowRight'){event.preventDefault();moveLightbox(1);}});
    const addControls=()=>{if(buttons.length>1)main.append(previous,next);const image=main.querySelector(':scope > img');main.classList.toggle('is-image',Boolean(image));main.tabIndex=image?0:-1;main.setAttribute('aria-label',image?'Open larger product image':'Product video');};
    const selectMedia=button=>{
      activeIndex=Math.max(0,buttons.indexOf(button));
      buttons.forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',String(item===button));});
      const source=button.dataset.gallerySrc;
      const alt=button.dataset.galleryAlt||'Product media';
      if(button.dataset.galleryType==='youtube'){
        const videoUrl=(window.SREENIDHI_PRODUCT_VIDEOS||{})[button.dataset.galleryProduct]||'';
        const match=String(videoUrl).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
        const videoId=match?match[1]:String(videoUrl).trim();
        if(!/^[A-Za-z0-9_-]{11}$/.test(videoId))return;
        const watchLink=document.createElement('a');
        watchLink.className='youtube-watch-link';watchLink.href=videoUrl;watchLink.target='_blank';watchLink.rel='noopener';watchLink.textContent='Watch video on YouTube ↗';
        if(window.location.protocol==='file:'){
          const fallback=document.createElement('div');fallback.className='local-video-fallback';
          const note=document.createElement('p');note.textContent='Video playback is available after deployment. For this local preview, open the video directly on YouTube.';
          fallback.append(note,watchLink);main.replaceChildren(fallback);addControls();return;
        }
        const iframe=document.createElement('iframe');
        const origin=encodeURIComponent(window.location.origin);
        iframe.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0&autoplay=1&origin=${origin}`;
        iframe.title=alt;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.allowFullscreen=true;
        const shell=document.createElement('div');shell.className='youtube-player-shell';shell.append(iframe,watchLink);main.replaceChildren(shell);addControls();
      }else{
        const image=document.createElement('img');
        image.src=source;image.alt=alt;image.width=1200;image.height=900;main.replaceChildren(image);addControls();
      }
    };
    buttons.forEach(button=>button.addEventListener('click',()=>selectMedia(button)));
    previous.addEventListener('click',event=>{event.stopPropagation();selectMedia(buttons[(activeIndex-1+buttons.length)%buttons.length]);});
    next.addEventListener('click',event=>{event.stopPropagation();selectMedia(buttons[(activeIndex+1)%buttons.length]);});
    main.addEventListener('click',event=>{if(event.target.closest('.product-gallery-nav'))return;const image=main.querySelector(':scope > img');if(image)openLightbox(image);});
    main.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&main.querySelector(':scope > img')){event.preventDefault();openLightbox(main.querySelector(':scope > img'));}});
    addControls();
  });
  const solutionIndexGrid=document.querySelector('.solution-index-grid');
  const solutionHeroImage=solutionIndexGrid?.previousElementSibling?.querySelector('.listing-hero-media>img');
  if(solutionHeroImage){solutionHeroImage.src='../assets/images/segments/solutions-segment-collage.webp';solutionHeroImage.alt='Food manufacturing applications across bakery, sweets, snacks and namkeen, millet health products, ready-to-cook flatbreads and HoReCa';}
  window.addEventListener('load',()=>{
    if(!window.gsap||!window.ScrollTrigger||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.media-reveal img').forEach(image=>window.gsap.fromTo(image,{scale:.94},{scale:1,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:image,start:'top 85%'}}));
    const statement=document.querySelector('.scrub-text');
    if(statement){const words=statement.textContent.trim().split(/\s+/);statement.innerHTML=words.map(word=>`<span>${word}</span>`).join(' ');window.gsap.fromTo(statement.querySelectorAll('span'),{opacity:.14},{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:statement,start:'top 75%',end:'bottom 45%',scrub:true}});}
  });
})();
