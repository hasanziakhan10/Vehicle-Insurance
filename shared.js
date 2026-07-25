/* ── SHARED DATA ─────────────────────────────────────── */
const PLANS = [
  {id:1,insurer:'Zurich',name:'Zurich Comprehensive Car Cover',type:['four','comprehensive'],price:'125,000',features:['Zero Depreciation Cover','Roadside Assistance 24/7','Engine Protection','Theft & Fire Cover'],featured:true,tag:'Most Popular'},
  {id:2,insurer:'Zurich',name:'Zurich Third Party Car Insurance',type:['four','third'],price:'35,000',features:['Legal Liability Coverage','Personal Accident Cover – Rs.1.5M','Unnamed Passenger Cover'],featured:false,tag:null},
  {id:3,insurer:'AIG',name:'AIG Comprehensive Car Shield',type:['four','comprehensive'],price:'118,000',features:['Zero Depreciation','Consumables Cover','24/7 Roadside Assistance','Windscreen Protection'],featured:false,tag:null},
  {id:4,insurer:'Zurich',name:'Zurich Two Wheeler Comprehensive',type:['two','comprehensive'],price:'28,000',features:['Zero Depreciation','Consumables Cover','Roadside Assistance','Pillion Rider Cover'],featured:false,tag:null},
  {id:5,insurer:'Allianz',name:'Allianz Premium Car Cover',type:['four','comprehensive'],price:'135,000',features:['Full Comprehensive Cover','Rental Car Benefit','Emergency Medical Cover','Key Replacement'],featured:false,tag:'Premium'},
  {id:6,insurer:'HDFC ERGO',name:'HDFC Two Wheeler Third Party',type:['two','third'],price:'8,500',features:['Legal Liability Coverage','Personal Accident – Rs.500K','Pillion Rider Protection'],featured:false,tag:null},
  {id:7,insurer:'Bajaj Allianz',name:'Bajaj Car Third Party',type:['four','third'],price:'30,000',features:['Legal Liability Coverage','Personal Accident','Property Damage Cover'],featured:false,tag:null},
  {id:8,insurer:'ICICI Lombard',name:'ICICI Comprehensive Bike',type:['two','comprehensive'],price:'24,500',features:['Zero Depreciation','Engine Protection','Pillion Rider Cover','Consumables'],featured:false,tag:null},
  {id:9,insurer:'Allianz',name:'Allianz Two Wheeler Third Party',type:['two','third'],price:'7,200',features:['Legal Liability Cover','Personal Accident – Rs.400K','Pillion Protection'],featured:false,tag:null},
];

const TESTIMONIALS = [
  {name:'Asad Malik',city:'Karachi',text:'Safe Carz made the whole process seamless. I got my Toyota Corolla insured in under 10 minutes and the premium was 15% lower than before.',rating:5,color:'#C0392B'},
  {name:'Fatima Zahra',city:'Lahore',text:'When my car was stolen, I was worried about the claim process. Safe Carz had my claim settled within 36 hours. Truly incredible service.',rating:5,color:'#003781'},
  {name:'Bilal Ahmed',city:'Islamabad',text:'The comparison tool is fantastic. I could see all plans side by side and pick exactly what I needed for my Honda Civic.',rating:5,color:'#0F6E56'},
  {name:'Sara Hussain',city:'Karachi',text:'I loved the WhatsApp support. I asked all my questions about third-party cover and got instant replies. Very professional team.',rating:5,color:'#854F0B'},
  {name:'Usman Khan',city:'Faisalabad',text:'Best insurance experience in Pakistan. The digital process meant zero paperwork and I got my policy documents emailed instantly.',rating:4,color:'#534AB7'},
];

const FAQS = [
  {q:'What is the difference between comprehensive and third-party insurance?',a:'Comprehensive insurance covers damage to your own vehicle as well as third-party liabilities. Third-party insurance only covers liabilities to others and is the minimum legally required coverage in Pakistan.'},
  {q:'How quickly can I get my policy issued?',a:'Policies are typically issued within 10–30 minutes during business hours. You will receive your policy documents via email immediately.'},
  {q:'What documents do I need to get insured?',a:'You will need your CNIC, vehicle registration documents, and the current market value of your vehicle.'},
  {q:'How do I file a claim?',a:'Call our 24/7 helpline at <a href="tel:+922111222333" style="color:var(--red);font-weight:600">+92-21-111-222-333</a> or <a href="https://wa.me/922111222333" style="color:var(--red);font-weight:600">WhatsApp us</a>. Report within 24 hours of any incident.'},
  {q:'Are all listed insurers SECP approved?',a:'Yes. Every insurance company listed on Safe Carz is vetted and holds a valid license from SECP. We do not list any unapproved operators.'},
  {q:'Can I renew my existing policy through Safe Carz?',a:'Absolutely. You can renew policies from any of our partner insurers through our platform, often at better rates than going directly.'},
];

