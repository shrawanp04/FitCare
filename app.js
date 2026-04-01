const IMGS={weights:['https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1605296867304-46d5465a13f0?w=400&h=300&fit=crop'],cardio:['https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&h=300&fit=crop'],machines:['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1621961458348-f013d219b50c?w=400&h=300&fit=crop'],accessories:['https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1596357395217-80de13130e92?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1526506118085-471d6164e8c4?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1558618666-fcd25c85f1d7?w=400&h=300&fit=crop']};
const GYM_IMGS=['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1526506118085-471d6164e8c4?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1558618666-fcd25c85f1d7?w=400&h=300&fit=crop','https://images.unsplash.com/photo-1570829460005-c840387bb1ca?w=400&h=300&fit=crop'];

const products=[
{id:1,name:"Adjustable Dumbbell Set 25lb",category:"weights",price:149.99,oldPrice:199.99,badge:"SALE",rating:4.8,reviews:234},
{id:2,name:"Olympic Barbell 7ft",category:"weights",price:189.99,oldPrice:null,badge:null,rating:4.9,reviews:156},
{id:3,name:"Kettlebell Set 5-30lb",category:"weights",price:179.99,oldPrice:null,badge:null,rating:4.6,reviews:445},
{id:4,name:"Cast Iron Plates 45lb Pair",category:"weights",price:129.99,oldPrice:159.99,badge:null,rating:4.7,reviews:312},
{id:5,name:"Hex Dumbbell 50lb Pair",category:"weights",price:119.99,oldPrice:null,badge:null,rating:4.5,reviews:198},
{id:6,name:"EZ Curl Bar Chrome",category:"weights",price:69.99,oldPrice:89.99,badge:"SALE",rating:4.6,reviews:267},
{id:7,name:"Rubber Coated Dumbbell 20lb",category:"weights",price:44.99,oldPrice:null,badge:null,rating:4.4,reviews:534},
{id:8,name:"Bowflex SelectTech 552",category:"weights",price:349.99,oldPrice:429.99,badge:"HOT",rating:4.9,reviews:1023},
{id:9,name:"Standard Weight Plate Set",category:"weights",price:199.99,oldPrice:null,badge:null,rating:4.5,reviews:189},
{id:10,name:"Neoprene Dumbbell Set 3-8lb",category:"weights",price:59.99,oldPrice:79.99,badge:null,rating:4.7,reviews:678},
{id:11,name:"Competition Kettlebell 24kg",category:"weights",price:89.99,oldPrice:null,badge:null,rating:4.6,reviews:223},
{id:12,name:"Tricep Bar Chrome",category:"weights",price:54.99,oldPrice:null,badge:null,rating:4.3,reviews:145},
{id:13,name:"Bumper Plate Set Olympic",category:"weights",price:279.99,oldPrice:349.99,badge:null,rating:4.8,reviews:312},
{id:14,name:"Motorized Treadmill Pro",category:"cardio",price:799.99,oldPrice:999.99,badge:"SALE",rating:4.6,reviews:312},
{id:15,name:"Spin Bike Elite",category:"cardio",price:449.99,oldPrice:549.99,badge:"SALE",rating:4.7,reviews:198},
{id:16,name:"Rowing Machine Magnetic",category:"cardio",price:699.99,oldPrice:849.99,badge:"HOT",rating:4.8,reviews:112},
{id:17,name:"Elliptical Cross Trainer",category:"cardio",price:599.99,oldPrice:null,badge:null,rating:4.5,reviews:267},
{id:18,name:"Air Bike Assault Pro",category:"cardio",price:349.99,oldPrice:449.99,badge:null,rating:4.7,reviews:189},
{id:19,name:"Stair Climber Machine",category:"cardio",price:899.99,oldPrice:null,badge:null,rating:4.4,reviews:98},
{id:20,name:"Recumbent Exercise Bike",category:"cardio",price:399.99,oldPrice:499.99,badge:null,rating:4.6,reviews:334},
{id:21,name:"Folding Treadmill Compact",category:"cardio",price:499.99,oldPrice:null,badge:"SALE",rating:4.5,reviews:456},
{id:22,name:"Mini Stepper with Bands",category:"cardio",price:79.99,oldPrice:null,badge:null,rating:4.3,reviews:567},
{id:23,name:"Speed Jump Rope Pro",category:"cardio",price:19.99,oldPrice:29.99,badge:"BEST",rating:4.7,reviews:892},
{id:24,name:"Upright Exercise Bike",category:"cardio",price:329.99,oldPrice:null,badge:null,rating:4.5,reviews:234},
{id:25,name:"Curved Manual Treadmill",category:"cardio",price:1299.99,oldPrice:1499.99,badge:null,rating:4.8,reviews:67},
{id:26,name:"Compact Elliptical Home",category:"cardio",price:449.99,oldPrice:null,badge:null,rating:4.4,reviews:178},
{id:27,name:"Power Rack Cage",category:"machines",price:599.99,oldPrice:749.99,badge:"HOT",rating:4.8,reviews:87},
{id:28,name:"Cable Crossover Machine",category:"machines",price:1299.99,oldPrice:null,badge:null,rating:4.9,reviews:56},
{id:29,name:"Smith Machine Home",category:"machines",price:899.99,oldPrice:1099.99,badge:null,rating:4.7,reviews:123},
{id:30,name:"Lat Pulldown Machine",category:"machines",price:549.99,oldPrice:null,badge:null,rating:4.6,reviews:234},
{id:31,name:"Leg Press 45 Degree",category:"machines",price:799.99,oldPrice:949.99,badge:null,rating:4.8,reviews:167},
{id:32,name:"Chest Press Machine",category:"machines",price:649.99,oldPrice:null,badge:null,rating:4.5,reviews:145},
{id:33,name:"Multi-Station Home Gym",category:"machines",price:1499.99,oldPrice:1799.99,badge:"SALE",rating:4.7,reviews:89},
{id:34,name:"Hack Squat Machine",category:"machines",price:899.99,oldPrice:null,badge:null,rating:4.6,reviews:78},
{id:35,name:"Seated Row Machine",category:"machines",price:579.99,oldPrice:null,badge:null,rating:4.5,reviews:112},
{id:36,name:"Pull-Up Bar Station",category:"machines",price:129.99,oldPrice:159.99,badge:null,rating:4.5,reviews:567},
{id:37,name:"Dip Station Heavy Duty",category:"machines",price:149.99,oldPrice:null,badge:null,rating:4.4,reviews:234},
{id:38,name:"Preacher Curl Bench",category:"machines",price:179.99,oldPrice:null,badge:null,rating:4.3,reviews:156},
{id:39,name:"Yoga Mat Premium 6mm",category:"accessories",price:49.99,oldPrice:null,badge:null,rating:4.9,reviews:1024},
{id:40,name:"Resistance Bands Kit 5pc",category:"accessories",price:29.99,oldPrice:39.99,badge:"BEST",rating:4.7,reviews:892},
{id:41,name:"Foam Roller Set 3pc",category:"accessories",price:24.99,oldPrice:34.99,badge:null,rating:4.4,reviews:789},
{id:42,name:"Weightlifting Belt Leather",category:"accessories",price:59.99,oldPrice:79.99,badge:null,rating:4.6,reviews:345},
{id:43,name:"Gym Gloves Pro Pair",category:"accessories",price:24.99,oldPrice:null,badge:null,rating:4.5,reviews:678},
{id:44,name:"Ab Roller Wheel Pro",category:"accessories",price:19.99,oldPrice:null,badge:null,rating:4.3,reviews:456},
{id:45,name:"Battle Rope 30ft",category:"accessories",price:49.99,oldPrice:69.99,badge:"SALE",rating:4.6,reviews:234},
{id:46,name:"Agility Ladder 12 Rung",category:"accessories",price:22.99,oldPrice:null,badge:null,rating:4.4,reviews:345},
{id:47,name:"Boxing Hand Wraps Pair",category:"accessories",price:14.99,oldPrice:null,badge:null,rating:4.5,reviews:567},
{id:48,name:"Massage Gun Percussive",category:"accessories",price:129.99,oldPrice:179.99,badge:"HOT",rating:4.8,reviews:432},
{id:49,name:"Chalk Bag with Chalk",category:"accessories",price:12.99,oldPrice:null,badge:null,rating:4.2,reviews:234},
{id:50,name:"Workout Timer Clock",category:"accessories",price:39.99,oldPrice:null,badge:null,rating:4.4,reviews:178}
];
products.forEach(p=>{const i=IMGS[p.category];p.img=i[(p.id-1)%i.length];});

