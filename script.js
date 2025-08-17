// ====== Helpers for localStorage ======
const storage = {
  get(key, fallback){
    try{ return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch{ return fallback; }
  },
  set(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
};

// ====== Navigation (mobile) ======
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

if(navToggle){
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // close menu on link click
  mainNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ====== Cart ======
const CART_KEY = 'imporex_cart';
const COUNT_KEY = 'imporex_cart_count';
const cartCountEl = document.querySelector('.cart-count');
const cartItemsEl = document.querySelector('.cart-items');
const cartEmptyEl = document.querySelector('.cart-empty');
const cartTotalEl = document.querySelector('.cart-total');
const cartActionsEl = document.querySelector('.cart-actions');
const totalValueEl = document.querySelector('.total-value');

function renderCart(){
  const items = storage.get(CART_KEY, []);
  const count = items.reduce((a,b)=> a + b.qty, 0);
  const total = items.reduce((a,b)=> a + b.price * b.qty, 0);

  cartCountEl.textContent = count;
  storage.set(COUNT_KEY, count);

  if(items.length === 0){
    cartEmptyEl.style.display = '';
    cartItemsEl.hidden = true;
    cartTotalEl.hidden = true;
    cartActionsEl.hidden = true;
    cartItemsEl.innerHTML = '';
    totalValueEl.textContent = '0';
    return;
  }

  cartEmptyEl.style.display = 'none';
  cartItemsEl.hidden = false;
  cartTotalEl.hidden = false;
  cartActionsEl.hidden = false;

  cartItemsEl.innerHTML = items.map(it => `
    <li class="cart-item" data-id="${it.id}">
      <span>${it.name} × ${it.qty}</span>
      <span>${(it.price * it.qty).toFixed(2)} TND</span>
      <button class="btn outline remove-item" aria-label="Supprimer ${it.name}">✕</button>
    </li>
  `).join('');

  totalValueEl.textContent = total.toFixed(2);
}

function addToCart(product){
  const items = storage.get(CART_KEY, []);
  const existing = items.find(i => i.id === product.id);
  if(existing){ existing.qty += 1; }
  else{ items.push({...product, qty: 1}); }
  storage.set(CART_KEY, items);
  toast(`${product.name} ajouté au panier`);
  renderCart();
}

function removeFromCart(id){
  let items = storage.get(CART_KEY, []);
  items = items.filter(i => i.id !== id);
  storage.set(CART_KEY, items);
  renderCart();
}

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.add-to-cart');
  if(addBtn){
    const card = addBtn.closest('.card');
    const product = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: parseFloat(card.dataset.price)
    };
    addToCart(product);
  }

  const removeBtn = e.target.closest('.remove-item');
  if(removeBtn){
    const id = removeBtn.closest('.cart-item').dataset.id;
    removeFromCart(id);
  }

  if(e.target.closest('.clear-cart')){
    storage.set(CART_KEY, []);
    renderCart();
  }
});

// Init cart on load
renderCart();

// ====== Contact form validation + WhatsApp link ======
const form = document.getElementById('contact-form');
const whatsappLink = document.getElementById('whatsapp-link');

function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(input, message){
  const row = input.closest('.form-row');
  row.querySelector('.error').textContent = message || '';
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

['name','email','message'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => {
    if(id === 'email' && el.value && !validateEmail(el.value)){
      setError(el, 'Email invalide');
    } else if(!el.value.trim()){
      setError(el, 'Champ requis');
    } else {
      setError(el, '');
    }
    updateWhatsApp();
  });
});

function updateWhatsApp(){
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const text = encodeURIComponent(`Bonjour Imporex,%0A%0ANom: ${name || '-'}%0AEmail: ${email || '-'}%0AMessage: ${message || '-'}`);
  // WhatsApp business number can be replaced if needed
  whatsappLink.href = `https://wa.me/21655066688?text=${text}`;
}
updateWhatsApp();

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  let ok = true;
  if(!name.value.trim()){ setError(name, 'Champ requis'); ok = false; }
  if(!message.value.trim()){ setError(message, 'Champ requis'); ok = false; }
  if(!validateEmail(email.value)){ setError(email, 'Email invalide'); ok = false; }

  if(ok){
    toast('Merci ! Votre message a été envoyé.');
    form.reset();
    updateWhatsApp();
  }
});

// ====== Back to top ======
const backTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if(window.scrollY > 600) backTop.classList.add('show'); else backTop.classList.remove('show');
});
backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// ====== Toast ======
const toastEl = document.getElementById('toast');
let toastTimer;
function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toastEl.classList.remove('show'), 2200);
}
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };
  try {
    const response = await fetch('api/sendContact.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    const result = await response.json();
    alert(result.message);
    
  } catch (error) {
    console.error('Error:', error);
  }
});
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  try {
    const response = await fetch('api/sendContact.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    alert(result.message);
    
  } catch (error) {
    console.error('Error:', error);
  }
});
$hashedPassword = password_hash($password, PASSWORD_BCRYPT);
header("Access-Control-Allow-Origin: http://votredomaine.com");
   $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
   $stmt->execute([$email]);
   