/* ── NAV INJECT (FIXED) ─────────────────────────────── */
function injectNav(activePage, dark) {
  const nav = document.getElementById('navbar');

  if (dark) nav.classList.add('dark-nav');

  nav.innerHTML = `
    <div class="container nav-inner">
      
      <a class="nav-logo" href="index.html">
        <div class="nav-logo-icon">
          <svg viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        Safe<span>Carz</span>
      </a>

      <div class="nav-links">
        <a href="index.html" class="${activePage==='home'?'active':''}">Home</a>
        <a href="plans.html" class="${activePage==='plans'?'active':''}">Insurance Plans</a>
        <a href="about.html" class="${activePage==='about'?'active':''}">About Us</a>
        <a href="claims.html" class="${activePage==='claims'?'active':''}">Claims</a>
        <a href="contact.html" class="${activePage==='contact'?'active':''}">Contact Us</a>
      </div>

      <div class="nav-actions">
        <button class="nav-lang" onclick="alert('Urdu support coming soon!')">🌐 EN / اردو</button>
        <a href="contact.html#quote" class="btn btn-primary btn-sm">
          Get a Quote 
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>

      <div class="hamburger" id="hamburger" onclick="toggleMenu()">
        <span></span><span></span><span></span>
      </div>

    </div>
  `;

  /* ✅ MOBILE MENU WITH ACTIVE STATE */
  document.getElementById('mobile-menu').innerHTML = `
    <a href="index.html" class="${activePage==='home'?'active':''}">Home</a>
    <a href="plans.html" class="${activePage==='plans'?'active':''}">Insurance Plans</a>
    <a href="about.html" class="${activePage==='about'?'active':''}">About Us</a>
    <a href="claims.html" class="${activePage==='claims'?'active':''}">Claims</a>
    <a href="contact.html" class="${activePage==='contact'?'active':''}">Contact Us</a>
    <a href="contact.html#quote" class="btn btn-primary" onclick="toggleMenu()">Get a Free Quote →</a>
  `;
}

/* ── FOOTER INJECT ───────────────────────────────────── */
function injectFooter() {
  document.getElementById('footer').innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="nav-logo" style="color:#fff;margin-bottom:16px">
            <div class="nav-logo-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>
            Safe<span style="color:var(--red)">Carz</span>
          </div>
          <p>Pakistan's trusted vehicle insurance platform. Connecting you with the best coverage from SECP-approved insurers.</p>
          <div style="margin-top:16px;display:flex;flex-direction:column;gap:10px">
            <a href="https://maps.google.com/?q=Aptech+Karachi+Pakistan" target="_blank" class="contact-link"><span class="contact-icon">📍</span> Aptech, F.B.A, Sindh, Karachi</a>
            <a href="tel:+922111222333" class="contact-link"><span class="contact-icon">📞</span> +92-21-111-222-333</a>
            <a href="mailto:haptech146@gmail.com" class="contact-link"><span class="contact-icon">✉️</span> haptech146@gmail.com</a>
            <a href="https://wa.me/922111222333" target="_blank" class="contact-link contact-link-wa"><span class="contact-icon">💬</span> WhatsApp Us</a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Insurance</h5>
          <a href="plans.html">Car Insurance</a>
          <a href="plans.html">Bike Insurance</a>
          <a href="plans.html">Commercial Vehicles</a>
          <a href="plans.html">Third Party Cover</a>
          <a href="plans.html">Comprehensive Plans</a>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <a href="about.html">About Safe Carz</a>
          <a href="about.html#partners">Our Partners</a>
          <a href="claims.html">Claims Process</a>
          <a href="contact.html">FAQ</a>
          <a href="about.html">Careers</a>
        </div>
        <div class="footer-col">
          <h5>Quick Links</h5>
          <a href="contact.html">Contact Us</a>
          <a href="contact.html#quote">Get a Quote</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">SECP Disclosure</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 Safe Carz LTD. All rights reserved. SECP Registered.</p>
        <div class="footer-socials">
          <a class="social-link" href="#"><svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
          <a class="social-link" href="#"><svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
          <a class="social-link" href="#"><svg viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.28 8.28 0 0 0 4.84 1.55V6.79a4.85 4.85 0 0 1-1.07-.1z"/></svg></a>
        </div>
      </div>
    </div>`;
}

/* ── NAVBAR SCROLL (FIXED) ─────────────────────────── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');

  if (!nav) return;

  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ── MOBILE MENU ─────────────────────────────────────── */
function toggleMenu() {
  document.getElementById('hamburger').classList.toggle('open');
  document.getElementById('mobile-menu').classList.toggle('open');
  document.body.style.overflow = document.getElementById('mobile-menu').classList.contains('open') ? 'hidden' : '';
}

/* ── SCROLL REVEAL ───────────────────────────────────── */
function observeReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el));
}
document.addEventListener('DOMContentLoaded', () => setTimeout(observeReveal, 100));

/* ── COUNTER ANIMATION ───────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if(current >= target) { current = target; clearInterval(timer); }
      el.textContent = target >= 1000 ? (Math.round(current/1000)*1000).toLocaleString()+'+' : Math.round(current)+'+';
    }, 25);
  });
}

/* ── RENDER TESTIMONIALS ─────────────────────────────── */
function renderTestimonials(containerId) {
  const track = document.getElementById(containerId);
  if(!track) return;
  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testi-card">
      <div class="testi-stars">${'<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'.repeat(t.rating)}</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-author">
        <div class="testi-avatar" style="background:${t.color}">${t.name.split(' ').map(n=>n[0]).join('')}</div>
        <div><div class="testi-name">${t.name}</div><div class="testi-city">${t.city}, Pakistan</div></div>
      </div>
    </div>`).join('');
}
let testiPos = 0;
function scrollTesti(dir) {
  const track = document.querySelector('.testimonials-track');
  if(!track || !track.querySelector('.testi-card')) return;
  const cardW = track.querySelector('.testi-card').offsetWidth + 24;
  testiPos = Math.max(0, Math.min((TESTIMONIALS.length - 2) * cardW, testiPos + dir * cardW));
  track.style.transform = `translateX(-${testiPos}px)`;
  track.style.transition = 'transform .4s cubic-bezier(.4,0,.2,1)';
}