const gyms=[
{name:"FitZone Health Club",address:"123 Main Street, Downtown",distance:"0.5 km",amenities:["Weights","Cardio","Pool","Sauna"]},
{name:"Iron Paradise Gym",address:"456 Oak Avenue, Westside",distance:"1.2 km",amenities:["Weights","CrossFit","Boxing"]},
{name:"Yoga & Zen Studio",address:"789 Peace Lane, Midtown",distance:"1.8 km",amenities:["Yoga","Pilates","Meditation"]},
{name:"PowerLift Arena",address:"321 Strong Blvd, Eastside",distance:"2.3 km",amenities:["Powerlifting","Olympic Lifting"]},
{name:"CardioMax Center",address:"555 Run Way, Northside",distance:"3.1 km",amenities:["Treadmills","Cycling","HIIT"]},
{name:"Elite Sports Complex",address:"900 Champion Dr, Suburbs",distance:"4.5 km",amenities:["Pool","Tennis","Gym","Spa"]},
{name:"Gold's Fitness Hub",address:"112 Victory St, Central",distance:"0.8 km",amenities:["Weights","Machines","Sauna"]},
{name:"CrossFit Box 360",address:"234 Warrior Ave, Westend",distance:"1.5 km",amenities:["CrossFit","HIIT","Coaching"]},
{name:"Planet Fitness Express",address:"345 Health Rd, Southside",distance:"2.0 km",amenities:["Cardio","Weights","Classes"]},
{name:"Anytime Fitness 24/7",address:"567 Active Blvd, Midtown",distance:"2.7 km",amenities:["24/7 Access","Weights","Cardio"]},
{name:"The Pump House",address:"678 Muscle St, Downtown",distance:"0.3 km",amenities:["Weights","Powerlifting","Coaching"]},
{name:"ZenFit Wellness",address:"890 Calm Dr, Riverside",distance:"3.4 km",amenities:["Yoga","Pilates","Pool"]},
{name:"Urban Athletic Club",address:"101 Metro Ave, City Center",distance:"1.1 km",amenities:["Weights","Boxing","Sauna"]},
{name:"Summit Fitness",address:"202 Peak Rd, Hillside",distance:"5.2 km",amenities:["CrossFit","HIIT","Outdoor"]},
{name:"Flex Factory Gym",address:"303 Iron Ln, Industrial",distance:"2.8 km",amenities:["Bodybuilding","Weights","Posing"]},
{name:"Aqua Fitness Center",address:"404 Lake Rd, Waterfront",distance:"3.9 km",amenities:["Pool","Aqua Aerobics","Spa"]},
{name:"Speed & Agility Lab",address:"505 Sprint Ave, Sportstown",distance:"4.1 km",amenities:["Track","Agility","Coaching"]},
{name:"Body & Mind Studio",address:"606 Harmony St, Uptown",distance:"1.6 km",amenities:["Yoga","Meditation","Pilates"]},
{name:"Titan Strength Gym",address:"707 Hercules Blvd, Eastend",distance:"3.2 km",amenities:["Powerlifting","Strongman"]},
{name:"FitLife 365",address:"808 Wellness Way, Suburbia",distance:"5.8 km",amenities:["Cardio","Weights","Pool","Classes"]},
{name:"Beast Mode Training",address:"909 Grind Rd, Downtown",distance:"0.9 km",amenities:["HIIT","CrossFit","Boxing"]},
{name:"CorePower Studio",address:"111 Balance Ave, Midtown",distance:"1.3 km",amenities:["Pilates","Barre","Yoga"]},
{name:"Olympic Training Center",address:"222 Gold Medal Dr, Eastside",distance:"6.1 km",amenities:["Olympic Lifting","Track","Pool"]},
{name:"Sweat Studio",address:"333 Heat Ln, Westside",distance:"2.1 km",amenities:["HIIT","Spin","Boxing"]},
{name:"Muscle Beach Gym",address:"444 Shore Rd, Beachside",distance:"7.3 km",amenities:["Outdoor","Weights","Calisthenics"]},
{name:"Vitality Wellness Hub",address:"555 Life Blvd, Central",distance:"1.7 km",amenities:["Yoga","Nutrition","Spa"]},
{name:"Knockout Boxing Club",address:"666 Ring Rd, Downtown",distance:"0.6 km",amenities:["Boxing","MMA","Kickboxing"]},
{name:"Peak Performance Gym",address:"777 Summit Ave, Hillcrest",distance:"4.8 km",amenities:["Weights","Coaching","Recovery"]},
{name:"Gravity Fitness",address:"888 Float St, Arts District",distance:"2.4 km",amenities:["Aerial","Yoga","Dance"]},
{name:"StrongHold Gym",address:"999 Fort Blvd, Northend",distance:"3.6 km",amenities:["Powerlifting","Strongman","Weights"]},
{name:"Cycle Studio Pro",address:"110 Spin Ave, Midtown",distance:"1.4 km",amenities:["Spin","Cycling","HIIT"]},
{name:"Motion Fitness Club",address:"220 Move Rd, Westside",distance:"2.9 km",amenities:["Cardio","Dance","Zumba"]},
{name:"The Training Ground",address:"330 Drill St, Military Row",distance:"3.3 km",amenities:["Boot Camp","Obstacle","HIIT"]},
{name:"Harmony Yoga Center",address:"440 Serenity Ln, Riverside",distance:"4.0 km",amenities:["Yoga","Meditation","Breathwork"]},
{name:"PowerZone Athletics",address:"550 Thunder Rd, Eastside",distance:"2.6 km",amenities:["Weights","CrossFit","Agility"]},
{name:"FreshFit Studio",address:"660 Green Ave, Parkside",distance:"3.7 km",amenities:["Pilates","Barre","TRX"]},
{name:"Champion's Arena",address:"770 Trophy Blvd, Sportstown",distance:"5.5 km",amenities:["MMA","Wrestling","Boxing"]},
{name:"Sunset Fitness Club",address:"880 Horizon Dr, Westend",distance:"6.2 km",amenities:["Pool","Weights","Tennis"]},
{name:"Metro Gym Downtown",address:"990 Urban St, City Center",distance:"0.4 km",amenities:["Weights","Cardio","Sauna"]},
{name:"Alpine Fitness",address:"121 Mountain Rd, Heights",distance:"7.1 km",amenities:["Climbing","Weights","Yoga"]},
{name:"Endurance Lab",address:"232 Marathon Ave, Eastside",distance:"3.0 km",amenities:["Running","Cycling","Triathlon"]},
{name:"Iron Will Training",address:"343 Grit St, Industrial",distance:"2.2 km",amenities:["Powerlifting","Coaching","Recovery"]},
{name:"Bliss Yoga Retreat",address:"454 Tranquil Ln, Suburbs",distance:"8.4 km",amenities:["Yoga","Spa","Meditation"]},
{name:"Rogue Fitness Center",address:"565 Rebel Rd, Westside",distance:"1.9 km",amenities:["CrossFit","Weights","HIIT"]},
{name:"FireFit Bootcamp",address:"676 Blaze Ave, Northside",distance:"4.3 km",amenities:["Boot Camp","HIIT","Outdoor"]},
{name:"AquaSplash Sports",address:"787 Dive Dr, Waterfront",distance:"5.0 km",amenities:["Pool","Water Polo","Diving"]},
{name:"FlexAppeal Gym",address:"898 Tone St, Downtown",distance:"0.7 km",amenities:["Weights","Machines","Classes"]},
{name:"Warrior Fit Studio",address:"109 Battle Blvd, Eastend",distance:"3.5 km",amenities:["MMA","Kickboxing","Strength"]},
{name:"Pulse Athletic Club",address:"210 Heartbeat Ln, Central",distance:"1.0 km",amenities:["Cardio","Spin","Yoga"]},
{name:"Elevation Fitness",address:"320 Ascent Rd, Hillside",distance:"6.7 km",amenities:["Climbing","CrossFit","Outdoor"]}
];
gyms.forEach((g,i)=>g.img=GYM_IMGS[i%GYM_IMGS.length]);

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('fitcare_cart') || '[]');
let currentUser = JSON.parse(localStorage.getItem('fitcare_user') || 'null');
let orders = JSON.parse(localStorage.getItem('fitcare_orders') || '[]');
let activeFilter = 'all';

