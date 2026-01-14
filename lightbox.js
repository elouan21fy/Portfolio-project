(() => {
  // Minimal, robust lightbox that respects object-position / data-focus.
  let overlay = null;

  function createOverlay(){
    overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = '\n      <button class="lightbox-close" aria-label="Fermer">&times;</button>\n      <div class="lightbox-inner"><div class="lb-media"></div></div>\n      <div class="lightbox-caption" aria-live="polite"></div>\n    ';
    document.body.appendChild(overlay);
    overlay.querySelector('.lightbox-close').addEventListener('click', close);
    overlay.addEventListener('click', function(e){ if(e.target === overlay) close(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') close(); });
    return overlay;
  }

  function getFocusFromElement(el){
    if(!el) return null;
    try{
      var df = el.getAttribute('data-focus');
      if(df) return df.trim();
      var inline = el.style.getPropertyValue('--focus');
      if(inline) return inline.trim();
      var cs = getComputedStyle(el);
      var op = cs.getPropertyValue('object-position') || cs.objectPosition;
      if(op) return op.trim();
    }catch(e){
      return null;
    }
    return null;
  }

  function openImage(src, alt, sourceEl){
    if(!overlay) createOverlay();
    var lb = overlay;
    var mediaWrap = lb.querySelector('.lb-media');
    var caption = lb.querySelector('.lightbox-caption');
    mediaWrap.innerHTML = '';

    var focus = getFocusFromElement(sourceEl);

    var wrapper = document.createElement('div');
    wrapper.className = 'lb-content';
    wrapper.style.width = '100%';
    wrapper.style.height = '100%';

    var img = document.createElement('img');
    img.src = src;
    img.className = 'lb-img';
    if(focus) img.style.setProperty('--focus', focus);

    wrapper.appendChild(img);
    mediaWrap.appendChild(wrapper);

    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function openVideo(src, sourceEl){
    if(!overlay) createOverlay();
    var lb = overlay;
    var mediaWrap = lb.querySelector('.lb-media');
    var caption = lb.querySelector('.lightbox-caption');
    mediaWrap.innerHTML = '';
    caption.textContent = '';

    var wrapper = document.createElement('div');
    wrapper.className = 'lb-content';
    wrapper.style.width = '100%';
    wrapper.style.height = '100%';

    var video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.className = 'lb-video';

    wrapper.appendChild(video);
    mediaWrap.appendChild(wrapper);

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function close(){
    if(!overlay) return;
    overlay.classList.remove('active');
    var mediaWrap = overlay.querySelector('.lb-media');
    if(mediaWrap) mediaWrap.innerHTML = '';
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function(e){
    var img = e.target.closest('.gallery-grid img, .related-gallery img, .home-gallery img, .gallery-card img');
    if(img){
      e.preventDefault();
      openImage(img.getAttribute('data-large') || img.src, img.alt, img);
      return;
    }
    var vid = e.target.closest('video');
    if(vid){
      e.preventDefault();
      var src = vid.currentSrc || vid.src || (vid.querySelector('source') && vid.querySelector('source').src);
      if(src) openVideo(src, vid);
    }
  });
})();