/* ── RENDER FAQ ──────────────────────────────────────── */
function renderFAQ(containerId) {
  const list = document.getElementById(containerId);
  if(!list) return;
  list.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <div class="faq-q" onclick="toggleFAQ(${i})">
        <h4>${f.q}</h4>
        <div class="faq-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></div>
      </div>
      <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
    </div>`).join('');
}
function toggleFAQ(i) {
  const item = document.getElementById('faq-'+i);
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  if(!wasOpen) item.classList.add('open');
}

/* ── PLAN COMPARE ────────────────────────────────────── */
let compareList = [];
function toggleCompare(id, checked, name) {
  if(checked) {
    if(compareList.length >= 3) { alert('You can compare up to 3 plans at a time.'); return; }
    compareList.push({id, name});
  } else {
    compareList = compareList.filter(p => p.id !== id);
  }
  updateCompareBar();
}
function updateCompareBar() {
  const bar = document.getElementById('compare-bar');
  const wrap = document.getElementById('cb-plans');
  if(!bar) return;
  if(compareList.length === 0) { bar.classList.remove('visible'); return; }
  bar.classList.add('visible');
  wrap.innerHTML = compareList.map(p => `<div class="cb-plan">${p.name} <span class="cb-remove" onclick="removeCompare(${p.id})">×</span></div>`).join('');
}
function removeCompare(id) {
  compareList = compareList.filter(p => p.id !== id);
  document.querySelectorAll('.plan-card').forEach(card => {
    if(+card.dataset.id === id) { const cb = card.querySelector('input[type=checkbox]'); if(cb) cb.checked = false; }
  });
  updateCompareBar();
}
function clearCompare() {
  compareList = [];
  document.querySelectorAll('.plan-compare input').forEach(cb => cb.checked = false);
  updateCompareBar();
}
function openCompareModal() {
  const sel = compareList.map(c => PLANS.find(p => p.id === c.id));
  const allFeatures = [...new Set(sel.flatMap(p => p.features))];
  const html = `<div style="overflow-x:auto"><table class="compare-table"><thead><tr><th>Feature</th>${sel.map(p=>`<th>${p.insurer}<br/><span style="font-weight:400;text-transform:none;letter-spacing:0;font-size:.8rem">${p.name.split(' ').slice(0,4).join(' ')}</span></th>`).join('')}</tr></thead><tbody>
    <tr><td><strong>Type</strong></td>${sel.map(p=>`<td>${p.type.includes('comprehensive')?'Comprehensive':'Third Party'}</td>`).join('')}</tr>
    <tr><td><strong>Annual Price</strong></td>${sel.map(p=>`<td><strong>Rs. ${p.price}</strong></td>`).join('')}</tr>
    ${allFeatures.map(f=>`<tr><td>${f}</td>${sel.map(p=>`<td>${p.features.includes(f)?'<span class="check" style="font-size:1.1rem">✓</span>':'<span class="cross" style="font-size:1.1rem">✗</span>'}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`;
  document.getElementById('compare-table-wrap').innerHTML = html;
  document.getElementById('compare-modal').classList.add('open');
}
function closeCompareModal() { document.getElementById('compare-modal').classList.remove('open'); }