const INR = v => '₹' + Math.round(v * 83).toLocaleString('en-IN');
function getDesc(p) {
  const d = {weights:'Premium weight training equipment crafted with commercial-grade steel and ergonomic grips. Built for durability, comfort, and maximum performance in home or gym settings.',cardio:'Professional cardiovascular equipment engineered for effective calorie-burning workouts. Features smooth, quiet operation with advanced progress tracking for all fitness levels.',machines:'Commercial-grade gym machine designed for targeted muscle isolation and compound movements. Features adjustable resistance, smooth biomechanical motion, and premium upholstery.',accessories:'Essential fitness accessory made with high-quality materials for lasting durability. Designed to enhance workout performance, improve recovery, and support your fitness journey.'};
  return d[p.category] || '';
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(); renderGyms(); renderOrders();
  updateCartCount(); updateAuthUI(); bindEvents();
});

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const filtered = activeFilter === 'all' ? products : products.filter(p => p.category === activeFilter);
  grid.innerHTML = filtered.length ? filtered.map(p => `
    <div class="product-card" onclick="showProduct(${p.id})" style="cursor:pointer">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.innerHTML+='<span style=\\'font-size:3rem\\'>🏋️</span>'">
      </div>
      <div class="product-info">
        <div class="category">${p.category.charAt(0).toUpperCase()+p.category.slice(1)}</div>
        <h3>${p.name}</h3>
        <div class="product-rating">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))} <span style="color:var(--text-dim)">(${p.reviews})</span></div>
        <div class="product-price">
          <span class="current">${INR(p.price)}</span>
          ${p.oldPrice ? `<span class="old">${INR(p.oldPrice)}</span>` : ''}
        </div>
        <button class="btn-cart" onclick="event.stopPropagation();addToCart(${p.id})">🛒 Add to Cart</button>
      </div>
    </div>`).join('') : '<p style="color:var(--text-dim);grid-column:1/-1;text-align:center;padding:40px;">No products found.</p>';
}

