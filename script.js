(() => {
  document.documentElement.classList.add('js');

  const products = [
    {id:'linen-midi-dress',title:'Linen Midi Wrap Dress',category:'dresses',price:189,discount:0,image:'dress.webp',description:'An elegant linen midi dress with a flattering wrap silhouette and soft, breathable fabric. Designed for timeless everyday elegance.',sizes:['XS','S','M','L','XL'],badge:'NEW'},
    {id:'wide-leg-pants',title:'Wide Leg Linen Pants',category:'pants',price:149,discount:0,image:'pants.webp',description:'High-waisted wide leg pants in a soft linen blend. Fluid, tailored and made for warm weather ease.',sizes:['XS','S','M','L','XL'],badge:'NEW'},
    {id:'silk-top',title:'Silk Sleeveless Top',category:'tops',price:109,discount:0,image:'top.webp',description:'A softly draped silk top with a clean neckline for polished, quiet luxury.',sizes:['XS','S','M','L','XL'],badge:'NEW'},
    {id:'satin-blouse',title:'Cream Satin Blouse',category:'blouses',price:129,discount:10,image:'blouse.webp',description:'A refined satin blouse with a subtle sheen, cut for effortless drape and modern minimalism.',sizes:['XS','S','M','L','XL'],badge:'−10%'},
    {id:'minimal-handbag',title:'Minimal Top Handle Bag',category:'handbags',price:249,discount:15,image:'handbag.webp',description:'A structured top-handle bag crafted from smooth leather with brushed gold hardware.',sizes:['One Size'],badge:'−15%'},
    {id:'pleated-skirt',title:'Cream Pleated Midi Skirt',category:'skirts',price:139,discount:0,image:'skirt.webp',description:'A pleated midi skirt with fluid movement and a soft satin finish. An enduring staple.',sizes:['XS','S','M','L','XL']},
    {id:'shoulder-bag',title:'Leather Shoulder Bag',category:'handbags',price:219,discount:0,image:'shoulderbag.webp',description:'A supple leather shoulder bag with a slouchy silhouette. Everyday luxury with quiet detail.',sizes:['One Size']},
    {id:'gold-jewelry-set',title:'Delicate Gold Set',category:'jewelry',price:89,discount:0,image:'jewelry.webp',description:'A whisper-fine necklace and earring pairing in polished gold plate. Made to be layered.',sizes:['One Size']},
    {id:'linen-shirt',title:'Relaxed Linen Shirt',category:'blouses',price:119,discount:0,image:'blouse.webp',description:'An easy linen shirt with a relaxed cut, mother-of-pearl buttons and a soft collar.',sizes:['XS','S','M','L','XL']},
    {id:'satin-dress',title:'Satin Slip Dress',category:'dresses',price:179,discount:20,image:'dress.webp',description:'A bias-cut satin slip dress with delicate straps and a fluid, unstructured drape.',sizes:['XS','S','M','L','XL'],badge:'−20%'},
    {id:'tailored-trousers',title:'Tailored Cream Trousers',category:'pants',price:159,discount:0,image:'pants.webp',description:'Precisely tailored trousers with a pressed crease. Polished, modern, endlessly wearable.',sizes:['XS','S','M','L','XL']},
    {id:'structured-clutch',title:'Structured Evening Clutch',category:'handbags',price:149,discount:0,image:'handbag.webp',description:'A minimal evening clutch with a discreet gold clasp. Made for quiet occasions.',sizes:['One Size']}
  ];
  window.__VIELINEA_PRODUCTS = products;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const money = value => `$${Math.round(value)}`;
  const salePrice = product => Math.round(product.price * (1 - product.discount / 100));
  const safeRead = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  let wishlist = new Set(safeRead('vielinea-object-wishlist', []));
  let cart = safeRead('vielinea-object-cart', []);
  let activeFilter = 'all';
  let quickProduct = null;
  let selectedSize = null;
  let toastTimer;

  const header = $('#site-header');
  const progress = $('#scroll-progress');
  let scrollQueued = false;
  const syncScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header.classList.toggle('scrolled', scrollY > 10);
    scrollQueued = false;
  };
  addEventListener('scroll', () => {
    if (!scrollQueued) { requestAnimationFrame(syncScroll); scrollQueued = true; }
  }, {passive:true});
  syncScroll();

  const menuButton = $('.menu-toggle');
  const mobileNav = $('#mobile-nav');
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded','false');
    mobileNav.setAttribute('aria-hidden','true');
    document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    mobileNav.setAttribute('aria-hidden', String(!opening));
    document.body.classList.toggle('menu-open', opening);
    if (opening) $('a', mobileNav).focus();
  });
  $$('a', mobileNav).forEach(link => link.addEventListener('click', closeMenu));
  addEventListener('resize', () => { if (innerWidth > 860) closeMenu(); });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealNodes = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), {rootMargin:'0px 0px -6%'});
    revealNodes.forEach(node => observer.observe(node));
  } else revealNodes.forEach(node => node.classList.add('in-view'));

  const artifactCopy = {
    silhouette:{number:'STUDY 01',name:'Draped silhouette',material:'LINEN · AIR · MOVEMENT'},
    object:{number:'STUDY 02',name:'Structured object',material:'LEATHER · VOLUME · HOLD'},
    ornament:{number:'STUDY 03',name:'Fine ornament',material:'GOLD · REFLECTION · LINE'}
  };
  $$('[data-artifact]').forEach(button => button.addEventListener('click', () => {
    $$('[data-artifact]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const mode = button.dataset.artifact;
    const copy = artifactCopy[mode];
    $('#artifact-number').textContent = copy.number;
    $('#artifact-name').textContent = copy.name;
    $('#artifact-material').textContent = copy.material;
    window.dispatchEvent(new CustomEvent('artifact:mode', {detail:{mode}}));
  }));
  const motionButton = $('#motion-toggle');
  if (reducedMotion) {
    motionButton.setAttribute('aria-pressed','true');
    motionButton.textContent = 'OBJECT STILL';
  }
  motionButton.addEventListener('click', () => {
    const paused = motionButton.getAttribute('aria-pressed') !== 'true';
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.textContent = paused ? 'PLAY OBJECT' : 'PAUSE OBJECT';
    window.dispatchEvent(new CustomEvent('artifact:pause', {detail:{paused}}));
  });

  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reducedMotion) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const rx = ((event.clientY - rect.top) / rect.height - .5) * -4;
        const ry = ((event.clientX - rect.left) / rect.width - .5) * 4;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  const grid = $('#product-grid');
  const status = $('#result-status');
  const search = $('#product-search');
  const categoryNames = {dresses:'DRESS',pants:'TAILORING',tops:'TOP',blouses:'BLOUSE',skirts:'SKIRT',handbags:'OBJECT',jewelry:'ORNAMENT'};
  const priceMarkup = product => product.discount
    ? `${money(salePrice(product))} <del>${money(product.price)}</del>`
    : money(product.price);
  const matchesFilter = product => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'wardrobe') return product.category !== 'handbags' && product.category !== 'jewelry';
    if (activeFilter === 'saved') return wishlist.has(product.id);
    return product.category === activeFilter;
  };
  const cardMarkup = (product, index) => `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-visual">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <img src="assets/${product.image}" alt="${product.title}" width="900" height="900" loading="lazy">
        <button class="save-button" type="button" data-save="${product.id}" aria-label="${wishlist.has(product.id) ? 'Remove' : 'Save'} ${product.title}" aria-pressed="${wishlist.has(product.id)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
        </button>
        <button class="quick-button" type="button" data-quick="${product.id}">QUICK VIEW</button>
      </div>
      <div class="product-meta"><span class="product-code">OBJ.${String(index + 1).padStart(2,'0')} · ${categoryNames[product.category]}</span><h3 class="product-title">${product.title}</h3><span class="product-price">${priceMarkup(product)}</span></div>
    </article>`;
  const renderProducts = () => {
    const query = search.value.trim().toLowerCase();
    const visible = products.filter(product => matchesFilter(product) && (!query || `${product.title} ${product.category} ${product.description}`.toLowerCase().includes(query)));
    grid.innerHTML = visible.length ? visible.map((product,index) => cardMarkup(product,index)).join('') : `<div class="empty-results"><h3>No objects found.</h3><p>Try another term or return to the full collection.</p><button type="button" id="clear-filters">CLEAR FILTERS</button></div>`;
    status.textContent = `${visible.length} ${visible.length === 1 ? 'piece' : 'pieces'} shown`;
    $('#clear-filters')?.addEventListener('click', () => { search.value=''; setFilter('all'); });
  };
  const setFilter = filter => {
    activeFilter = filter;
    $$('[data-filter]').forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderProducts();
  };
  $$('[data-filter]').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  search.addEventListener('input', renderProducts);
  $('.search-trigger').addEventListener('click', () => { $('#collection').scrollIntoView(); setTimeout(() => search.focus(), 450); });
  $('.wishlist-trigger').addEventListener('click', () => { setFilter('saved'); $('#collection').scrollIntoView(); });
  $$('[data-category-link]').forEach(link => link.addEventListener('click', () => setFilter(link.dataset.categoryLink)));

  const showToast = message => {
    const toast = $('#toast');
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  };
  const persistWishlist = () => {
    localStorage.setItem('vielinea-object-wishlist', JSON.stringify([...wishlist]));
    $('#wishlist-count').textContent = wishlist.size;
    $('#wishlist-count').setAttribute('aria-label', `${wishlist.size} saved ${wishlist.size === 1 ? 'piece' : 'pieces'}`);
    $('.wishlist-trigger').setAttribute('aria-label', `Show saved pieces, ${wishlist.size}`);
  };
  const toggleWishlist = productId => {
    const product = products.find(item => item.id === productId);
    if (wishlist.has(productId)) { wishlist.delete(productId); showToast(`${product.title} removed from saved pieces.`); }
    else { wishlist.add(productId); showToast(`${product.title} saved.`); }
    persistWishlist();
    renderProducts();
    if (quickProduct?.id === productId) {
      $('#quick-save').setAttribute('aria-pressed', String(wishlist.has(productId)));
      $('#quick-save').textContent = wishlist.has(productId) ? 'SAVED' : 'SAVE PIECE';
    }
  };

  const quickView = $('#quick-view');
  const openQuickView = productId => {
    quickProduct = products.find(product => product.id === productId);
    selectedSize = quickProduct.sizes.length === 1 ? quickProduct.sizes[0] : null;
    $('#quick-image').src = `assets/${quickProduct.image}`;
    $('#quick-image').alt = quickProduct.title;
    $('#quick-category').textContent = categoryNames[quickProduct.category];
    $('#quick-title').textContent = quickProduct.title;
    $('#quick-price').innerHTML = priceMarkup(quickProduct);
    $('#quick-description').textContent = quickProduct.description;
    const label = quickProduct.sizes[0] === 'One Size' ? 'FORMAT' : 'SELECT SIZE';
    $('#quick-sizes legend').textContent = label;
    $('#quick-sizes div').innerHTML = quickProduct.sizes.map(size => `<button class="size-option" type="button" data-size="${size}" aria-pressed="${size === selectedSize}">${size}</button>`).join('');
    $('#quick-add').disabled = !selectedSize;
    $('#quick-save').setAttribute('aria-pressed', String(wishlist.has(productId)));
    $('#quick-save').textContent = wishlist.has(productId) ? 'SAVED' : 'SAVE PIECE';
    quickView.showModal();
  };
  $('#quick-sizes').addEventListener('click', event => {
    const button = event.target.closest('[data-size]');
    if (!button) return;
    selectedSize = button.dataset.size;
    $$('.size-option', $('#quick-sizes')).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    $('#quick-add').disabled = false;
  });
  $('#quick-save').addEventListener('click', () => toggleWishlist(quickProduct.id));
  $('#quick-add').addEventListener('click', () => {
    if (!selectedSize) { showToast('Choose a size first.'); return; }
    addToCart(quickProduct.id, selectedSize);
    quickView.close();
  });
  $('[data-close-dialog]').addEventListener('click', () => quickView.close());
  quickView.addEventListener('click', event => { if (event.target === quickView) quickView.close(); });

  grid.addEventListener('click', event => {
    const quick = event.target.closest('[data-quick]');
    const save = event.target.closest('[data-save]');
    if (quick) openQuickView(quick.dataset.quick);
    if (save) toggleWishlist(save.dataset.save);
  });

  const cartDialog = $('#cart-drawer');
  const cartItems = $('#cart-items');
  const persistCart = () => localStorage.setItem('vielinea-object-cart', JSON.stringify(cart));
  const addToCart = (productId, size) => {
    const existing = cart.find(item => item.productId === productId && item.size === size);
    if (existing) existing.quantity += 1;
    else cart.push({productId,size,quantity:1});
    persistCart(); renderCart();
    showToast(`${products.find(product => product.id === productId).title} added to your bag.`);
  };
  const renderCart = () => {
    const count = cart.reduce((sum,item) => sum + item.quantity, 0);
    $('#cart-count').textContent = count;
    $('#cart-heading-count').textContent = count;
    $('.cart-trigger').setAttribute('aria-label', `Open shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`);
    $('#cart-empty').hidden = cart.length > 0;
    $('.cart-footer').hidden = cart.length === 0;
    cartItems.hidden = cart.length === 0;
    cartItems.innerHTML = cart.map(item => {
      const product = products.find(entry => entry.id === item.productId);
      return `<article class="cart-line" data-cart-id="${product.id}" data-cart-size="${item.size}"><img src="assets/${product.image}" alt="" width="900" height="900"><div><h3>${product.title}</h3><p>${item.size}</p><div class="cart-qty"><button type="button" data-qty="-1" aria-label="Decrease ${product.title} quantity">−</button><span>${item.quantity}</span><button type="button" data-qty="1" aria-label="Increase ${product.title} quantity">+</button></div><button class="remove-line" type="button" data-remove>REMOVE</button></div><strong class="cart-price">${money(salePrice(product) * item.quantity)}</strong></article>`;
    }).join('');
    const subtotal = cart.reduce((sum,item) => sum + salePrice(products.find(product => product.id === item.productId)) * item.quantity, 0);
    $('#cart-subtotal').textContent = money(subtotal);
  };
  $('.cart-trigger').addEventListener('click', () => { renderCart(); cartDialog.showModal(); });
  $$('[data-close-cart]').forEach(button => button.addEventListener('click', () => cartDialog.close()));
  cartDialog.addEventListener('click', event => { if (event.target === cartDialog) cartDialog.close(); });
  cartItems.addEventListener('click', event => {
    const line = event.target.closest('.cart-line');
    if (!line) return;
    const item = cart.find(entry => entry.productId === line.dataset.cartId && entry.size === line.dataset.cartSize);
    if (event.target.closest('[data-remove]')) cart = cart.filter(entry => entry !== item);
    const qty = event.target.closest('[data-qty]');
    if (qty) { item.quantity += Number(qty.dataset.qty); if (item.quantity < 1) cart = cart.filter(entry => entry !== item); }
    persistCart(); renderCart();
  });
  $('#checkout-preview').addEventListener('click', () => showToast('Checkout is not connected in this design preview.'));

  $('#newsletter-form').addEventListener('submit', event => {
    event.preventDefault();
    const email = $('#newsletter-email');
    const output = $('#newsletter-status');
    if (!email.validity.valid) { output.textContent = 'Enter a valid email address to request access.'; email.focus(); return; }
    output.textContent = 'You are on the preview list. Newsletter delivery is not connected yet.';
    event.currentTarget.reset();
  });

  $('#year').textContent = new Date().getFullYear();
  persistWishlist();
  renderProducts();
  renderCart();
})();
