const DEFAULT_MENU = [
  { id:'ningrat-aren', name:'Ningrat Aren Latte', price:26000, category:'signature', description:'Espresso premium blend dengan susu segar, krimer rahasia, dan gula aren organik khas.', image:'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600', rating:4.9, tags:['Best Seller','Kopi','Manis'], customizable:true },
  { id:'laksamana-mocktail', name:'Laksamana Espresso Mocktail', price:28000, category:'signature', description:'Espresso cold brew segar dipadukan dengan jeruk kalamansi lokal dan soda.', image:'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600', rating:4.8, tags:['Fresh','Kopi','Signature'], customizable:true },
  { id:'kandangan-cloud', name:'Kandangan Sweet Cloud', price:29000, category:'signature', description:'Latte vanilla super lembut dengan lapisan cold foam asin-manis karamel.', image:'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=600', rating:4.9, tags:['Creamy','Populer'], customizable:true },
  { id:'royal-pandan', name:'Royal Pandan Macchiato', price:27000, category:'signature', description:'Espresso dipadukan dengan susu segar beraroma pandan dan saus karamel.', image:'https://images.unsplash.com/photo-1594911774802-8822a7079af1?auto=format&fit=crop&q=80&w=600', rating:4.7, tags:['Aromatik','Kopi'], customizable:true },
  { id:'v60-aranio', name:'V60 Arabica Aranio', price:25000, category:'manual', description:'Kopi single origin Arabika lokal Kalimantan Selatan diseduh manual V60.', image:'./public/images/specialty_brew.jpg', rating:4.9, tags:['Single Origin','Lokal'], customizable:false },
  { id:'toraja-sapan', name:'Toraja Sapan Single Origin', price:28000, category:'manual', description:'V60 dengan body tebal dan rasa cokelat rempah.', image:'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600', rating:4.7, tags:['Manual Brew','Kopi Hitam'], customizable:false },
  { id:'gayo-wine', name:'Gayo Wine Process', price:32000, category:'manual', description:'Aroma wine anggur merah manis dengan body medium-tinggi.', image:'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=600', rating:4.8, tags:['Eksotis','Fruity'], customizable:false },
  { id:'matcha-latte', name:'Hulu Sungai Matcha Latte', price:26000, category:'non-coffee', description:'Matcha premium dengan susu segar creamy dan madu.', image:'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600', rating:4.8, tags:['Non-Coffee','Best Seller'], customizable:true },
  { id:'red-velvet', name:'Cempaka Red Velvet Latte', price:25000, category:'non-coffee', description:'Minuman red velvet manis dan gurih dengan tekstur lembut.', image:'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=600', rating:4.6, tags:['Non-Coffee','Manis'], customizable:true },
  { id:'berry-hibiscus', name:'Berry Hibiscus Sparkler', price:28000, category:'non-coffee', description:'Seduhan rosella, puree stroberi, mint, jeruk nipis, dan soda.', image:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600', rating:4.7, tags:['Segar','Soda'], customizable:true },
  { id:'croissant-butter', name:'Croissant Butter Bakar', price:25000, category:'eats', description:'Croissant mentega ala Perancis yang dipanggang hangat.', image:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600', rating:4.8, tags:['Pastry','Hangat'], customizable:false },
  { id:'pisang-ningrat', name:'Pisang Goreng Keju Ningrat', price:24000, category:'eats', description:'Pisang talas lokal digoreng renyah dengan limpahan keju.', image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600', rating:4.9, tags:['Lokal','Rekomendasi'], customizable:false },
  { id:'cinnamon-roll', name:'Cinnamon Roll Warm', price:26000, category:'eats', description:'Roti gulung kayu manis lembut dengan glaze krim keju.', image:'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600', rating:4.7, tags:['Pastry','Manis'], customizable:false },
  { id:'kentang-rempah', name:'Kentang Goreng Rempah Kandangan', price:22000, category:'eats', description:'Kentang potong tebal dengan racikan bumbu gurih rempah lokal.', image:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600', rating:4.6, tags:['Asin Gurih','Sharing'], customizable:false }
];
const DEFAULT_STORE_INFO = {
  address: '6787+7CM, Jl. Rahmah Bahran, Kandangan Barat, Kec. Kandangan, Kabupaten Hulu Sungai Selatan, Kalimantan Selatan 71217',
  mapsQuery: "D'Ningrat Coffee Kandangan",
  whatsapp: '+62 822-5574-3455',
  email: 'contact@dningratcoffee.com',
  instagram: '@dningratcoffee.kdg'
};
const DEFAULT_BRANDING = {
  logoImage: '',
  heroImage: './public/images/hero.jpg',
  heroTitleTop: 'Nikmati Cita Rasa',
  heroTitleMain: 'Ningrat Selera Nusantara',
  heroDescription: 'Tempat nongkrong paling estetik di Kandangan, Hulu Sungai Selatan. Hadir dengan biji kopi pilihan nusantara, suasana modern-vintage yang nyaman, ruang indoor ber-AC, dan area semi-outdoor sejuk.'
};
const DEFAULT_REVIEWS = [
  { id:'r1', name:'Rizky Hermawan', rating:5, date:'2 hari lalu', text:'Ningrat Aren Latte juara banget! Tempatnya bersih, AC dingin, cocok buat WFC.', itemOrdered:'Ningrat Aren Latte' },
  { id:'r2', name:'Siti Rahmah', rating:5, date:'5 hari lalu', text:'Glasshouse Garden-nya estetik parah buat foto. Pisang Goreng Keju Ningrat wajib dicoba.', itemOrdered:'Pisang Goreng Keju Ningrat' },
  { id:'r3', name:'Hendra Kusuma', rating:4, date:'1 minggu lalu', text:'Nyobain Arabika Aranio pake V60. Notes citrus-nya segar banget.', itemOrdered:'V60 Arabica Aranio' },
  { id:'r4', name:'Aulia Lestari', rating:5, date:'2 minggu lalu', text:'Kandangan Sweet Cloud favoritku! Foam-nya tebal dan gurih asin-manis.', itemOrdered:'Kandangan Sweet Cloud' }
];
const FACILITIES = [
  ['WiFi Super Kencang (WFC-Ready)','Kecepatan tinggi hingga 100 Mbps, colokan listrik di setiap meja.'],
  ['Biji Kopi Kurasi & Lokal','Menyajikan kopi lokal Kalimantan dan biji specialty nusantara pilihan.'],
  ['Musik Akustik Mingguan','Malam akhir pekan terasa hangat dengan musik akustik lokal.'],
  ['Spot Foto Estetik','Konsep industrial-vintage modern dengan tanaman hias asri.'],
  ['Area AC & Semi-Outdoor','Tersedia ruangan AC dan area taman luar ruangan yang sejuk.'],
  ['Musholla & Parkir Luas','Musholla bersih dan area parkir aman untuk kendaraan.']
];
const QUIZ_QUESTIONS = [
  { id:'mood', title:'Bagaimana suasana hatimu saat ini?', options:[['Butuh Fokus & Energi','focus'],['Santai Sore & Ngobrol','chill'],['Butuh yang Segar','refresh'],['Sedang Rileks & Manja','relax']] },
  { id:'taste', title:'Tipe rasa apa yang paling kamu sukai?', options:[['Kopi Hitam Kuat','bold'],['Creamy Susu Manis Pas','sweet-creamy'],['Segar Asam Buah','fruity-fresh'],['Manis Cokelat / Matcha','sweet-dessert']] },
  { id:'milk', title:'Bagaimana hubunganmu dengan susu?', options:[['Sangat Suka','yes'],['Tidak Suka','no'],['Suka Matcha','matcha']] },
  { id:'temp', title:'Kamu ingin suhu minuman seperti apa?', options:[['Dingin Segar','cold'],['Hangat Menenangkan','hot']] }
];
const RESERVATION_TABLES = [
  { id:1,name:'Meja A1',seats:2,status:'available',area:'indoor' },{ id:2,name:'Meja A2',seats:4,status:'occupied',area:'indoor' },{ id:3,name:'Meja A3',seats:2,status:'available',area:'indoor' },{ id:4,name:'Meja A4',seats:6,status:'available',area:'indoor' },
  { id:5,name:'Meja B1',seats:4,status:'available',area:'semi-outdoor' },{ id:6,name:'Meja B2',seats:2,status:'available',area:'semi-outdoor' },{ id:7,name:'Meja B3',seats:4,status:'occupied',area:'semi-outdoor' },{ id:8,name:'Meja B4',seats:8,status:'available',area:'semi-outdoor' },
  { id:9,name:'Meja C1',seats:2,status:'occupied',area:'garden' },{ id:10,name:'Meja C2',seats:2,status:'available',area:'garden' },{ id:11,name:'Meja C3',seats:4,status:'available',area:'garden' },{ id:12,name:'Meja C4',seats:4,status:'available',area:'garden' }
];
const state = {
  menuItems: load('dningrat_menu', DEFAULT_MENU),
  storeInfo: load('dningrat_store_info', DEFAULT_STORE_INFO),
  branding: load('dningrat_branding', DEFAULT_BRANDING),
  adminPassword: localStorage.getItem('dningrat_admin_password') || 'admin123',
  isAdmin: localStorage.getItem('dningrat_is_admin') === 'true',
  cart: load('dningrat_cart', []),
  reviews: load('dningrat_reviews', DEFAULT_REVIEWS),
  category: 'all',
  search: '',
  quizStep: 0,
  quizAnswers: {},
  reservationArea: 'indoor',
  reservationSelected: null,
  reservationGuestCount: 2,
  brewer: { method:'v60', bean:'aranio', grind:'medium', temp:92, time:2.5 }
};
function load(key, fallback){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function save(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
const modalRoot = document.getElementById('modalRoot');
const toastRoot = document.getElementById('toastRoot');
function scrollToId(id){ document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' }); }
function rupiah(num){ return `Rp ${Number(num).toLocaleString('id-ID')}`; }
function openModal(html){ modalRoot.innerHTML = `<div class="modal-backdrop">${html}</div>`; modalRoot.querySelectorAll('[data-close-modal]').forEach(btn=>btn.onclick=closeModal); }
function closeModal(){ modalRoot.innerHTML=''; }
function val(id){ return document.getElementById(id).value; }
function readFileAsDataURL(file, callback){ const r = new FileReader(); r.onload = ()=>callback(r.result); r.readAsDataURL(file); }
function showToast(title, message){
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<strong>${title}</strong><p>${message}</p>`;
  toastRoot.appendChild(el);
  setTimeout(()=>{ el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; }, 3200);
  setTimeout(()=>el.remove(), 3600);
}
function broadcastMenuUpdate(type, itemName){
  localStorage.setItem('dningrat_menu', JSON.stringify(state.menuItems));
  localStorage.setItem('dningrat_menu_event', JSON.stringify({ type, itemName, time: Date.now() }));
}
window.addEventListener('storage', (event) => {
  if(event.key === 'dningrat_menu' && event.newValue){
    try {
      state.menuItems = JSON.parse(event.newValue);
      renderCategoryTabs();
      renderMenu();
      renderReviews();
      renderQuiz();
    } catch {}
  }
  if(event.key === 'dningrat_menu_event' && event.newValue){
    try {
      const payload = JSON.parse(event.newValue);
      const actionText = payload.type === 'add' ? 'Menu baru ditambahkan' : payload.type === 'edit' ? 'Menu diperbarui' : 'Menu dihapus';
      showToast('Perubahan Menu Terkini', `${actionText}: ${payload.itemName}`);
    } catch {}
  }
});
function setHeaderBehavior(){
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-scroll');
    document.getElementById('mobileNav').classList.add('hidden');
    scrollToId(id);
  }));
  document.getElementById('mobileMenuBtn').onclick = () => document.getElementById('mobileNav').classList.toggle('hidden');
}
function renderFacilities(){ document.getElementById('facilitiesGrid').innerHTML = FACILITIES.map(([t,d])=>`<div class="facility-item"><div>✨</div><h4>${t}</h4><p>${d}</p></div>`).join(''); }
function renderFooterLinks(){ document.getElementById('footerLinks').innerHTML = `<h4>Tautan Cepat</h4><ul><li><a href="#hero">Beranda</a></li><li><a href="#about">Tentang Kami</a></li><li><a href="#menu">Menu</a></li><li><a href="#reservation">Reservasi</a></li><li><a href="#location">Lokasi</a></li></ul>`; }
function renderBranding(){
  const logo = document.getElementById('brandLogo');
  const bg = document.getElementById('heroBgImage');
  const top = document.getElementById('heroTitleTopText');
  const main = document.getElementById('heroTitleMainText');
  const desc = document.getElementById('heroDescriptionText');
  if(state.branding.logoImage){ logo.style.backgroundImage = `url('${state.branding.logoImage}')`; logo.classList.add('has-image'); logo.textContent=''; }
  else { logo.style.backgroundImage=''; logo.classList.remove('has-image'); logo.textContent='☕'; }
  bg.src = state.branding.heroImage || './public/images/hero.jpg';
  top.textContent = state.branding.heroTitleTop;
  main.textContent = state.branding.heroTitleMain;
  desc.textContent = state.branding.heroDescription;
  document.getElementById('brandingEditBtn')?.remove();
  if(state.isAdmin){
    const wrap = document.createElement('div');
    wrap.id = 'brandingAdminTools';
    wrap.style.display = 'flex';
    wrap.style.gap = '12px';
    wrap.style.flexWrap = 'wrap';
    wrap.style.justifyContent = 'center';
    wrap.style.marginBottom = '18px';

    const btn = document.createElement('button');
    btn.id='brandingEditBtn';
    btn.className='green-btn';
    btn.textContent='Edit Logo, Latar & Kalimat Hero';
    btn.onclick = openBrandingModal;

    const passBtn = document.createElement('button');
    passBtn.id='changeAdminPasswordBtn';
    passBtn.className='secondary-btn';
    passBtn.textContent='Ganti Sandi Admin';
    passBtn.onclick = openChangePasswordModal;

    wrap.appendChild(btn);
    wrap.appendChild(passBtn);
    document.querySelector('.hero-content').prepend(wrap);
  }
}
function openBrandingModal(){
  openModal(`<div class="modal large"><div class="modal-header"><div><small>Owner Portal</small><h3>Edit Logo, Foto Latar & Kalimat Hero</h3></div><button class="icon-btn" data-close-modal>✕</button></div><div class="modal-body form-grid"><div><label class="label">Foto Logo</label><label class="filebox">Klik untuk upload file logo<input id="brandingLogoFile" type="file" accept="image/*" class="hidden"></label><div id="brandingLogoPreview"></div></div><div><label class="label">Foto Latar Belakang Hero</label><label class="filebox">Klik untuk upload foto latar belakang<input id="brandingHeroFile" type="file" accept="image/*" class="hidden"></label><div id="brandingHeroPreview"></div></div><div><label class="label">Kalimat Baris Atas</label><input class="input" id="brandingTop" value="${state.branding.heroTitleTop}"></div><div><label class="label">Kalimat Utama</label><input class="input" id="brandingMain" value="${state.branding.heroTitleMain}"></div><div><label class="label">Deskripsi Hero</label><textarea class="textarea" id="brandingDesc">${state.branding.heroDescription}</textarea></div></div><div class="modal-footer"><button class="secondary-btn" data-close-modal>Batal</button><button class="green-btn" id="saveBrandingBtn">Simpan Perubahan</button></div></div>`);
  let nextLogo = state.branding.logoImage; let nextHero = state.branding.heroImage;
  const draw = ()=>{
    document.getElementById('brandingLogoPreview').innerHTML = nextLogo ? `<div class="preview-row"><img src="${nextLogo}"><div style="font-size:12px;color:#34d399">Logo siap digunakan</div></div>` : '<div style="font-size:12px;color:var(--muted)">Belum ada logo gambar. Saat kosong akan memakai ikon cangkir.</div>';
    document.getElementById('brandingHeroPreview').innerHTML = nextHero ? `<div class="preview-row"><img src="${nextHero}"><div style="font-size:12px;color:#34d399">Latar hero siap digunakan</div></div>` : '';
  };
  draw();
  document.getElementById('brandingLogoFile').onchange = e=>{ const f=e.target.files[0]; if(!f) return; readFileAsDataURL(f, r=>{ nextLogo=r; draw(); }); };
  document.getElementById('brandingHeroFile').onchange = e=>{ const f=e.target.files[0]; if(!f) return; readFileAsDataURL(f, r=>{ nextHero=r; draw(); }); };
  document.getElementById('saveBrandingBtn').onclick = ()=>{
    state.branding = { logoImage: nextLogo, heroImage: nextHero, heroTitleTop: val('brandingTop'), heroTitleMain: val('brandingMain'), heroDescription: val('brandingDesc') };
    save('dningrat_branding', state.branding); closeModal(); renderBranding();
  };
}
function renderQuiz(){
  const root = document.getElementById('quizCard');
  if(state.quizStep < QUIZ_QUESTIONS.length){
    const q = QUIZ_QUESTIONS[state.quizStep];
    root.innerHTML = `<div><small>Pertanyaan ${state.quizStep+1} dari ${QUIZ_QUESTIONS.length}</small><h3>${q.title}</h3></div><div class="question-options">${q.options.map(([label,val])=>`<button data-qid="${q.id}" data-value="${val}">${label}</button>`).join('')}</div>${state.quizStep>0?'<button id="quizBack" class="secondary-btn" style="margin-top:18px">Kembali</button>':''}`;
    root.querySelectorAll('[data-qid]').forEach(btn=>btn.onclick=()=>{ state.quizAnswers[q.id]=btn.dataset.value; state.quizStep++; renderQuiz(); });
    document.getElementById('quizBack')?.addEventListener('click', ()=>{ state.quizStep--; renderQuiz(); });
  } else {
    const r = getQuizRecommendation();
    root.innerHTML = `<div style="text-align:center"><small>Kopi Idealmu Ditemukan!</small><h3>${r.name}</h3></div><div class="about-grid" style="grid-template-columns:.8fr 1.2fr; margin-top:20px"><div class="card" style="padding:0; overflow:hidden"><img src="${r.image}" alt="${r.name}" style="height:260px; width:100%; object-fit:cover"></div><div><p style="color:var(--muted)">${r.description}</p><h3 class="price">${rupiah(r.price)}</h3><div class="tag-row">${r.tags.map(t=>`<span>${t}</span>`).join('')}</div><div style="display:flex; gap:12px; margin-top:18px; flex-wrap:wrap"><button class="primary-btn" id="quizOrderBtn">Pesan & Tambah ke Keranjang</button><button class="secondary-btn" id="quizResetBtn">Ulangi Kuis</button></div></div></div>`;
    document.getElementById('quizOrderBtn').onclick = ()=> addToCart(r, defaultCustomization(r));
    document.getElementById('quizResetBtn').onclick = ()=>{ state.quizStep=0; state.quizAnswers={}; renderQuiz(); };
  }
}
function getQuizRecommendation(){ const a=state.quizAnswers; if(a.taste==='bold' || a.milk==='no') return state.menuItems.find(i=>i.id==='v60-aranio') || state.menuItems[0]; if(a.taste==='fruity-fresh') return state.menuItems.find(i=>i.id==='laksamana-mocktail') || state.menuItems[0]; if(a.taste==='sweet-dessert' || a.milk==='matcha') return state.menuItems.find(i=>i.id==='matcha-latte') || state.menuItems[0]; return state.menuItems.find(i=>i.id==='ningrat-aren') || state.menuItems[0]; }
function renderCategoryTabs(){ const tabs=[['Semua Menu','all'],['Signature Kopi','signature'],['Manual Brew','manual'],['Non-Kopi & Segar','non-coffee'],['Makanan / Cemilan','eats']]; document.getElementById('categoryTabs').innerHTML = tabs.map(([l,id])=>`<button class="${state.category===id?'active':''}" data-category="${id}">${l}</button>`).join(''); document.querySelectorAll('[data-category]').forEach(btn=>btn.onclick=()=>{ state.category=btn.dataset.category; renderCategoryTabs(); renderMenu(); }); }
function renderMenu(){
  document.getElementById('cartCount').textContent = String(state.cart.reduce((a,b)=>a+b.quantity,0));
  document.getElementById('addMenuBtn').classList.toggle('hidden', !state.isAdmin);
  const list = state.menuItems.filter(item=>{ const c=state.category==='all'||item.category===state.category; const q=state.search.toLowerCase(); const s=!q||item.name.toLowerCase().includes(q)||item.description.toLowerCase().includes(q)||item.tags.join(' ').toLowerCase().includes(q); return c&&s; });
  document.getElementById('menuGrid').innerHTML = list.map(item=>`<div class="menu-card"><img src="${item.image}" alt="${item.name}"><div class="menu-body"><div class="tag-row">${item.tags.map(t=>`<span>${t}</span>`).join('')}</div><h3>${item.name}</h3><p style="color:var(--muted); font-size:14px; line-height:1.7">${item.description}</p><div class="menu-actions"><div><div class="price">${rupiah(item.price)}</div></div><div class="menu-action-buttons">${state.isAdmin?`<button class="square-btn edit" data-edit="${item.id}">✎</button><button class="square-btn delete" data-delete="${item.id}">🗑</button>`:''}<button class="square-btn add" data-add="${item.id}">+</button></div></div></div></div>`).join('');
  document.querySelectorAll('[data-add]').forEach(btn=>btn.onclick=()=>openCustomizationModal(btn.dataset.add));
  document.querySelectorAll('[data-delete]').forEach(btn=>btn.onclick=()=>deleteMenu(btn.dataset.delete));
  document.querySelectorAll('[data-edit]').forEach(btn=>btn.onclick=()=>openEditMenuModal(btn.dataset.edit));
}
function defaultCustomization(item){ return { temperature:item.category==='manual'?'Panas':'Dingin', sweetness:'Normal', milk:item.customizable?'Fresh Milk':'Tanpa Susu', note:'' }; }
function addToCart(item, customization){ const id=`${item.id}-${customization.temperature}-${customization.sweetness}-${customization.milk}-${customization.note||''}`; const found=state.cart.find(x=>x.id===id); if(found) found.quantity++; else state.cart.push({ id, menuItem:item, quantity:1, customization }); save('dningrat_cart', state.cart); renderMenu(); openCartModal(); }
function openCustomizationModal(itemId){ const item=state.menuItems.find(i=>i.id===itemId); if(!item) return; openModal(`<div class="modal"><div class="modal-header"><div><small>Kustomisasi Minuman</small><h3>${item.name}</h3></div><button class="icon-btn" data-close-modal>✕</button></div><div class="modal-body"><div class="preview-row"><img src="${item.image}" alt="${item.name}"><div><strong>${item.name}</strong><div style="color:var(--muted)">${rupiah(item.price)}</div></div></div><div class="form-grid" style="margin-top:16px"><div><label class="label">Suhu</label><select class="select" id="custTemp"><option>Dingin</option><option>Panas</option></select></div><div><label class="label">Kemanisan</label><select class="select" id="custSweet"><option>Tanpa Gula</option><option>Less Sugar</option><option selected>Normal</option><option>Extra Sweet</option></select></div><div><label class="label">Jenis Susu</label><select class="select" id="custMilk"><option>Fresh Milk</option><option>Oat Milk (+Rp 5.000)</option><option>Creamy Milk</option><option>Tanpa Susu</option></select></div><div><label class="label">Catatan</label><textarea class="textarea" id="custNote" placeholder="Contoh: es sedikit"></textarea></div></div></div><div class="modal-footer"><button class="secondary-btn" data-close-modal>Batal</button><button class="primary-btn" id="confirmCust">Masukkan</button></div></div>`); document.getElementById('confirmCust').onclick=()=>{ addToCart(item,{ temperature:val('custTemp'), sweetness:val('custSweet'), milk:val('custMilk'), note:val('custNote') }); closeModal(); }; }
function deleteMenu(id){ const item=state.menuItems.find(x=>x.id===id); if(!item) return; if(!confirm(`Apakah Anda yakin ingin menghapus "${item.name}" dari menu?`)) return; state.menuItems=state.menuItems.filter(x=>x.id!==id); state.cart=state.cart.filter(x=>x.menuItem.id!==id); save('dningrat_cart', state.cart); broadcastMenuUpdate('delete', item.name); renderMenu(); showToast('Menu Dihapus', `${item.name} telah dihapus dari daftar menu.`); }
function menuFormHtml(title, item){ return `<div class="modal large"><div class="modal-header"><div><small>Owner Portal</small><h3>${title}</h3></div><button class="icon-btn" data-close-modal>✕</button></div><form class="modal-body form-grid" id="menuForm"><input type="hidden" id="menuEditId" value="${item?.id || ''}"><div><label class="label">Nama Menu</label><input class="input" id="menuName" value="${item?.name || ''}" required></div><div class="form-grid two"><div><label class="label">Harga</label><input class="input" id="menuPrice" type="number" value="${item?.price || 25000}" required></div><div><label class="label">Kategori</label><select class="select" id="menuCategory"><option value="signature" ${item?.category==='signature'?'selected':''}>Signature Kopi</option><option value="manual" ${item?.category==='manual'?'selected':''}>Manual Brew</option><option value="non-coffee" ${item?.category==='non-coffee'?'selected':''}>Non-Kopi & Segar</option><option value="eats" ${item?.category==='eats'?'selected':''}>Makanan / Cemilan</option></select></div></div><div><label class="label">Foto / Gambar Menu</label><label class="filebox">Klik untuk upload file foto<input id="menuImageFile" type="file" accept="image/*" class="hidden"></label><div style="text-align:center; color:var(--muted); font-size:12px; margin:10px 0">atau</div><input class="input" id="menuImageUrl" placeholder="Atau tempel URL gambar di sini..." value="${item?.image && !String(item.image).startsWith('data:') ? item.image : ''}"><input type="hidden" id="menuImageData" value="${item?.image || ''}"><div id="menuImagePreviewWrap"></div></div><div><label class="label">Deskripsi Menu</label><textarea class="textarea" id="menuDescription">${item?.description || ''}</textarea></div><div class="form-grid two"><div><label class="label">Tags (pisahkan koma)</label><input class="input" id="menuTags" value="${item?.tags?.join(', ') || 'Baru, Premium'}"></div><div><label class="label">Rating</label><input class="input" id="menuRating" type="number" min="1" max="5" step="0.1" value="${item?.rating || 4.8}"></div></div><div><label style="display:flex; gap:10px; align-items:center"><input type="checkbox" id="menuCustomizable" ${item ? (item.customizable?'checked':'') : 'checked'}> Minuman Dapat Dikustomisasi</label></div></form><div class="modal-footer"><button class="secondary-btn" data-close-modal>Batal</button><button class="green-btn" id="saveMenuBtn">${item?'Perbarui Menu':'Tambah Menu Sekarang'}</button></div></div>`; }
function wireMenuFormSubmit(item=null){
  const file=document.getElementById('menuImageFile'), url=document.getElementById('menuImageUrl'), hidden=document.getElementById('menuImageData'), preview=document.getElementById('menuImagePreviewWrap');
  const draw=()=>{ const src=hidden.value||url.value; preview.innerHTML = src ? `<div class="preview-row"><img src="${src}"><div style="font-size:12px; color:#34d399">${String(src).startsWith('data:')?'Foto berhasil diunggah dari file!':'Pratinjau foto URL dimuat'}</div></div>` : ''; };
  file.onchange=e=>{ const f=e.target.files[0]; if(!f) return; readFileAsDataURL(f, result=>{ hidden.value=result; url.value=''; draw(); }); };
  url.oninput=()=>{ if(url.value.trim()) hidden.value=''; draw(); }; draw();
  document.getElementById('saveMenuBtn').onclick=()=>{ const image=hidden.value||url.value||(item?.image||'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600'); const payload={ id:item?.id||`menu-custom-${Date.now()}`, name:val('menuName'), price:Number(val('menuPrice')), category:val('menuCategory'), description:val('menuDescription')||'Deskripsi menu khas Ningrat Coffee.', image, rating:Number(val('menuRating'))||4.8, tags:val('menuTags').split(',').map(t=>t.trim()).filter(Boolean), customizable:document.getElementById('menuCustomizable').checked }; if(!payload.name.trim()) return alert('Nama menu wajib diisi.'); const actionType = item ? 'edit' : 'add'; if(item) state.menuItems=state.menuItems.map(x=>x.id===item.id?payload:x); else state.menuItems.unshift(payload); broadcastMenuUpdate(actionType, payload.name); renderMenu(); closeModal(); showToast(actionType === 'add' ? 'Menu Baru Ditambahkan' : 'Menu Berhasil Diperbarui', payload.name); };
}
function openAddMenuModal(){ openModal(menuFormHtml('Tambah Menu Baru', null)); wireMenuFormSubmit(); }
function openEditMenuModal(id){ const item=state.menuItems.find(x=>x.id===id); if(!item) return; openModal(menuFormHtml('Perbarui / Edit Menu', item)); wireMenuFormSubmit(item); }
function openChangePasswordModal(){
  if(!state.isAdmin) return;
  openModal(`<div class="modal small"><div class="modal-header"><div><small>Owner Portal</small><h3>Ganti Sandi Admin</h3></div><button class="icon-btn" data-close-modal>✕</button></div><div class="modal-body form-grid"><div><label class="label">Sandi Lama</label><input id="oldAdminPass" class="input" type="password" placeholder="Masukkan sandi lama"></div><div><label class="label">Sandi Baru</label><input id="newAdminPass" class="input" type="password" placeholder="Masukkan sandi baru"></div><div><label class="label">Ulangi Sandi Baru</label><input id="confirmAdminPass" class="input" type="password" placeholder="Ulangi sandi baru"></div></div><div class="modal-footer"><button class="secondary-btn" data-close-modal>Batal</button><button class="green-btn" id="saveAdminPasswordBtn">Simpan Sandi Baru</button></div></div>`);
  document.getElementById('saveAdminPasswordBtn').onclick = ()=>{
    const oldPass = val('oldAdminPass');
    const newPass = val('newAdminPass');
    const confirmPass = val('confirmAdminPass');
    if(oldPass !== state.adminPassword) return alert('Sandi lama salah.');
    if(!newPass.trim() || newPass.length < 4) return alert('Sandi baru minimal 4 karakter.');
    if(newPass !== confirmPass) return alert('Konfirmasi sandi baru tidak cocok.');
    state.adminPassword = newPass;
    localStorage.setItem('dningrat_admin_password', newPass);
    closeModal();
    alert('Sandi admin berhasil diperbarui.');
  };
}
function openOwnerModal(){
  if(state.isAdmin){ state.isAdmin=false; localStorage.setItem('dningrat_is_admin','false'); document.getElementById('ownerBtn').textContent='Owner'; renderMenu(); renderLocation(); renderBranding(); return; }
  openModal(`<div class="modal small"><div class="modal-header"><div><small>Portal Owner Cafe</small><h3>Masuk Admin</h3></div><button class="icon-btn" data-close-modal>✕</button></div><div class="modal-body form-grid"><div><label class="label">Passcode Admin</label><input id="adminPass" class="input" type="password" placeholder="Masukkan passcode..."></div></div><div class="modal-footer"><button class="secondary-btn" data-close-modal>Batal</button><button class="primary-btn" id="adminLoginBtn">Masuk Portal</button></div></div>`);
  document.getElementById('adminLoginBtn').onclick=()=>{ const pass=val('adminPass'); if(pass===state.adminPassword){ state.isAdmin=true; localStorage.setItem('dningrat_is_admin','true'); document.getElementById('ownerBtn').textContent='Admin'; closeModal(); renderMenu(); renderLocation(); renderBranding(); } else alert('Passcode salah.'); };
}
function openCartModal(){
  const subtotal=state.cart.reduce((t,i)=>{ const extra=i.customization.milk.includes('Oat Milk')?5000:0; return t+(i.menuItem.price+extra)*i.quantity; },0), tax=Math.round(subtotal*0.1), total=subtotal+tax;
  openModal(`<div class="modal large"><div class="modal-header"><div><small>Keranjang Belanja</small><h3>${state.cart.length} item pesanan</h3></div><button class="icon-btn" data-close-modal>✕</button></div><div class="modal-body"><div class="list-cards">${state.cart.length?state.cart.map(item=>{ const extra=item.customization.milk.includes('Oat Milk')?5000:0; const price=(item.menuItem.price+extra)*item.quantity; return `<div class="cart-item"><div style="display:flex; gap:14px"><img src="${item.menuItem.image}" style="width:68px;height:68px;border-radius:14px;object-fit:cover"><div style="flex:1"><strong>${item.menuItem.name}</strong><div style="color:var(--muted);font-size:12px;margin-top:4px">Suhu: ${item.customization.temperature} • Manis: ${item.customization.sweetness} • Susu: ${item.customization.milk}</div><div style="margin-top:10px; display:flex; justify-content:space-between; align-items:center"><span style="color:#fbbf24;font-weight:800">${rupiah(price)}</span><div style="display:flex; gap:8px"><button class="square-btn edit" data-qty="minus:${item.id}">-</button><span style="align-self:center">${item.quantity}</span><button class="square-btn add" data-qty="plus:${item.id}">+</button><button class="square-btn delete" data-remove="${item.id}">🗑</button></div></div></div></div></div>`; }).join(''):'<div class="cart-item">Keranjang kosong.</div>'}</div>${state.cart.length?`<div class="form-grid" style="margin-top:20px"><div><label class="label">Nama Pemesan</label><input class="input" id="cartName"></div><div class="form-grid two"><button class="secondary-btn" id="dineInBtn">Makan di Tempat</button><button class="secondary-btn" id="takeawayBtn">Bawa Pulang</button></div><div id="tableWrap"><label class="label">Nomor Meja</label><input class="input" id="cartTable" placeholder="Contoh: Meja 04"></div><div class="review-card"><div style="display:flex;justify-content:space-between"><span>Subtotal</span><strong>${rupiah(subtotal)}</strong></div><div style="display:flex;justify-content:space-between"><span>Pajak PB1 (10%)</span><strong>${rupiah(tax)}</strong></div><div style="display:flex;justify-content:space-between;margin-top:8px;font-size:18px"><span>Total</span><strong style="color:#fbbf24">${rupiah(total)}</strong></div></div></div>`:''}</div><div class="modal-footer">${state.cart.length?'<button class="green-btn" id="checkoutWaBtn">Kirim Pesanan ke WhatsApp</button>':''}<button class="secondary-btn" data-close-modal>Tutup</button></div></div>`);
  document.querySelectorAll('[data-remove]').forEach(btn=>btn.onclick=()=>{ state.cart=state.cart.filter(x=>x.id!==btn.dataset.remove); save('dningrat_cart', state.cart); closeModal(); openCartModal(); renderMenu(); });
  document.querySelectorAll('[data-qty]').forEach(btn=>btn.onclick=()=>{ const [type,id]=btn.dataset.qty.split(':'); const item=state.cart.find(x=>x.id===id); if(!item) return; item.quantity += type==='plus'?1:-1; state.cart=state.cart.filter(x=>x.quantity>0); save('dningrat_cart', state.cart); closeModal(); openCartModal(); renderMenu(); });
  const typeState={ value:'dine-in' }; document.getElementById('dineInBtn')?.addEventListener('click',()=>{ typeState.value='dine-in'; document.getElementById('tableWrap').style.display='block'; }); document.getElementById('takeawayBtn')?.addEventListener('click',()=>{ typeState.value='takeaway'; document.getElementById('tableWrap').style.display='none'; });
  document.getElementById('checkoutWaBtn')?.addEventListener('click',()=>{ const name=val('cartName'), table=document.getElementById('cartTable')?.value||''; if(!name.trim()) return alert('Masukkan nama pemesan.'); if(typeState.value==='dine-in' && !table.trim()) return alert('Masukkan nomor meja.'); const phone=state.storeInfo.whatsapp.replace(/[^0-9]/g,'').replace(/^0/,'62'); let message=`*HALO D'NINGRAT COFFEE KANDANGAN*\nSaya ingin memesan menu berikut:\n\n`; state.cart.forEach((item,index)=>{ const extra=item.customization.milk.includes('Oat Milk')?5000:0; const sub=(item.menuItem.price+extra)*item.quantity; message += `${index+1}. *${item.menuItem.name}* (x${item.quantity})\n   • Suhu: ${item.customization.temperature}\n   • Manis: ${item.customization.sweetness}\n   • Susu: ${item.customization.milk}\n${item.customization.note?`   • Catatan: "${item.customization.note}"\n`:''}   • Subtotal: ${rupiah(sub)}\n\n`; }); message += `*Nama:* ${name}\n*Order:* ${typeState.value==='dine-in'?'Makan di Tempat':'Bawa Pulang'}\n${typeState.value==='dine-in'?`*Nomor Meja:* ${table}\n`:''}\n*Total:* ${rupiah(total)}`; window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank'); });
}
function renderBrewer(){
  const controls=document.getElementById('brewerControls');
  controls.innerHTML=`<h3>Atur Parameter Seduh</h3><div class="form-grid"><div><label class="label">Metode</label><select class="select" id="brewMethod"><option value="v60">V60</option><option value="french">French Press</option><option value="syphon">Syphon</option></select></div><div><label class="label">Beans</label><select class="select" id="brewBean"><option value="aranio">Arabica Aranio</option><option value="toraja">Toraja Sapan</option><option value="gayo">Gayo Wine</option></select></div><div><label class="label">Grind Size</label><select class="select" id="brewGrind"><option value="fine">Fine</option><option value="medium">Medium</option><option value="coarse">Coarse</option></select></div><div><label class="label">Suhu Air (${state.brewer.temp}°C)</label><input class="input" id="brewTemp" type="range" min="80" max="100" value="${state.brewer.temp}"></div><div><label class="label">Waktu Seduh (${state.brewer.time} menit)</label><input class="input" id="brewTime" type="range" min="1" max="4.5" step="0.1" value="${state.brewer.time}"></div><button class="primary-btn" id="brewRunBtn">Mulai Menyeduh Kopi</button></div>`;
  controls.querySelector('#brewMethod').value=state.brewer.method; controls.querySelector('#brewBean').value=state.brewer.bean; controls.querySelector('#brewGrind').value=state.brewer.grind;
  controls.querySelector('#brewMethod').onchange=e=>state.brewer.method=e.target.value; controls.querySelector('#brewBean').onchange=e=>state.brewer.bean=e.target.value; controls.querySelector('#brewGrind').onchange=e=>state.brewer.grind=e.target.value; controls.querySelector('#brewTemp').oninput=e=>{ state.brewer.temp=Number(e.target.value); renderBrewer(); }; controls.querySelector('#brewTime').oninput=e=>{ state.brewer.time=Number(e.target.value); renderBrewer(); }; controls.querySelector('#brewRunBtn').onclick=runBrewer;
  document.getElementById('brewerResult').innerHTML=`<div style="text-align:center; color:var(--muted)">Atur parameter di sebelah kiri, lalu tekan tombol untuk melihat hasil ekstraksi.</div>`;
}
function runBrewer(){ const r=computeBrewResult(); document.getElementById('brewerResult').innerHTML=`<div style="text-align:center"><div style="font-size:42px">🏆</div><small>${r.rating}</small><h3>${r.title}</h3></div><p style="color:var(--muted); line-height:1.8">${r.description}</p><div class="tag-row">${r.notes.map(n=>`<span>${n}</span>`).join('')}</div><div style="margin-top:16px"><strong>Body:</strong> ${r.body}/5 • <strong>Acidity:</strong> ${r.acidity}/5 • <strong>Sweetness:</strong> ${r.sweetness}/5</div>`; }
function computeBrewResult(){ const { bean, temp, time, grind } = state.brewer; let extraction='ideal'; if(temp>96||time>3.5||grind==='fine') extraction='over'; if(temp<88||time<1.8||grind==='coarse') extraction='under'; if(bean==='aranio') return extraction==='ideal'?{ title:'Golden Cup: Arabica Aranio Sempurna', rating:'⭐ 5.0', description:'Seduhan luar biasa dengan notes citrus dan madu yang bersih.', body:2, acidity:4, sweetness:4, notes:['Jeruk Nipis','Madu Hutan','Teh Ringan'] }: extraction==='over'?{ title:'Over-Extracted Arabica Aranio', rating:'⭐ 3.5', description:'Kopi terasa pahit dan sepat.', body:4, acidity:2, sweetness:1, notes:['Abu Gosok','Pahit Kering','Kulit Jeruk'] }:{ title:'Under-Extracted Arabica Aranio', rating:'⭐ 3.2', description:'Kopi terasa encer dan terlalu masam.', body:1, acidity:5, sweetness:1, notes:['Lemon Masam','Encer','Rumput Basah'] }; if(bean==='toraja') return extraction==='ideal'?{ title:'Golden Cup: Toraja Sapan Autentik', rating:'⭐ 5.0', description:'Body tebal dengan rasa cokelat hitam dan rempah hangat.', body:4, acidity:3, sweetness:4, notes:['Cokelat Hitam','Rempah','Karamel'] }: extraction==='over'?{ title:'Over-Extracted Toraja Sapan', rating:'⭐ 3.6', description:'Rasa arang pahit menutupi karakter kopi.', body:5, acidity:1, sweetness:1, notes:['Arang Kayu','Sangat Pahit'] }:{ title:'Under-Extracted Toraja Sapan', rating:'⭐ 3.4', description:'Body tebal khas Toraja tidak terbentuk.', body:2, acidity:4, sweetness:2, notes:['Hambar','Asam Nanggung'] }; return extraction==='ideal'?{ title:'Golden Cup: Gayo Wine Mewah', rating:'⭐ 5.0', description:'Aroma fermentasi anggur merah yang menakjubkan.', body:3, acidity:4, sweetness:5, notes:['Anggur Merah','Nanas Fermentasi','Kakao'] }: extraction==='over'?{ title:'Over-Extracted Gayo Wine', rating:'⭐ 3.8', description:'Fermentasi buah terlalu kuat menyerupai cuka.', body:4, acidity:5, sweetness:2, notes:['Asam Cuka','Ragi'] }:{ title:'Under-Extracted Gayo Wine', rating:'⭐ 3.3', description:'Notes wine yang kaya tidak muncul.', body:2, acidity:3, sweetness:1, notes:['Kulit Kayu','Asam Tipis'] }; }
function renderReservation(){ document.getElementById('reservationForm').innerHTML=`<h3>Detail Kunjungan</h3><div class="form-grid"><div><label class="label">Nama Lengkap</label><input class="input" id="guestName"></div><div class="form-grid two"><div><label class="label">Jumlah Tamu</label><input class="input" id="guestCount" type="number" min="1" max="10" value="${state.reservationGuestCount}"></div><div><label class="label">Tanggal</label><input class="input" id="guestDate" type="date"></div></div><div><label class="label">Jam Kunjungan</label><select class="select" id="guestTime"><option>10:00 - 12:00</option><option>13:00 - 15:00</option><option selected>16:00 - 18:00</option><option>19:00 - 22:00</option></select></div><button class="primary-btn" id="reservationSendBtn">Kirim Booking via WhatsApp</button></div>`; renderReservationMap(); document.getElementById('reservationSendBtn').onclick=()=>{ const name=val('guestName'), guestCount=Number(val('guestCount')), date=val('guestDate'), time=val('guestTime'); const table=RESERVATION_TABLES.find(t=>t.id===state.reservationSelected); if(!name.trim()) return alert('Mohon masukkan nama lengkap Anda.'); if(!date) return alert('Mohon pilih tanggal reservasi.'); if(!table) return alert('Mohon pilih meja yang ingin Anda pesan.'); const areaName=state.reservationArea==='indoor'?'AC Indoor Room':state.reservationArea==='semi-outdoor'?'Cozy Semi-Outdoor':'Glasshouse Garden'; const phone=state.storeInfo.whatsapp.replace(/[^0-9]/g,'').replace(/^0/,'62'); let msg=`*TIKET RESERVASI MEJA D'NINGRAT COFFEE*\nSaya ingin melakukan reservasi meja:\n\n`; msg += `• Nama Pemesan: *${name}*\n• Tanggal: *${date}*\n• Slot Waktu: *${time}*\n• Area Cafe: *${areaName}*\n• Nomor Meja: *${table.name}* (${table.seats} kursi)\n• Jumlah Tamu: *${guestCount} Orang*`; window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,'_blank'); }; }
function renderReservationMap(){ const tabs=[['Indoor AC','indoor'],['Semi-Out','semi-outdoor'],['Garden','garden']]; const current=RESERVATION_TABLES.filter(t=>t.area===state.reservationArea); document.getElementById('reservationMap').innerHTML=`<div style="display:flex; justify-content:space-between; gap:12px; align-items:center; margin-bottom:18px"><h3>Denah Meja Cafe</h3><div>${tabs.map(([label,id])=>`<button class="${state.reservationArea===id?'primary-btn':'secondary-btn'}" data-area="${id}" style="padding:10px 14px; margin-left:8px">${label}</button>`).join('')}</div></div><div class="map-board" style="min-height:auto"><div class="menu-grid" style="grid-template-columns:repeat(4,1fr)">${current.map(table=>`<button class="reservation-table" data-table="${table.id}" ${table.status==='occupied'?'disabled':''} style="cursor:${table.status==='occupied'?'not-allowed':'pointer'}; opacity:${table.status==='occupied'?'.45':'1'}; border:${state.reservationSelected===table.id?'1px solid #fbbf24':'1px solid var(--line)'}"><div style="font-size:28px">🪑</div><strong>${table.name}</strong><div style="color:var(--muted); font-size:12px">${table.seats} Seats</div></button>`).join('')}</div></div>`; document.querySelectorAll('[data-area]').forEach(btn=>btn.onclick=()=>{ state.reservationArea=btn.dataset.area; state.reservationSelected=null; renderReservationMap(); }); document.querySelectorAll('[data-table]').forEach(btn=>btn.onclick=()=>{ state.reservationSelected=Number(btn.dataset.table); renderReservationMap(); }); }
function renderReviews(){ const average=(state.reviews.reduce((a,b)=>a+b.rating,0)/state.reviews.length).toFixed(1); document.getElementById('reviewFormWrap').innerHTML=`<div class="card"><h3>Rata-rata Penilaian</h3><div style="font-size:56px; font-weight:900">${average}</div><p style="color:var(--muted)">Berdasarkan ${state.reviews.length + 158} Ulasan</p></div><div class="card" style="margin-top:18px"><h3>Tinggalkan Ulasanmu</h3><div class="form-grid"><input class="input" id="reviewName" placeholder="Nama Anda"><select class="select" id="reviewRating"><option value="5">5 Bintang</option><option value="4">4 Bintang</option><option value="3">3 Bintang</option></select><select class="select" id="reviewItem">${state.menuItems.slice(0,8).map(i=>`<option>${i.name}</option>`).join('')}</select><textarea class="textarea" id="reviewText" placeholder="Tuliskan pengalaman Anda..."></textarea><button class="primary-btn" id="submitReviewBtn">Kirim Ulasan Anda</button></div></div>`; document.getElementById('reviewsList').innerHTML=state.reviews.map(r=>`<div class="review-card"><div style="display:flex; justify-content:space-between; gap:12px"><strong>${r.name}</strong><span style="color:var(--muted); font-size:12px">${r.date}</span></div><div style="margin:8px 0 10px; color:#fbbf24">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><p style="color:var(--muted)">${r.text}</p><div class="tag-row"><span>☕ ${r.itemOrdered}</span></div></div>`).join(''); document.getElementById('submitReviewBtn').onclick=()=>{ const name=val('reviewName'), rating=Number(val('reviewRating')), itemOrdered=val('reviewItem'), text=val('reviewText'); if(!name.trim()||!text.trim()) return alert('Mohon isi nama dan ulasan Anda.'); state.reviews.unshift({ id:`r-${Date.now()}`, name, rating, itemOrdered, text, date:'Baru saja' }); save('dningrat_reviews', state.reviews); renderReviews(); }; }
function renderLocation(){ const info=state.storeInfo; const isOpen=(()=>{ const h=new Date().getHours(); return h>=10 && h<23; })(); const time=new Date().toLocaleTimeString('id-ID',{ hour:'2-digit', minute:'2-digit' }); document.getElementById('locationInfo').innerHTML=`<div class="card-wrap"><div class="contact-card"><div style="display:flex; gap:14px; align-items:center"><div class="brand-icon" style="width:58px;height:58px;font-size:22px">🕒</div><div><strong>Status Cafe</strong><div style="margin-top:6px"><span class="tag-row"><span style="background:${isOpen?'rgba(16,185,129,.15)':'rgba(244,63,94,.15)'}; color:${isOpen?'#34d399':'#fb7185'}">${isOpen?'Buka Sekarang':'Tutup Sekarang'}</span></span></div><div style="color:var(--muted); font-size:12px; margin-top:6px">Jam Operasional: 10:00 - 23:00 WITA • Waktu Anda: ${time}</div></div></div></div><div class="card" style="margin-top:18px">${state.isAdmin?'<div style="display:flex; justify-content:end; margin-bottom:14px"><button class="green-btn" id="editContactBtn">Edit Informasi Kontak</button></div>':''}<div class="contact-list"><div class="contact-card"><strong>ALAMAT LENGKAP</strong><div style="margin-top:8px"><a class="contact-link" id="addressLink">${info.address}</a></div></div><div class="contact-card"><strong>HUBUNGI KAMI / WA</strong><div style="margin-top:8px"><a class="contact-link" href="https://wa.me/${info.whatsapp.replace(/[^0-9]/g,'').replace(/^0/,'62')}" target="_blank">${info.whatsapp}</a></div></div><div class="contact-card"><strong>EMAIL KORESPONDENSI</strong><div style="margin-top:8px"><a class="contact-link" href="mailto:${info.email}">${info.email}</a></div></div><div class="contact-card"><strong>INSTAGRAM RESMI</strong><div style="margin-top:8px"><a class="contact-link" href="https://instagram.com/${info.instagram.replace('@','')}" target="_blank">${info.instagram}</a></div></div></div><button class="primary-btn" style="width:100%; margin-top:18px" id="mapsBtn">Petunjuk Rute (Google Maps)</button></div></div>`; document.getElementById('locationMap').innerHTML=`<div class="card-wrap"><div class="map-board"><div style="position:absolute; inset:auto 0 90px 0; height:4px; background:#27272a; transform:rotate(10deg)"></div><div class="map-marker" id="mapMarker"><div class="map-dot">📍</div><div class="map-label">D'Ningrat Coffee</div></div></div><div class="contact-card" style="margin-top:16px; color:var(--muted)">Klik alamat lengkap atau tombol navigasi untuk langsung membuka Google Maps dengan data terbaru dari admin.</div></div>`; const openMaps=()=>window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.mapsQuery||info.address)}`,'_blank'); document.getElementById('addressLink').onclick=openMaps; document.getElementById('mapsBtn').onclick=openMaps; document.getElementById('mapMarker').onclick=openMaps; document.getElementById('editContactBtn')?.addEventListener('click', openContactEditModal); }
function openContactEditModal(){ const info=state.storeInfo; openModal(`<div class="modal large"><div class="modal-header"><div><small>Owner Portal</small><h3>Edit Informasi Lokasi & Kontak</h3></div><button class="icon-btn" data-close-modal>✕</button></div><div class="modal-body form-grid"><div><label class="label">Alamat Lengkap</label><textarea class="textarea" id="storeAddress">${info.address}</textarea></div><div><label class="label">Kata Kunci / Query Google Maps</label><input class="input" id="storeMapsQuery" value="${info.mapsQuery}"></div><div class="form-grid two"><div><label class="label">Nomor WhatsApp</label><input class="input" id="storeWhatsapp" value="${info.whatsapp}"></div><div><label class="label">Email</label><input class="input" id="storeEmail" value="${info.email}"></div></div><div><label class="label">Instagram Resmi</label><input class="input" id="storeInstagram" value="${info.instagram}"></div></div><div class="modal-footer"><button class="secondary-btn" data-close-modal>Batal</button><button class="green-btn" id="saveStoreBtn">Simpan Perubahan</button></div></div>`); document.getElementById('saveStoreBtn').onclick=()=>{ state.storeInfo={ address:val('storeAddress'), mapsQuery:val('storeMapsQuery'), whatsapp:val('storeWhatsapp'), email:val('storeEmail'), instagram:val('storeInstagram') }; save('dningrat_store_info', state.storeInfo); closeModal(); renderLocation(); }; }
function initSearch(){ const input=document.getElementById('menuSearch'); input.value=state.search; input.oninput=e=>{ state.search=e.target.value; renderMenu(); }; }
function initOwner(){ document.getElementById('ownerBtn').textContent=state.isAdmin?'Admin':'Owner'; document.getElementById('ownerBtn').onclick=openOwnerModal; document.getElementById('cartBtn').onclick=openCartModal; document.getElementById('addMenuBtn').onclick=openAddMenuModal; }
function init(){ setHeaderBehavior(); renderFacilities(); renderFooterLinks(); renderBranding(); renderQuiz(); renderCategoryTabs(); renderMenu(); renderBrewer(); renderReservation(); renderReviews(); renderLocation(); initSearch(); initOwner(); }
init();