// ===== RENDER GYMS =====
function renderGymCards(list) {
  return list.length ? list.map(g => `
    <div class="gym-card">
      <img src="${g.img}" alt="${g.name}" loading="lazy" onerror="this.style.display='none'">
      <h3>${g.name}</h3>
      <div class="gym-address">📍 ${g.address}</div>
      <div class="gym-distance">📏 ${g.distance} away</div>
      <div class="gym-amenities">${g.amenities.map(a=>`<span class="gym-tag">${a}</span>`).join('')}</div>
    </div>`).join('') : '<p style="color:var(--text-dim);grid-column:1/-1;text-align:center;padding:40px;">No gyms found.</p>';
}
function renderGyms() { document.getElementById('gymGrid').innerHTML = renderGymCards(gyms); }
function filterGyms(q) {
  q = q.toLowerCase();
  const f = q ? gyms.filter(g => g.name.toLowerCase().includes(q) || g.address.toLowerCase().includes(q) || g.amenities.some(a=>a.toLowerCase().includes(q))) : gyms;
  document.getElementById('gymGrid').innerHTML = renderGymCards(f);
}

// ===== CATEGORY FILTER (FIXED) =====
function setFilter(cat) {
  activeFilter = cat;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  document.querySelectorAll('.cat-card').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
  renderProducts();
}

