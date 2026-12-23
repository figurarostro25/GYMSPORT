(() => {
  const q = (selector, context = document) => context.querySelector(selector);
  const qa = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  // Lightweight seasonal snow: generated locally so the static site needs no
  // external scripts or image assets. It stays behind every interactive control.
  const snow = document.createElement('div');
  snow.className = 'snow-layer';
  snow.setAttribute('aria-hidden', 'true');
  const flakes = ['•','✦','❄'];
  for (let i = 0; i < 42; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = `${(i * 37) % 101}%`;
    flake.style.fontSize = `${8 + ((i * 11) % 12)}px`;
    flake.style.animationDuration = `${10 + ((i * 17) % 15)}s, ${3 + ((i * 7) % 5)}s`;
    flake.style.animationDelay = `-${(i * 13) % 23}s, -${(i * 5) % 7}s`;
    snow.appendChild(flake);
  }
  document.body.appendChild(snow);
  // Use the sharper operational photographs supplied for this version while
  // keeping the original HTML paths backward-compatible.
  qa('img[src$="s1.webp"], img[src$="s2.webp"]').forEach(image => {
    image.src = image.src.replace(/s([12])\.webp$/, 's$1.jpg');
  });
  qa('img[src$="iss-hero.jpg"]').forEach(image => {
    image.src = image.src.replace('iss-hero.jpg', 'iss-hero-optimized.jpg');
  });
  // The intro appears once per browser tab session, only on the home page.
  const root = document.documentElement;
  const intro = q('.intro');
  if (intro && root.classList.contains('welcome-pending')) {
    const site = q('.site'), enter = q('#enter');
    const hide = () => {
      try { sessionStorage.setItem('iss-welcome-seen','1'); } catch {}
      site.inert = false;
      site.classList.add('reveal');
      intro.classList.add('leaving');
      const finish = () => {
        root.classList.remove('welcome-pending');
        intro.hidden = true;
        site.classList.remove('reveal');
        q('#main').focus({preventScroll:true});
      };
      setTimeout(finish,matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650);
    };
    site.inert = true;
    enter.addEventListener('click',hide,{once:true});
    enter.focus({preventScroll:true});
  }
  // Mobile navigation
  const toggle = q('.nav-toggle'), nav = q('#primary-nav');
  if (toggle && nav) {
    const close = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); };
    toggle.addEventListener('click',() => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',String(open));
    });
    qa('a',nav).forEach(a => a.addEventListener('click',close));
    document.addEventListener('keydown',e => {if(e.key==='Escape'&&nav.classList.contains('open')){close();toggle.focus();}});
    document.addEventListener('pointerdown',e => {if(!nav.contains(e.target)&&!toggle.contains(e.target))close();});
  }
  // Accessible, keyboard-operable original photo gallery.
  const photos = qa('.photo-button'), dialog = q('#photo-dialog');
  if (photos.length && dialog) {
    let current = 0, opener;
    const view = n => {
      current = (n+photos.length)%photos.length;
      const image = q('img',photos[current]); const target=q('.dialog-img',dialog);
      target.src = image.src; target.alt = image.alt;
      q('.dialog-caption',dialog).textContent = image.alt;
    };
    photos.forEach((b,i) => b.addEventListener('click',() => {
      opener=b; view(i); dialog.showModal(); q('.dialog-close',dialog).focus();
    }));
    q('.dialog-close',dialog).addEventListener('click',()=>dialog.close());
    q('.dialog-prev',dialog).addEventListener('click',()=>view(current-1));
    q('.dialog-next',dialog).addEventListener('click',()=>view(current+1));
    dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')view(current-1);if(e.key==='ArrowRight')view(current+1);});
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
    dialog.addEventListener('close',()=>opener?.focus());
  }
  // Native anchors remain readable when scripting is disabled.
  const shelf = q('.shelf');
  if (shelf) {
    const links = qa('a',shelf);
    const panels = links.map(link=>document.getElementById(link.hash.slice(1)));
    const syncService = () => {
      const selected = links.findIndex(link=>link.hash===location.hash);
      const active = selected < 0 ? panels.findIndex(panel=>!panel.hidden) : selected;
      links.forEach((link,i)=>{
        panels[i].hidden = i!==active;
        if(i===active) link.setAttribute('aria-current','true');
        else link.removeAttribute('aria-current');
      });
      if (selected>=0) shelf.scrollIntoView({block:'start',behavior:'instant'});
    };
    syncService();
    window.addEventListener('hashchange',syncService);
    window.addEventListener('load',syncService,{once:true});
    shelf.addEventListener('click',e=>{
      const link=e.target.closest('a');
      if(link && link.hash===location.hash && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        syncService();
      }
    });
  }
  const service = q('select[name=service]');
  if (service) {
    if(location.hash==='#consulta') window.addEventListener('load',()=>q('#consulta').scrollIntoView({block:'start',behavior:'instant'}),{once:true});
    const requested = new URLSearchParams(location.search).get('servicio');
    if (!service.value && requested && Array.from(service.options).some(opt=>opt.value===requested)) service.value=requested;
  }
  // Static hosting: prepare a mail in the visitor's email app; never misrepresent it as sent.
  qa('[data-mail-form]').forEach(form => {
    const file = q('[type=file]',form);
    q('button[type=submit]',form).disabled = false;
    if(file) file.addEventListener('change',()=>{
      const f=file.files[0];
      file.setCustomValidity(f && !f.name.toLowerCase().endsWith('.pdf') ? 'Seleccione un archivo PDF.' : f && f.size>10*1024*1024 ? 'El PDF debe pesar menos de 10 MB.' : '');
    });
    form.addEventListener('submit',e => {
      e.preventDefault();
      if(!form.reportValidity())return;
      const data=new FormData(form), recruit=form.dataset.mailForm==='recruitment';
      const subject=recruit?'Solicitud de reclutamiento — '+data.get('position'):'Consulta — '+service.selectedOptions[0].textContent;
      const body=['Nombre: '+data.get('name'),'Correo: '+data.get('email'),'Teléfono: '+(data.get('phone')||'No indicado')];
      if(recruit) body.push('Puesto de interés: '+data.get('position'),'Hoja de vida: '+(file?.files?.[0]?.name||'PDF pendiente de adjuntar'), '', 'Adjunto mi hoja de vida en PDF.');
      else body.push('Servicio: '+service.selectedOptions[0].textContent,'',String(data.get('message')));
      const url='mailto:info@isspanama.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.join('\n'));
      q('.form-status',form).textContent=recruit?'Se ha preparado el correo. Adjunte el PDF manualmente en su aplicación de correo antes de enviarlo.':'Se ha preparado el correo. Revise el mensaje en su aplicación de correo y pulse Enviar.';
      window.location.href=url;
    });
  });
})();
