// Hostel Data
const hostels = [
  { id:'H-1', name:'Abhimanyu Bhawan', capacity:228, rooms:76, type:'Triple Seated', floors:3, blocks:'A & B', cctv:30, mine:false,
    overview:['Capacity of 228 students. 76 triple-seated rooms.','Triple-storey building with A & B blocks.','3 LAN connections per room.','Dining hall, common room & green lawns.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards & night watchman.','30 CCTV cameras.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['LED TV, Newspaper, TT Table, Carom, Chess, Wi-Fi.','1 badminton court.','Volleyball ground.','Concrete benches.'],
    phone:'74043-92231', email:'abhimanyubhawan@gmail.com' },
  { id:'H-2', name:'Bhishma Bhawan', capacity:246, rooms:82, type:'Triple/Single', floors:3, blocks:'A & B', cctv:30, mine:false,
    overview:['Capacity 246. 82 triple-seated + 3 single-seated rooms.','Triple-storey, A & B blocks.','3 LAN connections per room.','Dining hall, common room & lawns.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards (3 shifts) & night watchman.','30 CCTV cameras.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['49" LED TV, TT Table, Carom, Chess, Wi-Fi.','2 badminton courts.','Volleyball ground.','5 concrete benches.'],
    phone:'98961-71966', email:'hostel2nit@gmail.com' },
  { id:'H-3', name:'Chakradhar Bhawan', capacity:248, rooms:84, type:'Triple/Single', floors:3, blocks:'A & B', cctv:29, mine:false,
    overview:['Capacity 248. 82 triple + 2 single-seated rooms.','Triple-storey, A & B blocks.','3 LAN connections per room.','Dining hall, common room & lawns.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards (3 shifts) & night watchman.','29 CCTV cameras.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['43" LED TV, TT Table, Carom, Chess, Wi-Fi.','2 badminton courts (1 cemented).','Volleyball ground.','5 concrete benches.'],
    phone:'99919-15145', email:'nithostel3@gmail.com' },
  { id:'H-4', name:'Dronacharya Bhawan', capacity:240, rooms:240, type:'Single Seated', floors:3, blocks:'A, B & C', cctv:null, mine:false,
    overview:['Capacity 240. All single-seated rooms.','Three-storey, A, B & C blocks.','Dining hall, common room & lawns.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards & night watchmen.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['LED TV, Newspaper, Magazine, Carom & Chess.','1 badminton court.','Volleyball court.'],
    phone:'', email:'dronacharyabhawan4nit@gmail.com' },
  { id:'H-5', name:'Eklavya Bhawan', capacity:240, rooms:240, type:'Single Seated', floors:3, blocks:'A, B & C', cctv:null, mine:false,
    overview:['Capacity 240. All single-seated rooms.','Three-storey, A, B & C blocks.','Dining hall, common room & lawns.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards & night watchmen.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['LED TV, Newspaper, TT Table, Carom & Chess.','1 concrete badminton court.','Volleyball ground.','Concrete benches.'],
    phone:'', email:'hostelno.05@gmail.com' },
  { id:'H-6', name:'Fanibhushan Bhawan', capacity:162, rooms:162, type:'Single Seated', floors:3, blocks:'A, B & C', cctv:true, mine:false,
    overview:['Capacity 162. All single-seated rooms.','Three-storey, A, B & C blocks.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards & night watchman.','Mess staff & MTW staff. 1 gardener.'],
    facilities:['LED TV, TT Table, Carom & Chess.','1 badminton court.','Volleyball ground.','Concrete benches.','AC dining hall, geyser, fire extinguisher, water cooler, CCTV.','Washing machines & LAN in rooms.'],
    phone:'7404719500, 9671987198', email:'fanibhushanbhawanh6@gmail.com' },
  { id:'H-7', name:'Girivar Bhawan', capacity:351, rooms:351, type:'Single Seated', floors:4, blocks:'A, B, C & D', cctv:true, mine:true,
    overview:['351 single-seater rooms. Four-story building with blocks A, B, C, D.','Big dining hall, common room, TT room & green lawns.'],
    staff:['1 Supervisor & 1 Asst. Supervisor: 9AM–10PM.','Security guards & night watchman.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['50" LED TV, Newspaper, Magazine, TT Table, Carom & Chess.','1 concrete badminton court.','Volleyball ground.','Concrete benches.','2 parking sheds for bicycles.','CCTV surveillance.','4 washing machines.','Electric geyser per floor (winter).'],
    phone:'', email:'' },
  { id:'H-8', name:'Harihar Bhawan', capacity:350, rooms:350, type:'Single Seated', floors:4, blocks:'A, B, C & D', cctv:null, mine:false,
    overview:['Capacity 350. All single-seated rooms.','Four-storey, A, B, C & D blocks.','Dining hall, common room, 2 TT rooms & lawns.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards & night watchman.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['LED TV, TT Table, Pool Table, Carom & Chess.','2 concrete badminton courts.','Volleyball ground & basketball court.','Concrete benches.','2 parking sheds.'],
    phone:'', email:'h8hariharnitk@gmail.com' },
  { id:'H-9', name:'Indivar Bhawan', capacity:350, rooms:350, type:'Single Seated', floors:4, blocks:'A, B, C & D', cctv:true, mine:false,
    overview:['Capacity 350. All single-seated rooms.','Four-storey, A, B, C & D blocks.','Dining hall, common room, 2 TT rooms & lawns.'],
    staff:['1 Supervisor & 1 Asst. Supervisor: 9AM–10PM.','Security guards & night watchman.','Mess staff, sweepers, 2 gardeners.'],
    facilities:['50" LED TV, Newspaper, Magazine, TT Table, Carom & Chess.','2 concrete badminton courts.','Volleyball ground.','Concrete benches.','2 parking sheds.','CCTV surveillance.','Canteen till 10PM.','4 washing machines.','Geyser per floor (winter).'],
    phone:'', email:'' },
  { id:'H-10', name:'Visvesvaraya Bhawan', capacity:1126, rooms:1067, type:'Mixed', floors:5, blocks:'A & B', cctv:null, mine:false,
    overview:['Capacity 1126. Single:1028, Double:19, Triple:20 rooms.','Five-storey, Block A & B.','2 dining halls, common room, TT room, gymnasium & lawns.'],
    staff:['2 Supervisors & 3 Asst. Supervisors: 9AM–10PM.','Security guards & night watchman.','Mess staff, sweepers per floor, 2 gardeners.'],
    facilities:['LED TV, TT Table, Carom & Chess.','3 concrete badminton courts.','Volleyball ground.','Concrete benches.','Gymnasium.'],
    phone:'', email:'' },
  { id:'H-11', name:'Vivekananda Bhawan', capacity:347, rooms:204, type:'Mixed', floors:6, blocks:'A & B', cctv:null, mine:false,
    overview:['B-Block: 347 students, 204 rooms.','A-Block: 70 family + 30 guest rooms (100 total).','Six-storey with lifts in both blocks.','Dining hall, 3 common rooms & lawns.'],
    staff:['Supervisor & Asst. Supervisor: 9AM–10PM.','Security guards & night watchman.','Mess staff, 5 sweepers, 2 gardeners.'],
    facilities:['AC common rooms with TV, Newspapers, TT, Carom & Chess.','1 badminton court.','Volleyball ground.','Concrete benches.','4 washing machines.','Lifts in both blocks.'],
    phone:'01744-233191', email:'h11@nitkkr.ac.in' }
];

document.addEventListener('DOMContentLoaded', () => {
  setupNav();
  renderCards();
  setupLeaveForm();
  setupLogin();
  setupBackToTop();
  setupHostelModal();
});

// Navbar
function setupNav() {
  const ham = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');

  ham.addEventListener('click', () => {
    ham.classList.toggle('active');
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      ham.classList.remove('active');
      links.classList.remove('open');
    });
  });
}

// Render hostel cards
function renderCards() {
  const grid = document.getElementById('hostelsGrid');

  hostels.forEach(h => {
    const card = document.createElement('div');
    card.className = `hostel-card${h.mine ? ' my-hostel' : ''}`;
    card.onclick = () => openModal(h);

    card.innerHTML = `
      <div class="card-top">
        <span class="card-id">${h.id}</span>
        ${h.mine ? '<span class="my-badge">⭐ My Hostel</span>' : ''}
      </div>
      <h3>${h.name}</h3>
      <p class="card-sub">${h.floors}-Storey • Blocks ${h.blocks}</p>
      <div class="card-tags">
        <span>👥 ${h.capacity}</span>
        <span>🚪 ${h.rooms} Rooms</span>
        <span>🛏️ ${h.type}</span>
        ${h.cctv ? '<span>📹 CCTV</span>' : ''}
      </div>
      ${h.phone || h.email ? `<div class="card-contact">
        ${h.phone ? `📞 ${h.phone}<br>` : ''}
        ${h.email ? `✉️ <a href="mailto:${h.email}">${h.email}</a>` : ''}
      </div>` : ''}
    `;
    grid.appendChild(card);
  });
}

// Modal
function openModal(h) {
  const overlay = document.getElementById('hostelModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="modal-head">
      <h2>${h.name} (${h.id})</h2>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-section">
      <h3>🏠 Overview</h3>
      <ul>${h.overview.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
    <div class="modal-section">
      <h3>👨‍💼 Staff</h3>
      <ul>${h.staff.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
    <div class="modal-section">
      <h3>🎯 Facilities</h3>
      <ul>${h.facilities.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
    ${h.phone || h.email ? `<div class="modal-section">
      <h3>📞 Contact</h3>
      <ul>
        ${h.phone ? `<li>Phone: ${h.phone}</li>` : ''}
        ${h.email ? `<li>Email: <a href="mailto:${h.email}">${h.email}</a></li>` : ''}
      </ul>
    </div>` : ''}
  `;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('hostelModal').classList.remove('active');
  document.body.style.overflow = '';
}

function setupHostelModal() {
  const overlay = document.getElementById('hostelModal');
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
}

// Leave form
function setupLeaveForm() {
  const form = document.getElementById('leaveForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formContent').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');

    setTimeout(() => {
      form.reset();
      document.getElementById('formContent').style.display = '';
      document.getElementById('formSuccess').classList.remove('show');
    }, 3000);
  });
}

// Login
function setupLogin() {
  const modal = document.getElementById('loginModal');
  const btn = document.getElementById('loginBtn');
  const close = document.getElementById('loginClose');
  const bg = document.getElementById('loginBg');
  const form = document.getElementById('loginForm');
  const toggle = document.getElementById('pwdToggle');
  const pwd = document.getElementById('loginPwd');

  btn.addEventListener('click', e => { e.preventDefault(); modal.classList.add('active'); document.body.style.overflow = 'hidden'; });
  close.addEventListener('click', hideLogin);
  bg.addEventListener('click', hideLogin);

  function hideLogin() { modal.classList.remove('active'); document.body.style.overflow = ''; }

  toggle.addEventListener('click', () => {
    pwd.type = pwd.type === 'password' ? 'text' : 'password';
    toggle.textContent = pwd.type === 'password' ? '👁️' : '🙈';
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const b = form.querySelector('.btn-gold');
    b.textContent = 'Signing In...';
    b.disabled = true;
    setTimeout(() => { alert('Login successful!'); hideLogin(); form.reset(); b.textContent = 'Sign In →'; b.disabled = false; }, 1200);
  });
}

// Back to top
function setupBackToTop() {
  const btn = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Close modals with Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    const l = document.getElementById('loginModal');
    if (l && l.classList.contains('active')) {
      l.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});