// ===== CART =====
function addToCart(id) {
  const p = products.find(x => x.id === id);
  const e = cart.find(x => x.id === id);
  if (e) e.qty++; else cart.push({...p, qty:1});
  saveCart(); updateCartCount(); showToast(`${p.name} added to cart!`);
}
function removeFromCart(id) { cart=cart.filter(c=>c.id!==id); saveCart(); updateCartCount(); renderCartSidebar(); }
function updateQty(id, d) { const i=cart.find(c=>c.id===id); if(i){i.qty=Math.max(1,i.qty+d); saveCart(); renderCartSidebar();} }
function saveCart() { localStorage.setItem('fitcare_cart', JSON.stringify(cart)); }
function getCartTotal() { return cart.reduce((s,c) => s+c.price*c.qty, 0); }
function updateCartCount() {
  const n = cart.reduce((s,c)=>s+c.qty,0);
  document.querySelectorAll('.cart-count').forEach(el=>{el.textContent=n;el.style.display=n?'flex':'none';});
}
function renderCartSidebar() {
  const items = document.getElementById('cartItems');
  if (!cart.length) {
    items.innerHTML='<div class="cart-empty"><div class="empty-icon">🛒</div><p>Your cart is empty</p></div>';
    document.getElementById('cartFooter').style.display='none'; return;
  }
  document.getElementById('cartFooter').style.display='block';
  items.innerHTML = cart.map(c=>`
    <div class="cart-item">
      <div class="cart-item-icon"><img src="${c.img}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px"></div>
      <div class="cart-item-details">
        <h4>${c.name}</h4>
        <div class="cart-item-price">${INR(c.price*c.qty)}</div>
        <div class="cart-qty"><button onclick="updateQty(${c.id},-1)">−</button><span>${c.qty}</span><button onclick="updateQty(${c.id},1)">+</button></div>
        <button class="cart-remove" onclick="removeFromCart(${c.id})">✕ Remove</button>
      </div>
    </div>`).join('');
  document.getElementById('cartTotal').textContent = INR(getCartTotal());
}
function openCart() { renderCartSidebar(); document.getElementById('cartSidebar').classList.add('open'); document.getElementById('cartBackdrop').classList.add('open'); }
function closeCart() { document.getElementById('cartSidebar').classList.remove('open'); document.getElementById('cartBackdrop').classList.remove('open'); }

// ===== AUTH =====
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
function handleLogin(e) {
  e.preventDefault();
  const email=document.getElementById('loginEmail').value, pass=document.getElementById('loginPass').value;
  if(!email||!pass) return showToast('Please fill all fields',true);
  currentUser={name:email.split('@')[0],email};
  localStorage.setItem('fitcare_user',JSON.stringify(currentUser));
  updateAuthUI(); closeModal('loginModal'); showToast(`Welcome back, ${currentUser.name}!`); renderOrders(); e.target.reset();
}
function handleSignup(e) {
  e.preventDefault();
  const name=document.getElementById('signupName').value,email=document.getElementById('signupEmail').value,pass=document.getElementById('signupPass').value;
  if(!name||!email||!pass) return showToast('Please fill all fields',true);
  currentUser={name,email};
  localStorage.setItem('fitcare_user',JSON.stringify(currentUser));
  updateAuthUI(); closeModal('signupModal'); showToast(`Welcome to FitCare, ${name}!`); renderOrders(); e.target.reset();
}
function logout() { currentUser=null; localStorage.removeItem('fitcare_user'); updateAuthUI(); renderOrders(); showToast('Logged out'); }
function updateAuthUI() {
  const lb=document.getElementById('loginBtnNav'), ub=document.getElementById('userBar');
  if(currentUser) { lb.style.display='none'; ub.style.display='flex'; ub.querySelector('.username').textContent=currentUser.name; ub.querySelector('.avatar').textContent=currentUser.name.charAt(0).toUpperCase(); }
  else { lb.style.display='block'; ub.style.display='none'; }
}

// ===== CHECKOUT =====
function openCheckout() {
  if(!cart.length) return showToast('Cart is empty',true);
  if(!currentUser){closeCart();openModal('loginModal');return showToast('Please login first',true);}
  closeCart();
  document.getElementById('orderSummary').innerHTML = `<h4>Order Summary</h4>`+
    cart.map(c=>`<div class="order-line"><span>${c.name} × ${c.qty}</span><span>${INR(c.price*c.qty)}</span></div>`).join('')+
    `<div class="order-line total"><span>Total</span><span>${INR(getCartTotal())}</span></div>`;
  openModal('checkoutModal');
}
function handleCheckout(e) {
  e.preventDefault();
  const statuses=['Processing','Shipped','Out for Delivery','Delivered'];
  const order = {
    id: 'ORD-'+Date.now().toString(36).toUpperCase(),
    userEmail: currentUser.email,
    items: cart.map(c=>({name:c.name,qty:c.qty,price:c.price,img:c.img})),
    total: getCartTotal(),
    date: new Date().toLocaleDateString('en-IN',{year:'numeric',month:'short',day:'numeric'}),
    status: statuses[0],
    statusIndex: 0
  };
  orders.unshift(order);
  localStorage.setItem('fitcare_orders',JSON.stringify(orders));
  cart=[]; saveCart(); updateCartCount(); closeModal('checkoutModal');
  renderOrders(); showToast('🎉 Order placed! Track it in Order Tracking.');
  e.target.reset();
  // Simulate status updates
  simulateOrderProgress(order.id);
}

function simulateOrderProgress(orderId) {
  const statuses=['Processing','Shipped','Out for Delivery','Delivered'];
  let step=1;
  const interval = setInterval(()=>{
    const o = orders.find(x=>x.id===orderId);
    if(!o||step>=statuses.length){clearInterval(interval);return;}
    o.status=statuses[step]; o.statusIndex=step;
    localStorage.setItem('fitcare_orders',JSON.stringify(orders));
    renderOrders(); step++;
  }, 15000); // updates every 15 seconds for demo
}

// ===== ORDER TRACKING =====
function renderOrders() {
  const container = document.getElementById('ordersContainer');
  if(!container) return;
  if(!currentUser) {
    container.innerHTML='<div class="cart-empty" style="padding:40px"><div class="empty-icon">🔒</div><p>Please <a href="#" onclick="openModal(\'loginModal\');return false" style="color:var(--accent);font-weight:600">login</a> to view your orders</p></div>';
    return;
  }
  const userOrders = orders.filter(o => o.userEmail === currentUser.email);
  if(!userOrders.length) {
    container.innerHTML='<div class="cart-empty" style="padding:40px"><div class="empty-icon">📦</div><p>No orders yet. Start shopping!</p></div>';
    return;
  }
  const statusColors={Processing:'#ffd740',Shipped:'#00e5ff','Out for Delivery':'#7c4dff',Delivered:'#00e676'};
  container.innerHTML = userOrders.map(o=>`
    <div class="order-card">
      <div class="order-header">
        <div><span class="order-id">${o.id}</span><span class="order-date">${o.date}</span></div>
        <span class="order-status" style="background:${statusColors[o.status]||'#888'}20;color:${statusColors[o.status]||'#888'};border:1px solid ${statusColors[o.status]||'#888'}40">${o.status}</span>
      </div>
      <div class="order-progress">
        <div class="progress-bar"><div class="progress-fill" style="width:${((o.statusIndex||0)+1)*25}%"></div></div>
        <div class="progress-labels">
          ${['Processing','Shipped','Out for Delivery','Delivered'].map((s,i)=>`<span class="${i<=o.statusIndex?'done':''}">${s}</span>`).join('')}
        </div>
      </div>
      <div class="order-items-preview">${o.items.map(i=>`<div class="order-item-mini"><img src="${i.img}" alt="${i.name}" onerror="this.style.display='none'"><span>${i.name} × ${i.qty}</span></div>`).join('')}</div>
      <div class="order-footer"><div class="order-total-line">Total: <strong>${INR(o.total)}</strong></div>${o.status!=='Delivered'&&o.status!=='Cancelled'?`<button class="btn-cancel-order" onclick="cancelOrder('${o.id}')">✕ Cancel Order</button>`:o.status==='Cancelled'?'<span class="cancelled-tag">Cancelled</span>':''}</div>
    </div>`).join('');
}

// ===== TOAST =====
function showToast(msg, isErr) {
  const t=document.getElementById('toast');
  t.querySelector('.toast-icon').textContent=isErr?'⚠️':'✅';
  t.querySelector('.toast-msg').textContent=msg;
  t.style.borderColor=isErr?'var(--accent2)':'var(--success)';
  t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000);
}

// ===== EVENTS =====
function bindEvents() {
  document.querySelectorAll('.modal-overlay').forEach(el=>{el.addEventListener('click',e=>{if(e.target===el)closeModal(el.id);});});
  document.getElementById('cartBackdrop').addEventListener('click',closeCart);
  document.querySelectorAll('.nav-links a').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'});});});
  document.getElementById('gymSearch').addEventListener('input',e=>filterGyms(e.target.value));
}

// ===== CANCEL ORDER =====
function cancelOrder(orderId) {
  if (confirm('Are you sure you want to cancel this order?')) {
    orders = orders.filter(o => o.id !== orderId);
    localStorage.setItem('fitcare_orders', JSON.stringify(orders));
    renderOrders();
    showToast('Order ' + orderId + ' has been cancelled and removed.');
  }
}

// ===== PRODUCT DETAIL =====
function showProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  document.getElementById('pdImg').src = p.img;
  document.getElementById('pdImg').alt = p.name;
  document.getElementById('pdCat').textContent = p.category.charAt(0).toUpperCase() + p.category.slice(1);
  document.getElementById('pdName').textContent = p.name;
  document.getElementById('pdRating').innerHTML = '★'.repeat(Math.floor(p.rating)) + '☆'.repeat(5-Math.floor(p.rating)) + ` <span style="color:var(--text-dim)">(${p.reviews} reviews)</span>`;
  document.getElementById('pdPrice').innerHTML = `${INR(p.price)}${p.oldPrice ? ` <span class="old">${INR(p.oldPrice)}</span>` : ''}`;
  document.getElementById('pdDesc').textContent = getDesc(p);
  document.getElementById('pdCartBtn').onclick = () => { addToCart(p.id); closeModal('productModal'); };
  openModal('productModal');
}
