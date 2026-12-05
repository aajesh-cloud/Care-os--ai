// ═══════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════
const DATA = {
  copilot: [],
  doctors: [
    { id:1, name:"Dr. Petra Winsburry", specialty:"General Medicine", status:"Available", hours:"09:00–12:00 PM", patients:150, appointments:320, phone:"+1 555-234-5678", email:"petra.wins@careos.ai", avatar:"PW", about:"Dr. Winsburry is a board-certified general practitioner with 14 years of experience in preventive medicine and chronic disease management." },
    { id:2, name:"Dr. Ameena Karim", specialty:"Orthopedics", status:"Unavailable", hours:"10:00–02:00 PM", patients:98, appointments:210, avatar:"AK", phone:"+1 555-234-5679", email:"a.karim@careos.ai", about:"Specialist in musculoskeletal disorders with expertise in joint replacement and sports medicine rehabilitation." },
    { id:3, name:"Dr. Olivia Martinez", specialty:"Cardiology", status:"Available", hours:"10:00–01:00 PM", patients:134, appointments:287, avatar:"OM", phone:"+1 555-234-5680", email:"o.martinez@careos.ai", about:"Interventional cardiologist with a focus on heart failure management, echocardiography, and cardiac catherization." },
    { id:4, name:"Dr. Damian Sanchez", specialty:"Pediatrics", status:"Available", hours:"11:00–02:00 PM", patients:201, appointments:445, avatar:"DS", phone:"+1 555-234-5681", email:"d.sanchez@careos.ai", about:"Dedicated pediatrician with 10 years of experience in childhood development, vaccinations, and pediatric emergency care." },
    { id:5, name:"Dr. Chloe Harrington", specialty:"Dermatology", status:"Unavailable", hours:"09:00–01:00 PM", patients:89, appointments:176, avatar:"CH", phone:"+1 555-234-5682", email:"c.harrington@careos.ai", about:"Dermatologist specializing in acne, eczema, psoriasis, and skin cancer screening procedures." },
    { id:6, name:"Dr. Emily Smith", specialty:"General Medicine", status:"Available", hours:"08:00–12:00 PM", patients:112, appointments:234, avatar:"ES", phone:"+1 555-234-5683", email:"e.smith@careos.ai", about:"Family medicine physician committed to holistic patient care and preventive health strategies for all ages." },
    { id:7, name:"Dr. Samuel Thompson", specialty:"Cardiology", status:"Available", hours:"01:00–05:00 PM", patients:145, appointments:312, avatar:"ST", phone:"+1 555-234-5684", email:"s.thompson@careos.ai", about:"Cardiologist specializing in arrhythmia management, pacemaker implantation, and cardiac rehabilitation programs." },
    { id:8, name:"Dr. Sarah Johnson", specialty:"Pediatrics", status:"Available", hours:"09:00–01:00 PM", patients:178, appointments:389, avatar:"SJ", phone:"+1 555-234-5685", email:"s.johnson@careos.ai", about:"Experienced pediatrician focused on neonatal care, developmental pediatrics, and childhood nutrition." }
  ],
  patients: [
    { id:301, name:"Caren G. Simpson", dob:"1989-06-15", gender:"Female", age:35, occupation:"Software Engineer", insurance:"HealthPlus", phone:"+1 555-123-4567", email:"caren.simpson@example.com", address:"123 Maple Street, Springfield, IL, USA", emergency:"John Simpson — Brother +1 555-234-5678", status:"Active", membership:"Blue Member", height:"5 ft 1.5 in", weight:"140 lbs", bmi:26.5, heartRate:72, bp:"120/80 mmHg", sugar:90, cholesterol:180, respiratory:16, hemoglobin:14, allergies:["Penicillin","Latex","Shellfish"], conditions:["Hypertension","Asthma","Hypothyroidism"], meds:["Lisinopril","Albuterol Inhaler","Levothyroxine"], notes:[{date:"Jun 8, 2027",title:"Asthma",text:"Ensure the patient always carries an inhaler and avoids allergy triggers."},{date:"Apr 9, 2028",title:"Hypertension",text:"Advise the patient to engage in light exercise and monitor blood pressure weekly."},{date:"Oct 10, 2027",title:"Type 2 Diabetes",text:"Patient needs to monitor blood sugar levels regularly & follow the recommended diet."}] },
    { id:302, name:"Edgar Warrow", dob:"1975-03-22", gender:"Male", age:49, occupation:"Teacher", insurance:"MedCare", phone:"+1 555-234-5679", email:"edgar.warrow@example.com", address:"456 Oak Ave, Chicago, IL, USA", emergency:"Mary Warrow — Wife +1 555-345-6789", status:"Active", membership:"Silver Member", height:"5 ft 11 in", weight:"185 lbs", bmi:25.8, heartRate:68, bp:"130/85 mmHg", sugar:105, cholesterol:210, respiratory:18, hemoglobin:15.2, allergies:["Aspirin"], conditions:["Cardiac Arrhythmia"], meds:["Metoprolol","Warfarin"], notes:[{date:"Mar 5, 2028",title:"Cardiac Consultation",text:"Patient requires monthly ECG monitoring and strict medication adherence."}] },
    { id:303, name:"Ocean Jane Lupre", dob:"2015-09-10", gender:"Female", age:9, occupation:"Student", insurance:"KidsCare", phone:"+1 555-345-6780", email:"lupre.family@example.com", address:"789 Pine Rd, Oak Park, IL, USA", emergency:"Sam Lupre — Father +1 555-456-7890", status:"Active", membership:"Bronze Member", height:"4 ft 2 in", weight:"65 lbs", bmi:16.1, heartRate:88, bp:"95/60 mmHg", sugar:82, cholesterol:140, respiratory:22, hemoglobin:12.8, allergies:["Peanuts","Dairy"], conditions:["Asthma"], meds:["Montelukast"], notes:[{date:"Jul 15, 2028",title:"Pediatric Check-Up",text:"Growth is on track. Continue current asthma management plan."}] },
    { id:304, name:"Shane Riddick", dob:"1990-12-05", gender:"Male", age:33, occupation:"Architect", insurance:"BlueCross", phone:"+1 555-456-7891", email:"sridddick@example.com", address:"321 Elm St, Evanston, IL, USA", emergency:"Lisa Riddick — Wife +1 555-567-8901", status:"Inactive", membership:"Gold Member", height:"6 ft 1 in", weight:"195 lbs", bmi:25.7, heartRate:74, bp:"118/78 mmHg", sugar:95, cholesterol:165, respiratory:16, hemoglobin:14.5, allergies:["Sulfa"], conditions:["Skin Allergy","Eczema"], meds:["Hydrocortisone Cream","Cetirizine"], notes:[{date:"Jun 20, 2028",title:"Skin Allergy",text:"Avoid known allergens. Apply prescribed cream twice daily."}] },
    { id:305, name:"Queen Lawnston", dob:"1965-07-30", gender:"Female", age:63, occupation:"Retired", insurance:"Medicare", phone:"+1 555-567-8902", email:"q.lawnston@example.com", address:"654 Birch Blvd, Naperville, IL, USA", emergency:"Robert Lawnston — Son +1 555-678-9012", status:"Active", membership:"Platinum Member", height:"5 ft 4 in", weight:"155 lbs", bmi:26.6, heartRate:76, bp:"140/90 mmHg", sugar:118, cholesterol:225, respiratory:17, hemoglobin:13.1, allergies:["Iodine","Codeine"], conditions:["Hypertension","Type 2 Diabetes","Arthritis"], meds:["Metformin","Amlodipine","Ibuprofen"], notes:[{date:"May 12, 2028",title:"Follow-Up Visit",text:"Blood pressure remains elevated. Increase medication dose as discussed."}] }
  ],
  appointments: [
    { id:1, patient:"Caren G. Simpson", date:"20 July 2028", time:"09:00 AM", doctor:"Dr. Petra Winsburry", treatment:"Routine Check-Up", status:"Confirmed" },
    { id:2, patient:"Edgar Warrow", date:"20 July 2028", time:"10:30 AM", doctor:"Dr. Olivia Martinez", treatment:"Cardiac Consultation", status:"Confirmed" },
    { id:3, patient:"Ocean Jane Lupre", date:"20 July 2028", time:"11:00 AM", doctor:"Dr. Damian Sanchez", treatment:"Pediatric Check-Up", status:"Pending" },
    { id:4, patient:"Shane Riddick", date:"20 July 2028", time:"01:00 PM", doctor:"Dr. Chloe Harrington", treatment:"Skin Allergy", status:"Cancelled" },
    { id:5, patient:"Queen Lawnston", date:"20 July 2028", time:"02:30 PM", doctor:"Dr. Petra Winsburry", treatment:"Follow-Up Visit", status:"Confirmed" },
    { id:6, patient:"Alice Mitchell", date:"20 July 2028", time:"09:00 AM", doctor:"Dr. Emily Smith", treatment:"Routine Check-Up", status:"Confirmed" },
    { id:7, patient:"Mikhail Morozov", date:"20 July 2028", time:"10:30 AM", doctor:"Dr. Samuel Thompson", treatment:"Cardiac Consultation", status:"Confirmed" },
    { id:8, patient:"Mateus Fernandes", date:"20 July 2028", time:"11:00 AM", doctor:"Dr. Sarah Johnson", treatment:"Pediatric Check-Up", status:"Pending" },
    { id:9, patient:"Rupert Twinny", date:"20 July 2028", time:"09:00 AM", doctor:"Dr. Petra Winsburry", treatment:"Routine Check-Up", status:"Confirmed" },
    { id:10, patient:"Ruth Herdinger", date:"20 July 2028", time:"10:00 AM", doctor:"Dr. Petra Winsburry", treatment:"Follow-Up Visit", status:"Confirmed" }
  ],
  messages: [
    { id:1, from:"John Doe", role:"Patient", avatar:"JD", time:"09:20 AM", preview:"I need to reschedule my appointment f...", unread:2, conversation:[{sender:"John Doe",text:"I need to reschedule my appointment for tomorrow, is that possible?",time:"09:20 AM",mine:false},{sender:"Me",text:"Of course John, let me check availability for you.",time:"09:22 AM",mine:true},{sender:"John Doe",text:"Thank you! Preferably afternoon slots.",time:"09:23 AM",mine:false},{sender:"Me",text:"I've rescheduled you for July 22nd at 2:30 PM with Dr. Winsburry. You'll receive a confirmation shortly.",time:"09:25 AM",mine:true}] },
    { id:2, from:"Dr. Emily Smith", role:"Doctor", avatar:"ES", time:"10:15 AM", preview:"Please review the patient's blood test r...", unread:1, conversation:[{sender:"Dr. Emily Smith",text:"Please review the patient's blood test results for Room 205.",time:"10:15 AM",mine:false},{sender:"Me",text:"Reviewing now, I'll update the chart within the hour.",time:"10:18 AM",mine:true}] },
    { id:3, from:"Dr. Michael Brown", role:"Doctor", avatar:"MB", time:"10:40 AM", preview:"You're welcome, Dr. Brown. If you need any...", unread:0, conversation:[{sender:"Dr. Michael Brown",text:"Can you confirm the schedule for the Geriatric Care session tomorrow afternoon?",time:"10:00 AM",mine:false},{sender:"Me",text:"Sure, Dr. Brown. Let me check the schedule for you.",time:"10:20 AM",mine:true},{sender:"Me",text:"The Geriatric Care session is scheduled for 2:00 PM to 4:00 PM tomorrow. You have five patients lined up.",time:"10:20 AM",mine:true},{sender:"Dr. Michael Brown",text:"Thank you. Can you please provide me the list of patients and their conditions?",time:"10:26 AM",mine:false},{sender:"Me",text:"Of course. The patients are:\n1. James Wilson — Arthritis Management\n2. Mary Johnson — Diabetes Monitoring\n3. Susan Lee — Hypertension Check-Up\n4. Robert Brown — Heart Disease Follow-Up\n5. Emily Thompson — Medication Review",time:"10:30 AM",mine:true},{sender:"Dr. Michael Brown",text:"Great, thanks for the information. I'll be prepared for the session.",time:"10:35 AM",mine:false}] }
  ],
  inventory: [
    { id:1, name:"Lisinopril 10mg", category:"Cardiovascular", stock:450, maxStock:500, unit:"tablets", price:0.45, reorder:50, status:"OK" },
    { id:2, name:"Metformin 500mg", category:"Diabetes", stock:12, maxStock:300, unit:"tablets", price:0.30, reorder:100, status:"LOW" },
    { id:3, name:"Albuterol Inhaler", category:"Respiratory", stock:85, maxStock:100, unit:"units", price:28.50, reorder:20, status:"OK" },
    { id:4, name:"Amoxicillin 250mg", category:"Antibiotic", stock:8, maxStock:200, unit:"capsules", price:0.60, reorder:50, status:"CRITICAL" },
    { id:5, name:"Ibuprofen 400mg", category:"Pain Relief", stock:320, maxStock:500, unit:"tablets", price:0.20, reorder:100, status:"OK" },
    { id:6, name:"Hydrocortisone Cream", category:"Dermatology", stock:34, maxStock:60, unit:"tubes", price:12.00, reorder:15, status:"OK" },
    { id:7, name:"Levothyroxine 50mcg", category:"Thyroid", stock:5, maxStock:100, unit:"tablets", price:0.85, reorder:30, status:"CRITICAL" }
  ],
  recentActivity: [
    { icon:"🏥", bg:"#D1FAE5", text:"Felix Müller was discharged from Room 205 after successful treatment", time:"08:30 AM" },
    { icon:"🛏️", bg:"#DBEAFE", text:"Léa Rousseau admitted to Room 312 for surgery scheduled later today", time:"09:00 AM" },
    { icon:"🔧", bg:"#FEF3C7", text:"MRI machine in Radiology received routine maintenance check", time:"10:00 AM" },
    { icon:"💊", bg:"#DBEAFE", text:"ICU received restock of essential medications", time:"11:00 AM" },
    { icon:"🚨", bg:"#FEE2E2", text:"Code Blue emergency response initiated for a patient in Room 108", time:"01:15 PM" }
  ],
  billing: [
    { id:"INV-2028-001", patient:"Caren G. Simpson", date:"20 Jul 2028", treatment:"Routine Check-Up", doctor:"Dr. Petra Winsburry", amount:150.00, status:"Paid" },
    { id:"INV-2028-002", patient:"Edgar Warrow", date:"20 Jul 2028", treatment:"Cardiac Consultation", doctor:"Dr. Olivia Martinez", amount:320.00, status:"Paid" },
    { id:"INV-2028-003", patient:"Ocean Jane Lupre", date:"20 Jul 2028", treatment:"Pediatric Check-Up", doctor:"Dr. Damian Sanchez", amount:120.00, status:"Pending" },
    { id:"INV-2028-004", patient:"Shane Riddick", date:"20 Jul 2028", treatment:"Skin Allergy", doctor:"Dr. Chloe Harrington", amount:200.00, status:"Pending" },
    { id:"INV-2028-005", patient:"Queen Lawnston", date:"20 Jul 2028", treatment:"Follow-Up Visit", doctor:"Dr. Petra Winsburry", amount:180.00, status:"Paid" },
    { id:"INV-2028-006", patient:"Alice Mitchell", date:"19 Jul 2028", treatment:"Routine Check-Up", doctor:"Dr. Emily Smith", amount:150.00, status:"Paid" },
    { id:"INV-2028-007", patient:"Mikhail Morozov", date:"19 Jul 2028", treatment:"Cardiac Consultation", doctor:"Dr. Samuel Thompson", amount:350.00, status:"Overdue" },
    { id:"INV-2028-008", patient:"Mateus Fernandes", date:"18 Jul 2028", treatment:"Pediatric Check-Up", doctor:"Dr. Sarah Johnson", amount:120.00, status:"Paid" }
  ],
  departments: [
    { name:"General Medicine", emoji:"🩺", color:"#DBEAFE", desc:"Comprehensive primary care and preventive medicine for patients of all ages.", staff:["PW","ES"], img:"https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&q=80" },
    { name:"Cardiology", emoji:"❤️", color:"#FEE2E2", desc:"Advanced heart care including ECG, echocardiography, and interventional procedures.", staff:["OM","ST"], img:"https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80" },
    { name:"Pediatrics", emoji:"👶", color:"#DBEAFE", desc:"Specialized medical care for infants, children, and adolescents up to age 18.", staff:["DS","SJ"], img:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80" },
    { name:"Orthopedics", emoji:"🦴", color:"#FEF3C7", desc:"Diagnosis and treatment of musculoskeletal injuries, joint replacements, and spine disorders.", staff:["AK"], img:"https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=400&q=80" },
    { name:"Dermatology", emoji:"✨", color:"#EDE9FE", desc:"Skin, hair, and nail conditions with cosmetic and medical dermatology expertise.", staff:["CH"], img:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80" },
    { name:"Neurology", emoji:"🧠", color:"#D1FAE5", desc:"Brain and nervous system disorders including stroke, epilepsy, and neurodegenerative diseases.", staff:["MB","RC"], img:"https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&q=80" },
    { name:"Radiology", emoji:"📡", color:"#F1F5F9", desc:"Advanced imaging services: X-Ray, MRI, CT Scan, Ultrasound, and PET scans.", staff:["LK","TM"], img:"https://images.unsplash.com/photo-1587428085012-67e53d8f5b88?w=400&q=80" }
  ],
  allotments: [
    { id:1, patient_id:301, patient_name:"Caren G. Simpson", room_number:"205", bed_number:"Bed-A", ward:"Post-Op Recovery", admitted_date:"2028-07-16", expected_discharge:"2028-07-22", doctor_assigned:"Dr. Petra Winsburry", condition:"Hypertension & Asthma Observation", status:"Admitted" },
    { id:2, patient_id:302, patient_name:"Edgar Warrow", room_number:"201", bed_number:"Bed-B", ward:"Cardiology Wing", admitted_date:"2028-07-18", expected_discharge:"2028-07-25", doctor_assigned:"Dr. Olivia Martinez", condition:"Cardiac Arrhythmia Telemetry", status:"Admitted" },
    { id:3, patient_id:303, patient_name:"Ocean Jane Lupre", room_number:"301", bed_number:"Bed-A", ward:"Pediatric Wing", admitted_date:"2028-07-19", expected_discharge:"2028-07-21", doctor_assigned:"Dr. Damian Sanchez", condition:"Pediatric Asthma Care", status:"Admitted" },
    { id:4, patient_id:305, patient_name:"Queen Lawnston", room_number:"101", bed_number:"Bed-C", ward:"General Ward A", admitted_date:"2028-07-10", expected_discharge:"2028-07-19", discharged_date:"2028-07-19", doctor_assigned:"Dr. Petra Winsburry", condition:"Hypertension Stabilized", status:"Discharged" }
  ]
};

const BACKEND_URL = window.location.protocol === 'file:' ? 'http://localhost:8080' : '';
// ════════════════════════════════════════════════
// PERSISTENCE — the SQLite backend is the system of record
//
// The bundled arrays above are only the first-run seed. On boot the app asks
// the backend for /api/bootstrap and swaps those arrays for what the database
// returned. Every array and object is wrapped in a proxy that marks its
// collection dirty on any write (push, splice, property set, delete), and a
// debounced flush PUTs the changed collection back. Reloading the page — or
// restarting the server — therefore keeps patients, appointments, invoices,
// stock and messages exactly as they were left.
//
// With no backend (for example opening index.html from disk) the proxies stay
// dormant and the app keeps running on the in-memory seed.
// ═══════════════════════════════════════════════
// recentActivity is read-only demo copy, so it is deliberately not persisted.
const PERSISTED_COLLECTIONS = ['patients', 'doctors', 'appointments', 'billing', 'inventory', 'messages', 'copilot'];

const Store = (function () {
  const dirty = new Set();
  const proxyCache = new WeakMap();
  let timer = null;
  let flushing = false;
  let online = false;
  let warnedOffline = false;

  function observe(collection, target) {
    if (!target || typeof target !== 'object') return target;
    if (proxyCache.has(target)) return proxyCache.get(target);
    const proxy = new Proxy(target, {
      get(obj, prop, receiver) {
        const value = Reflect.get(obj, prop, receiver);
        return value && typeof value === 'object' ? observe(collection, value) : value;
      },
      set(obj, prop, value) {
        obj[prop] = value;
        mark(collection);
        return true;
      },
      deleteProperty(obj, prop) {
        delete obj[prop];
        mark(collection);
        return true;
      }
    });
    proxyCache.set(target, proxy);
    return proxy;
  }

  function mark(name) {
    if (PERSISTED_COLLECTIONS.indexOf(name) === -1) return;
    dirty.add(name);
    if (!online) return;
    clearTimeout(timer);
    timer = setTimeout(flush, 300);
  }

  async function send(name) {
    const rows = JSON.parse(JSON.stringify(DATA[name] || []));
    const payload = JSON.stringify({ rows: rows });
    const options = {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      cache: 'no-store'
    };
    if (payload.length < 60000) options.keepalive = true;
    const res = await fetch(BACKEND_URL + '/api/collections/' + name, options);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return rows.length;
  }

  async function flush() {
    if (flushing || dirty.size === 0) return;
    flushing = true;
    const names = Array.from(dirty);
    try {
      const results = await Promise.allSettled(names.map(function (name) { return send(name); }));
      results.forEach(function (result, i) {
        if (result.status === 'fulfilled') dirty.delete(names[i]);
      });
      if (results.some(function (r) { return r.status === 'rejected'; })) {
        throw new Error('some collections failed');
      }
      warnedOffline = false;
    } catch (err) {
      if (!warnedOffline) {
        warnedOffline = true;
        showToast('Backend unreachable — changes are being held in this tab.');
      }
    } finally {
      flushing = false;
      if (dirty.size && online) {
        clearTimeout(timer);
        timer = setTimeout(flush, 1500);
      }
    }
  }

  async function bootstrap() {
    try {
      const res = await fetch(BACKEND_URL + '/api/bootstrap', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const body = await res.json();
      const collections = body.collections || {};
      const hasData = Object.keys(collections).length > 0;
      PERSISTED_COLLECTIONS.forEach(function (name) {
        if (Array.isArray(collections[name])) DATA[name] = observe(name, collections[name]);
      });
      online = true;
      PERSISTED_COLLECTIONS.forEach(function (name) {
        if (!Array.isArray(collections[name])) dirty.add(name);
      });
      if (!hasData || dirty.size) await flush();
      return { online: true, seeded: hasData, server_time: body.server_time };
    } catch (err) {
      online = false;
      console.warn('[store] backend unavailable, running on the in-memory seed:', err.message);
      return { online: false, seeded: false };
    }
  }

  function attach() {
    PERSISTED_COLLECTIONS.forEach(function (name) {
      if (Array.isArray(DATA[name])) DATA[name] = observe(name, DATA[name]);
    });
    window.addEventListener('pagehide', function () { if (dirty.size) flush(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && dirty.size) flush();
    });
  }

  return {
    attach: attach,
    bootstrap: bootstrap,
    flush: flush,
    mark: mark,
    isOnline: function () { return online; },
    pending: function () { return dirty.size; }
  };
})();

Store.attach();

// ═══════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════
let currentPage = 'dashboard';

function navTo(page, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  if (el) el.classList.add('active');
  else {
    const navEl = document.querySelector('[data-page="'+page+'"]');
    if (navEl) navEl.classList.add('active');
  }
  currentPage = page;
  document.body.dataset.page = page;
  if (page === 'dashboard') initDashboard();
  if (page === 'ai-assistant' && typeof window.initAiAssistant === 'function') window.initAiAssistant();
  if (page === 'overview' && typeof window.onEnterOverview === 'function') window.onEnterOverview();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  try { localStorage.setItem('careos-theme', next); } catch (e) {}
  if (typeof Chart !== 'undefined') {
    Chart.defaults.color = next === 'dark' ? '#94A3B8' : '#64748B';
    Chart.defaults.borderColor = next === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
  }
  if (typeof updateChartsForTheme === 'function') updateChartsForTheme(next);
}

// ═══════════════════════════════════════════════
// MODALS
// ═══════════════════════════════════════════════
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// ═══════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ═══════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════
let chartsInit = false;
let patientChart, revenueChart, deptChart;

function initDashboard() {
  renderCalendar();
  renderTimeline();
  renderActivity();
  renderDashSchedule();
  if (!chartsInit) { initCharts(); chartsInit = true; }
}

function initCharts() {
  const pCtx = document.getElementById('patientChart').getContext('2d');
  patientChart = new Chart(pCtx, {
    type: 'bar',
    data: {
      labels: ['Jul 13','Jul 14','Jul 15','Jul 16','Jul 17','Jul 18','Jul 19','Jul 20'],
      datasets: [
        { label:'Child', data:[22,18,25,20,19,22,24,21], backgroundColor:'#1D5B8C', borderRadius:4 },
        { label:'Adult', data:[45,52,38,55,48,42,50,55], backgroundColor:'#0F172A', borderRadius:4 },
        { label:'Elderly', data:[12,10,15,11,13,14,10,12], backgroundColor:'#94A3B8', borderRadius:4 }
      ]
    },
    options: { responsive:true, plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, font:{size:11} } } }, scales:{ x:{ grid:{display:false} }, y:{ grid:{color:'rgba(0,0,0,0.04)'}, beginAtZero:true } } }
  });

  const rCtx = document.getElementById('revenueChart').getContext('2d');
  revenueChart = new Chart(rCtx, {
    type: 'line',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets: [
        { label:'Income', data:[980,1200,1050,1495,1300,1100,1250], borderColor:'#1D5B8C', backgroundColor:'rgba(13,148,136,0.08)', borderWidth:2.5, pointRadius:4, pointBackgroundColor:'#1D5B8C', tension:0.4, fill:true },
        { label:'Expense', data:[620,720,680,850,760,640,710], borderColor:'#EF4444', backgroundColor:'rgba(239,68,68,0.06)', borderWidth:2.5, pointRadius:4, pointBackgroundColor:'#EF4444', tension:0.4, fill:true }
      ]
    },
    options: { responsive:true, plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, font:{size:11} } } }, scales:{ x:{ grid:{display:false} }, y:{ grid:{color:'rgba(0,0,0,0.04)'}, ticks:{ callback: v => '$'+v } } } }
  });

  const dCtx = document.getElementById('deptChart').getContext('2d');
  deptChart = new Chart(dCtx, {
    type: 'doughnut',
    data: {
      labels: ['Emergency','General Medicine','Internal Medicine','Other'],
      datasets: [{ data:[35,28,20,17], backgroundColor:['#1D5B8C','#06B6D4','#64748B','#E2E8F0'], borderWidth:0, hoverOffset:6 }]
    },
    options: { responsive:true, cutout:'65%', plugins:{ legend:{display:false} } }
  });

  const legend = document.getElementById('deptLegend');
  const cols = ['#1D5B8C','#06B6D4','#64748B','#E2E8F0'];
  ['Emergency 35%','General Medicine 28%','Internal Medicine 20%','Other 17%'].forEach((l,i) => {
    legend.innerHTML += `<div style="display:flex;align-items:center;gap:6px"><div style="width:10px;height:10px;border-radius:50%;background:${cols[i]};flex-shrink:0"></div><span style="font-size:12px;color:var(--slate-600)">${l}</span></div>`;
  });
}

function switchRevenueTab(el, range) {
  el.closest('.tabs').querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  const data = {
    week: { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], income:[980,1200,1050,1495,1300,1100,1250], expense:[620,720,680,850,760,640,710] },
    month: { labels:['W1','W2','W3','W4'], income:[8200,9500,7800,10200], expense:[5100,6200,4800,7100] },
    year: { labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], income:[72000,68000,80000,75000,88000,91000,84000,0,0,0,0,0], expense:[45000,42000,51000,48000,56000,59000,53000,0,0,0,0,0] }
  };
  const d = data[range];
  revenueChart.data.labels = d.labels;
  revenueChart.data.datasets[0].data = d.income;
  revenueChart.data.datasets[1].data = d.expense;
  revenueChart.update();
}

// Calendar
let calDate = new Date(2028, 6, 1);
const CAL_EVENTS = [3,7,12,15,20,22,25,28];

function renderCalendar() {
  const grid = document.getElementById('cal-grid');
  const title = document.getElementById('cal-title');
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  title.textContent = months[calDate.getMonth()] + ' ' + calDate.getFullYear();

  const days = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  let html = days.map(d=>`<div class="cal-day-name">${d}</div>`).join('');

  const firstDay = new Date(calDate.getFullYear(), calDate.getMonth(), 1).getDay();
  const daysInMonth = new Date(calDate.getFullYear(), calDate.getMonth()+1, 0).getDate();
  const prevDays = new Date(calDate.getFullYear(), calDate.getMonth(), 0).getDate();

  for (let i=0;i<firstDay;i++) {
    html += `<div class="cal-day other-month">${prevDays - firstDay + i + 1}</div>`;
  }
  for (let d=1;d<=daysInMonth;d++) {
    const isToday = d===20 && calDate.getMonth()===6 && calDate.getFullYear()===2028;
    const hasEvent = CAL_EVENTS.includes(d);
    html += `<div class="cal-day${isToday?' today':''}${hasEvent&&!isToday?' has-event':''}">${d}</div>`;
  }
  grid.innerHTML = html;
}

function calNav(dir) {
  calDate = new Date(calDate.getFullYear(), calDate.getMonth()+dir, 1);
  renderCalendar();
}

// Timeline
function renderTimeline() {
  const list = document.getElementById('timeline-list');
  const items = [
    {time:'08:00 AM', text:'Morning staff briefing — All departments'},
    {time:'09:00 AM', text:'Dr. Winsburry clinic begins — Room 101'},
    {time:'10:30 AM', text:'Cardiac consultation — Edgar Warrow'},
    {time:'11:00 AM', text:'Pediatrics — Ocean Jane Lupre with Dr. Sanchez'},
    {time:'01:00 PM', text:'Orthopedics surgery — OR-2'},
    {time:'02:30 PM', text:'Follow-up — Queen Lawnston with Dr. Winsburry'},
    {time:'04:00 PM', text:'Department heads meeting — Board Room'},
    {time:'06:00 PM', text:'Night shift handover — All wards'},
  ].sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
  list.innerHTML = items.map(i=>`
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div style="flex:1"><div class="timeline-text">${i.text}</div><div class="timeline-time">${i.time}</div></div>
    </div>`).join('');
}

function timeToMinutes(value) {
  const m = String(value || '').trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!m) return 99999;
  let h = parseInt(m[1], 10) % 12;
  if ((m[3] || '').toUpperCase() === 'PM') h += 12;
  return h * 60 + parseInt(m[2], 10);
}

// Activity feed
function renderActivity() {
  const feed = document.getElementById('activity-feed');
  if (!feed) return;
  feed.innerHTML = (DATA.recentActivity || []).slice(0, 4).map(a=>`
    <div class="activity-item">
      <div class="activity-icon" style="background:${a.bg}">${a.icon}</div>
      <div style="flex:1;min-width:0"><div style="font-size:12.5px;color:var(--slate-700);line-height:1.4">${a.text}</div><div style="font-size:11px;color:var(--slate-400);margin-top:2px">${a.time}</div></div>
    </div>`).join('');
}

// Dashboard schedule
function renderDashSchedule() {
  const list = document.getElementById('dash-sched-list');
  if (!list) return;
  const docs = (DATA.doctors || []).slice().sort((a, b) =>
    ((a.status === 'Available' ? 0 : 1) - (b.status === 'Available' ? 0 : 1))
    || String(a.name).localeCompare(String(b.name))
  );
  list.innerHTML = docs.slice(0, 4).map(d=>`
    <div class="sched-item">
      <div class="ava ava-sm">${d.avatar}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:12.5px;font-weight:600;color:var(--navy);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${d.name}</div>
        <div style="font-size:11px;color:var(--slate-500)">${d.specialty}</div>
      </div>
      <div style="text-align:right;flex-shrink:0">
        <span class="badge ${d.status==='Available'?'badge-green':'badge-gray'}">${d.status}</span>
        <div class="sched-time">${d.hours}</div>
      </div>
    </div>`).join('');
}
// ═══════════════════════════════════════════════
// APPOINTMENTS
// ═══════════════════════════════════════════════
let apptFilter = 'all';

function cancelAppointment(id) {
  const appt = DATA.appointments.find(item => item.id === id);
  if (!appt || appt.status === 'Cancelled') return;
  appt.status = 'Cancelled';
  renderAppointments();
  renderDashboardStats();
  showToast(`Appointment #${id} cancelled`);
}

function filterAppts(status, el) {
  apptFilter = status || 'all';
  const tabsWrap = el ? el.closest('.tabs') : document.querySelector('.appt-toolbar .tabs');
  if (tabsWrap) {
    tabsWrap.querySelectorAll('.tab').forEach(t => {
      const clickAttr = t.getAttribute('onclick') || '';
      const active = el ? t === el : clickAttr.indexOf("'" + apptFilter + "'") !== -1;
      t.classList.toggle('active', active);
    });
  }
  const sel = document.getElementById('appt-status-filter');
  if (sel && sel.value !== apptFilter) sel.value = apptFilter;
  renderAppointments();
}

function renderAppointments() {
  const search = (document.getElementById('appt-search')||{value:''}).value.toLowerCase();
  const tbody = document.getElementById('appt-tbody');
  const statusColors = { Confirmed:'badge-teal', Pending:'badge-orange', Cancelled:'badge-gray' };
  let list = DATA.appointments;
  if (apptFilter !== 'all') list = list.filter(a=>a.status.toLowerCase()===apptFilter);
  if (search) list = list.filter(a=>a.patient.toLowerCase().includes(search)||a.doctor.toLowerCase().includes(search));

  tbody.innerHTML = list.map(a=>`
    <tr>
      <td><input type="checkbox"></td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="ava ava-sm">${a.patient.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
          <span style="font-weight:600">${a.patient}</span>
        </div>
      </td>
      <td>${a.date}</td>
      <td>${a.time}</td>
      <td>${a.doctor}</td>
      <td><span style="color:var(--slate-500)">${a.treatment}</span></td>
      <td><span class="badge ${statusColors[a.status]}">${a.status}</span></td>
      <td>
        <div style="display:flex;gap:4px">
          <button class="btn btn-secondary btn-sm" onclick="showToast('Rescheduling appointment #${a.id}...')">Reschedule</button>
          ${a.status !== 'Cancelled' ? `<button class="btn btn-sm" style="background:var(--slate-100);color:var(--red);border:1px solid #FCA5A5" onclick="cancelAppointment(${a.id})">Cancel</button>` : ''}
        </div>
      </td>
    </tr>`).join('');
}

function toggleAllCB(master) {
  document.querySelectorAll('#appt-tbody input[type=checkbox]').forEach(cb=>cb.checked=master.checked);
}

// ═══════════════════════════════════════════════
// PATIENTS
// ═══════════════════════════════════════════════
function renderPatients(list) {
  const tbody = document.getElementById('patients-tbody');
  tbody.innerHTML = list.map(p=>`
    <tr style="cursor:pointer" onclick="showPatientDetail(${p.id})">
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="ava ava-sm">${p.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
          <div>
            <div style="font-weight:600;font-size:13px">${p.name}</div>
            <div style="font-size:11px;color:var(--slate-400)">${p.email}</div>
          </div>
        </div>
      </td>
      <td style="font-size:12px;color:var(--slate-500)">#${p.id}</td>
      <td>${p.age}y · ${p.gender}</td>
      <td style="font-size:12px">${p.phone}</td>
      <td style="font-size:12px">${p.insurance}</td>
      <td><span class="badge ${p.status==='Active'?'badge-green':'badge-gray'}">${p.status}</span></td>
      <td>
        <div style="display:flex;gap:4px">
          <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();showPatientDetail(${p.id})">View</button>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();showToast('Editing ${p.name}...')">Edit</button>
        </div>
      </td>
    </tr>`).join('');
}

function filterPatients(q) {
  const list = DATA.patients.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())||String(p.id).includes(q));
  renderPatients(list);
}

function showPatientDetail(id) {
  const p = DATA.patients.find(pt=>pt.id===id);
  if (!p) return;
  const isSilver = (p.membership || '').toLowerCase().includes('silver') || p.id === 302;
  const isGold = (p.membership || '').toLowerCase().includes('gold') || p.id === 304;
  const isPlat = (p.membership || '').toLowerCase().includes('platinum') || p.id === 305;
  const tierClass = isSilver ? 'silver' : isGold ? 'gold' : isPlat ? 'platinum' : 'blue';
  const tierLabel = isSilver ? 'SILVER MEMBER' : isGold ? 'GOLD MEMBER' : isPlat ? 'PLATINUM MEMBER' : 'BLUE MEMBER';

  const panel = document.getElementById('patient-detail-panel');
  panel.innerHTML = `
    <div class="patient-detail-header">
      ${avaHtml(p, 'ava ava-lg')}
      <div>
        <div style="font-size:16px;font-weight:700;color:var(--navy)">${p.name}</div>
        <div style="font-size:12px;color:var(--slate-500)">ID: #${p.id} · ${p.occupation}</div>
        <div style="margin-top:5px;display:flex;gap:6px">
          <span class="badge ${p.status==='Active'?'badge-green':'badge-gray'}">${p.status}</span>
          <span class="badge badge-blue">${p.membership}</span>
        </div>
      </div>
    </div>
    <div class="patient-detail-body">
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Contact Information</div>
      <div class="info-grid" style="margin-bottom:16px">
        <div class="info-item"><div class="label">📞 Phone</div><div class="value">${p.phone}</div></div>
        <div class="info-item"><div class="label">📧 Email</div><div class="value" style="font-size:11px">${p.email}</div></div>
        <div class="info-item"><div class="label">📍 Address</div><div class="value" style="font-size:11px">${p.address}</div></div>
        <div class="info-item"><div class="label">🆘 Emergency</div><div class="value" style="font-size:11px">${p.emergency}</div></div>
      </div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">General Information</div>
      <div class="info-grid" style="margin-bottom:16px">
        <div class="info-item"><div class="label">Date of Birth</div><div class="value">${p.dob}</div></div>
        <div class="info-item"><div class="label">Gender</div><div class="value">${p.gender}</div></div>
        <div class="info-item"><div class="label">Insurance</div><div class="value">${p.insurance}</div></div>
        <div class="info-item"><div class="label">Age</div><div class="value">${p.age} years</div></div>
      </div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Patient Notes</div>
      <div class="notes-scroll">
        ${p.notes.map(n=>`
          <div class="note-card">
            <div class="note-date">${n.date}</div>
            <div class="note-title">${n.title}</div>
            <div class="note-text">${n.text}</div>
          </div>`).join('')}
      </div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Medical Information</div>
      <div class="vitals-grid">
        <div class="vital-item"><div class="vital-label">Height</div><div class="vital-value">${p.height}</div></div>
        <div class="vital-item"><div class="vital-label">Weight</div><div class="vital-value">${p.weight}</div></div>
        <div class="vital-item"><div class="vital-label">BMI</div><div class="vital-value">${p.bmi}</div></div>
        <div class="vital-item"><div class="vital-label">Heart Rate</div><div class="vital-value">${p.heartRate}<span class="vital-unit"> bpm</span></div></div>
        <div class="vital-item"><div class="vital-label">Blood Pressure</div><div class="vital-value" style="font-size:12px">${p.bp}</div></div>
        <div class="vital-item"><div class="vital-label">Blood Sugar</div><div class="vital-value">${p.sugar}<span class="vital-unit"> mg/dL</span></div></div>
        <div class="vital-item"><div class="vital-label">Cholesterol</div><div class="vital-value">${p.cholesterol}<span class="vital-unit"> mg/dL</span></div></div>
        <div class="vital-item"><div class="vital-label">Respiratory</div><div class="vital-value">${p.respiratory}<span class="vital-unit"> /min</span></div></div>
        <div class="vital-item"><div class="vital-label">Hemoglobin</div><div class="vital-value">${p.hemoglobin}<span class="vital-unit"> g/dL</span></div></div>
      </div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Allergies</div>
      <div class="tag-list" style="margin-bottom:12px">${p.allergies.map(a=>`<span class="tag allergy">⚠ ${a}</span>`).join('')}</div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Conditions</div>
      <div class="tag-list" style="margin-bottom:12px">${p.conditions.map(c=>`<span class="tag condition">🔵 ${c}</span>`).join('')}</div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Current Medications</div>
      <div class="tag-list" style="margin-bottom:16px">${p.meds.map(m=>`<span class="tag med">💊 ${m}</span>`).join('')}</div>
      <div class="member-card">
        <div class="card-top-row">
          <div class="hosp-logo"><span>❖</span> WellNest Hospital</div>
          <div style="font-size:18px;opacity:0.6">📶</div>
        </div>
        <div style="margin:16px 0 20px 0">
          <div class="tier-badge ${tierClass}">${tierLabel}</div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end">
          <div><div class="holder-name">${p.name} | ${p.id}</div></div>
          <div class="valid-thru">Valid till 12/31</div>
        </div>
      </div>
    </div>`;
}
// ═══════════════════════════════════════════════
// DOCTORS
// ═══════════════════════════════════════════════
function avaEscape(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function avaInitials(person) {
  const name = String((person && (person.name || person.patient_name)) || '');
  return String((person && (person.initials || person.avatar)) || name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '—');
}
function avaHtml(person, className, extraStyle) {
  const cls = className || 'ava';
  const initials = avaEscape(avaInitials(person));
  const name = avaEscape((person && (person.name || person.patient_name)) || '');
  const photo = person && (person.photo || person.photoUrl || person.image || person.avatarImage || person.avatar_url);
  const style = extraStyle ? ` style="${extraStyle}"` : '';
  if (photo) {
    return `<div class="${cls} ava-photo"${style}><img src="${avaEscape(photo)}" alt="${name}" loading="lazy" onerror="this.remove();this.parentNode.classList.remove('ava-photo');this.parentNode.textContent='${initials}';"></div>`;
  }
  return `<div class="${cls}"${style}>${initials}</div>`;
}

function renderDoctors() {
  const container = document.getElementById('doc-cards');
  if (!container) return;
  const q = ((document.getElementById('doc-search') || {}).value || '').toLowerCase().trim();
  const spec = (document.getElementById('doc-spec-filter') || {}).value || 'all';
  const status = (document.getElementById('doc-status-filter') || {}).value || 'all';
  let docs = (DATA.doctors || []).slice();
  if (q) docs = docs.filter(d => (d.name + ' ' + d.specialty).toLowerCase().includes(q));
  if (spec !== 'all') docs = docs.filter(d => d.specialty === spec);
  if (status !== 'all') docs = docs.filter(d => d.status === status);
  if (!docs.length) {
    container.innerHTML = '<div class="card" style="grid-column:1/-1;padding:32px;text-align:center;color:var(--slate-400)">No doctors match the current filters.</div>';
    return;
  }
  container.innerHTML = docs.map(d=>`
    <div class="doc-card" id="doc-card-${d.id}" onclick="showDocDetail(${d.id})">
      <div class="doc-card-top">
        ${avaHtml(d, 'ava ava-lg')}
        <div style="flex:1">
          <div style="font-size:14px;font-weight:700;color:var(--navy)">${d.name}</div>
          <div style="font-size:12px;color:var(--slate-500);margin-top:2px">${d.specialty}</div>
          <div class="doc-status ${d.status==='Available'?'avail':'unavail'}" style="margin-top:5px">
            <span class="dot"></span>${d.status}
          </div>
        </div>
      </div>
      <div style="font-size:11px;color:var(--slate-400);margin-bottom:8px">⏰ ${d.hours}</div>
      <div class="doc-stats">
        <div class="doc-stat"><div class="val">${d.patients}</div><div class="lbl">Patients</div></div>
        <div class="doc-stat"><div class="val">${d.appointments}</div><div class="lbl">Appointments</div></div>
        <div class="doc-stat"><div class="val">★ 4.8</div><div class="lbl">Rating</div></div>
      </div>
    </div>`).join('');
}

function showDocDetail(id) {
  const d = DATA.doctors.find(doc=>doc.id===id);
  if (!d) return;
  document.querySelectorAll('.doc-card').forEach(c=>c.classList.remove('selected'));
  document.getElementById('doc-card-'+id).classList.add('selected');

  document.getElementById('doc-detail-panel').innerHTML = `
    <div class="doc-detail-header">
      ${avaHtml(d, 'ava ava-xl', 'margin:0 auto 12px')}
      <div style="font-size:18px;font-weight:700">${d.name}</div>
      <div style="font-size:13px;opacity:0.85;margin-top:3px">${d.specialty}</div>
      <span class="badge ${d.status==='Available'?'badge-green':'badge-red'}" style="margin-top:8px">${d.status}</span>
    </div>
    <div class="doc-detail-body">
      <div style="font-size:13px;color:var(--slate-600);line-height:1.6;margin-bottom:16px">${d.about}</div>
      <div class="stat-row">
        <div class="stat-box"><div class="val">${d.patients}</div><div class="lbl">Total Patients</div></div>
        <div class="stat-box"><div class="val">${d.appointments}</div><div class="lbl">Appointments</div></div>
      </div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Contact</div>
      <div class="info-grid" style="margin-bottom:16px">
        <div class="info-item"><div class="label">📞 Phone</div><div class="value">${d.phone||'N/A'}</div></div>
        <div class="info-item"><div class="label">📧 Email</div><div class="value" style="font-size:11px">${d.email||'N/A'}</div></div>
        <div class="info-item"><div class="label">🏥 Department</div><div class="value">${d.specialty}</div></div>
        <div class="info-item"><div class="label">⏰ Hours</div><div class="value">${d.hours}</div></div>
      </div>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:12px">Appointment Stats</div>
      <canvas id="doc-chart-${d.id}" style="max-height:150px;margin-bottom:16px"></canvas>
      <div style="font-size:11px;font-weight:700;color:var(--slate-400);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Patient Feedback</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${['Great doctor, very professional!','Very attentive and caring.','Thorough and knowledgeable.'].map((text,i)=>`
          <div style="display:flex;gap:8px;padding:8px;background:var(--slate-100);border-radius:8px">
            <div class="ava ava-sm" style="background:linear-gradient(135deg,#8B5CF6,#06B6D4)">${['JD','MK','LR'][i]}</div>
            <div><div style="font-size:11px;font-weight:600;color:var(--navy)">${['John Doe','Mary Kim','Luis Reyes'][i]}</div><div style="font-size:11px;color:var(--slate-500)">${text}</div><div style="font-size:10px;color:var(--orange)">★★★★★</div></div>
          </div>`).join('')}
      </div>
    </div>`;

  setTimeout(()=>{
    const ctx = document.getElementById('doc-chart-'+d.id);
    if (ctx) {
      new Chart(ctx.getContext('2d'),{
        type:'bar',
        data:{
          labels:['Mon','Tue','Wed','Thu','Fri'],
          datasets:[
            {label:'New',data:[8,12,6,10,9],backgroundColor:'#1D5B8C',borderRadius:4},
            {label:'Follow-Up',data:[15,20,12,18,16],backgroundColor:'#E2E8F0',borderRadius:4}
          ]
        },
        options:{responsive:true,plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11}}}},scales:{x:{grid:{display:false}},y:{grid:{color:'rgba(0,0,0,0.04)'},beginAtZero:true}}}
      });
    }
  },100);
}

// ═══════════════════════════════════════════════
// DEPARTMENTS
// ═══════════════════════════════════════════════
function renderDepartments() {
  const grid = document.getElementById('dept-grid');
  grid.innerHTML = DATA.departments.map(d=>`
    <div class="dept-card" data-dept="${d.name}">
      <div style="width:100%;height:140px;overflow:hidden;background:${d.color};display:flex;align-items:center;justify-content:center;position:relative">
        <img src="${d.img}" alt="${d.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">
        <div style="position:absolute;font-size:48px;z-index:1">${d.emoji}</div>
      </div>
      <div class="dept-body">
        <div class="dept-name">${d.name}</div>
        <div class="dept-desc">${d.desc}</div>
        <div class="dept-footer">
          <div class="dept-staff">
            ${d.staff.map(s=>`<div class="ava ava-sm">${s}</div>`).join('')}
          </div>
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation();showDepartment('${d.name}')">See Detail</button>
        </div>
      </div>
    </div>`).join('');
}

// ═══════════════════════════════════════════════
// SCHEDULE (Weekly Grid)
// ═══════════════════════════════════════════════
const SCHED_COLORS = [
  {bg:'#DBEAFE',text:'#1D5B8C'},{bg:'#DBEAFE',text:'#2563EB'},{bg:'#FEF3C7',text:'#D97706'},
  {bg:'#EDE9FE',text:'#7C3AED'},{bg:'#FEE2E2',text:'#DC2626'},{bg:'#D1FAE5',text:'#059669'},
  {bg:'#F1F5F9',text:'#64748B'},{bg:'#FCE7F3',text:'#BE185D'}
];

const SCHED_DATA = {
  'Mon':[{doc:0,time:'09:00',label:'Dr. Winsburry\nRoutine Check-Up'},{doc:2,time:'10:00',label:'Dr. Martinez\nCardiac Consult'}],
  'Tue':[{doc:1,time:'10:00',label:'Dr. Karim\nOrthopedics'},{doc:5,time:'08:00',label:'Dr. Smith\nGeneral'}],
  'Wed':[{doc:3,time:'11:00',label:'Dr. Sanchez\nPediatrics'},{doc:6,time:'13:00',label:'Dr. Thompson\nCardiology'}],
  'Thu':[{doc:0,time:'09:00',label:'Dr. Winsburry\nFollow-Up'},{doc:4,time:'09:00',label:'Dr. Harrington\nDermatology'},{doc:7,time:'09:00',label:'Dr. Johnson\nPediatrics'}],
  'Fri':[{doc:2,time:'10:00',label:'Dr. Martinez\nEcho Test'},{doc:5,time:'08:00',label:'Dr. Smith\nPreventive'}],
  'Sat':[{doc:3,time:'11:00',label:'Dr. Sanchez\nVaccinations'}],
  'Sun':[{doc:6,time:'13:00',label:'Dr. Thompson\nEmergency On-Call'}]
};

let SCHED_WEEK = 0;
const SCHED_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function scheduleMonday() {
  const monday = new Date(2028, 6, 17);
  monday.setDate(monday.getDate() + SCHED_WEEK * 7);
  return monday;
}

function renderSchedule() {
  const grid = document.getElementById('schedule-grid');
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const hours = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00'];
  const monday = scheduleMonday();

  let html = '<div class="sched-col-header">Time</div>';
  days.forEach((d, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    html += `<div class="sched-col-header">${d}<br><span style="font-size:9px;font-weight:400">${SCHED_MONTHS[date.getMonth()].slice(0,3)} ${date.getDate()}</span></div>`;
  });

  hours.forEach(h => {
    html += `<div class="sched-time-cell">${h}</div>`;
    days.forEach(day => {
      const events = (SCHED_DATA[day]||[]).filter(e=>e.time===h);
      if (events.length) {
        const e = events[0];
        const c = SCHED_COLORS[e.doc % SCHED_COLORS.length];
        html += `<div class="sched-cell"><div class="sched-event" style="background:${c.bg};color:${c.text}">${e.label.replace('\n','<br>')}</div></div>`;
      } else {
        html += `<div class="sched-cell"></div>`;
      }
    });
  });
  grid.innerHTML = html;

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const label = document.getElementById('sched-week-label');
  if (label) {
    const sameMonth = monday.getMonth() === sunday.getMonth();
    label.textContent = 'Week of ' + SCHED_MONTHS[monday.getMonth()] + ' ' + monday.getDate() + '–'
      + (sameMonth ? '' : SCHED_MONTHS[sunday.getMonth()] + ' ') + sunday.getDate() + ', ' + sunday.getFullYear();
  }

  const legend = document.getElementById('sched-legend');
  legend.innerHTML = DATA.doctors.map((d,i)=>{
    const c = SCHED_COLORS[i%SCHED_COLORS.length];
    return `<div style="display:flex;align-items:center;gap:5px;padding:4px 10px;background:${c.bg};color:${c.text};border-radius:99px;font-size:11px;font-weight:600">${d.name}</div>`;
  }).join('');
}
// ═══════════════════════════════════════════════
// BILLING
// ═══════════════════════════════════════════════
function renderBilling() {
  const tbody = document.getElementById('billing-tbody');
  const statusMap = { Paid:'badge-green', Pending:'badge-orange', Overdue:'badge-red' };
  tbody.innerHTML = DATA.billing.map(b=>`
    <tr>
      <td style="font-weight:600;color:var(--teal)">${b.id}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="ava ava-sm">${b.patient.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
          ${b.patient}
        </div>
      </td>
      <td>${b.date}</td>
      <td>${b.treatment}</td>
      <td style="font-size:12px;color:var(--slate-500)">${b.doctor}</td>
      <td style="font-weight:700">$${b.amount.toFixed(2)}</td>
      <td><span class="badge ${statusMap[b.status]}">${b.status}</span></td>
      <td>
        <div style="display:flex;gap:4px">
          ${b.status!=='Paid'?`<button class="btn btn-primary btn-sm" onclick="showToast('Invoice ${b.id} marked as paid!')">Mark Paid</button>`:''}
          <button class="btn btn-secondary btn-sm" onclick="showToast('Downloading invoice ${b.id}...')">📄 PDF</button>
        </div>
      </td>
    </tr>`).join('');
}

function markInvoicePaid(id) {
  const invoice = DATA.billing.find(item => item.id === id);
  if (!invoice) return;
  invoice.status = 'Paid';
  renderBilling();
  showToast(`Invoice ${id} marked as paid`);
}

// ═══════════════════════════════════════════════
// INVENTORY
// ═══════════════════════════════════════════════
function renderInventory() {
  const tbody = document.getElementById('inventory-tbody');
  const statusBadge = { OK:'badge-green', LOW:'badge-orange', CRITICAL:'badge-red' };
  tbody.innerHTML = DATA.inventory.map(item=>{
    const pct = Math.round(item.stock/item.maxStock*100);
    const cls = item.status==='OK'?'stock-ok':item.status==='LOW'?'stock-low':'stock-critical';
    return `
      <tr>
        <td>
          <div style="font-weight:600;font-size:13px">${item.name}</div>
          <div style="font-size:11px;color:var(--slate-400)">${item.stock} ${item.unit} remaining</div>
        </td>
        <td><span class="badge badge-blue">${item.category}</span></td>
        <td style="min-width:140px">
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--slate-500);margin-bottom:3px">
            <span>${item.stock} ${item.unit}</span><span>${pct}%</span>
          </div>
          <div class="stock-bar"><div class="stock-fill ${cls}" style="width:${pct}%"></div></div>
        </td>
        <td style="font-weight:600">$${item.price.toFixed(2)}</td>
        <td>${item.reorder} ${item.unit}</td>
        <td><span class="badge ${statusBadge[item.status]}">${item.status}</span></td>
        <td>
          <div style="display:flex;gap:4px">
            <button class="btn btn-primary btn-sm" onclick="showToast('Reorder placed for ${item.name}!')">Reorder</button>
            <button class="btn btn-secondary btn-sm" onclick="showToast('Editing ${item.name}...')">Edit</button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

// ═══════════════════════════════════════════════
// MESSAGES
// ═══════════════════════════════════════════════
let activeMsg = null;

function renderMessages() {
  const list = document.getElementById('msg-list-items');
  list.innerHTML = DATA.messages.map(m=>`
    <div class="msg-item${activeMsg===m.id?' active':''}" id="msg-item-${m.id}" onclick="openConversation(${m.id})">
      <div class="ava">${m.avatar}</div>
      <div class="msg-preview">
        <div class="msg-name">${m.from}<span class="badge ${m.role==='Doctor'?'badge-blue':'badge-teal'}" style="font-size:9px;padding:1px 6px">${m.role}</span></div>
        <div class="msg-last">${m.preview}</div>
      </div>
      <div class="msg-meta">
        <div class="msg-time">${m.time}</div>
        ${m.unread>0?`<div class="msg-unread">${m.unread}</div>`:''}
      </div>
    </div>`).join('');
}

function openConversation(id) {
  activeMsg = id;
  document.querySelectorAll('.msg-item').forEach(i=>i.classList.remove('active'));
  document.getElementById('msg-item-'+id).classList.add('active');
  const m = DATA.messages.find(msg=>msg.id===id);
  const panel = document.getElementById('chat-panel');
  panel.innerHTML = `
    <div class="chat-header">
      <div class="ava">${m.avatar}</div>
      <div>
        <div style="font-weight:700;font-size:14px;color:var(--navy)">${m.from}</div>
        <div style="font-size:11px;color:var(--green);display:flex;align-items:center;gap:4px"><span style="width:6px;height:6px;border-radius:50%;background:var(--green);display:inline-block"></span>Online</div>
      </div>
    </div>
    <div class="chat-messages" id="chat-msgs">
      ${m.conversation.map(c=>`
        <div class="msg-bubble-wrap${c.mine?' mine':''}">
          ${!c.mine?`<div class="ava ava-sm">${m.avatar}</div>`:''}
          <div>
            <div class="msg-bubble ${c.mine?'sent':'received'}">${escapeMsgText(c.text)}</div>
            <div class="msg-bubble-time">${c.time}</div>
          </div>
        </div>`).join('')}
    </div>
    <div class="chat-input-row">
      <input class="chat-input" id="chat-input-${id}" placeholder="Type a message..." onkeydown="if(event.key==='Enter')sendChatMsg(${id})">
      <button class="btn btn-primary" onclick="sendChatMsg(${id})">Send</button>
    </div>`;

  const msgs = document.getElementById('chat-msgs');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
}

function escapeMsgText(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\n/g, '<br>');
}

function sendChatMsg(id) {
  const input = document.getElementById('chat-input-'+id);
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  const thread = (DATA.messages || []).find(m => String(m.id) === String(id));
  if (!thread) return;
  if (!Array.isArray(thread.conversation)) thread.conversation = [];
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).replace(/^0/, '');
  thread.conversation.push({ sender: 'Me', text: text, time: time, mine: true });
  thread.preview = text;
  thread.unread = 0;
  input.value = '';
  openConversation(thread.id);
  renderMessages();
  refreshNotifications(false);
  showToast('Message sent to ' + thread.from + '.');
}

function filterConversations(value) {
  const query = String(value || '').toLowerCase().trim();
  (DATA.messages || []).forEach(m => {
    const item = document.getElementById('msg-item-' + m.id);
    if (!item) return;
    const match = !query || (m.from + ' ' + (m.preview || '')).toLowerCase().indexOf(query) !== -1;
    item.style.display = match ? '' : 'none';
  });
}
// ═══════════════════════════════════════════════
// ROOM & BED ALLOTMENT SYSTEM
// ═══════════════════════════════════════════════
function renderAllotments() {
  const tbody = document.getElementById('allotments-tbody');
  if (!tbody) return;
  const q = (document.getElementById('allotment-search')?.value || '').toLowerCase();
  const wardFilter = document.getElementById('ward-filter')?.value || 'All';
  const statusFilter = document.getElementById('allotment-status-filter')?.value || 'All';

  let list = DATA.allotments || [];
  if (q) {
    list = list.filter(a =>
      (a.patient_name || '').toLowerCase().includes(q) ||
      (a.room_number || '').toLowerCase().includes(q) ||
      (a.ward || '').toLowerCase().includes(q) ||
      (a.doctor_assigned || '').toLowerCase().includes(q)
    );
  }
  if (wardFilter !== 'All') {
    list = list.filter(a => a.ward === wardFilter);
  }
  if (statusFilter !== 'All') {
    list = list.filter(a => a.status === statusFilter);
  }

  const admittedCount = (DATA.allotments || []).filter(a => a.status === 'Admitted').length;
  const badge = document.getElementById('allotment-badge');
  if (badge) badge.textContent = admittedCount;
  const statOcc = document.getElementById('stat-occupied-beds');
  if (statOcc) statOcc.textContent = admittedCount;
  const statAvail = document.getElementById('stat-available-beds');
  if (statAvail) statAvail.textContent = Math.max(0, 18 - admittedCount);

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:36px;color:var(--slate-400)">No room allotments matching filters</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(a => {
    const isAdmitted = a.status === 'Admitted';
    const statusBadge = isAdmitted 
      ? `<span class="badge badge-confirmed" style="background:#DBEAFE;color:#0F766E">● Admitted</span>` 
      : `<span class="badge badge-cancelled" style="background:#F1F5F9;color:#64748B">✓ Discharged</span>`;
    
    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="ava ava-sm" style="background:linear-gradient(135deg,var(--teal),#0284c7)">${a.patient_name.split(' ').map(n=>n[0]).join('')}</div>
            <div>
              <div style="font-weight:600;color:var(--navy)">${a.patient_name}</div>
              <div style="font-size:11px;color:var(--slate-400)">Condition: ${a.condition || 'Observation'}</div>
            </div>
          </div>
        </td>
        <td>
          <div style="font-weight:600;color:var(--navy)">Room ${a.room_number}</div>
          <div style="font-size:11px;color:var(--teal)">${a.ward}</div>
        </td>
        <td>
          <span style="display:inline-block;padding:2px 8px;border-radius:6px;background:var(--slate-100);font-weight:600;font-size:12px;color:var(--slate-700)">${a.bed_number}</span>
        </td>
        <td>
          <div style="font-size:13px;font-weight:500">${a.doctor_assigned}</div>
        </td>
        <td>
          <div style="font-size:12px;color:var(--slate-500)">${a.admitted_date}</div>
        </td>
        <td>
          <div style="font-size:12px;color:var(--slate-500)">${a.expected_discharge || 'Ongoing'}</div>
        </td>
        <td>${statusBadge}</td>
        <td>
          <div style="display:flex;gap:6px">
            ${isAdmitted ? `
              <button class="action-btn" onclick="dischargePatient(${a.id})" title="Discharge patient and release bed" style="color:var(--red)">
                Discharge
              </button>
            ` : `
              <span style="font-size:11px;color:var(--slate-400)">Closed on ${a.discharged_date || 'Discharged'}</span>
            `}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function autoFillPatientData() {
  const sel = document.getElementById('modal-allot-patient');
  const opt = sel.options[sel.selectedIndex];
  const cond = opt.getAttribute('data-cond');
  if (cond) {
    document.getElementById('modal-allot-condition').value = cond;
  }
}

function updateRoomOptions() {
  const ward = document.getElementById('modal-allot-ward').value;
  const roomSel = document.getElementById('modal-allot-room');
  const wardRooms = {
    'Post-Op Recovery': [['205', 'Bed-A'], ['205', 'Bed-B']],
    'Cardiology Wing': [['201', 'Bed-A'], ['201', 'Bed-B'], ['202', 'Bed-A']],
    'Pediatric Wing': [['301', 'Bed-A'], ['301', 'Bed-B'], ['302', 'Bed-A']],
    'General Ward A': [['101', 'Bed-A'], ['101', 'Bed-B'], ['101', 'Bed-C'], ['102', 'Bed-A']],
    'Emergency ICU': [['108', 'Bed-A'], ['108', 'Bed-B']],
    'Deluxe VIP Suite': [['401', 'Bed-VIP'], ['402', 'Bed-VIP']]
  };
  const list = wardRooms[ward] || [['101', 'Bed-A']];
  roomSel.innerHTML = list.map(([r, b]) => `<option value="${r}|${b}">Room ${r} (${b})</option>`).join('');
}

async function submitNewAllotment() {
  const patientSel = document.getElementById('modal-allot-patient');
  const patientName = patientSel.value;
  const patientId = patientSel.options[patientSel.selectedIndex].getAttribute('data-id');
  const ward = document.getElementById('modal-allot-ward').value;
  const [roomNum, bedNum] = document.getElementById('modal-allot-room').value.split('|');
  const admDate = document.getElementById('modal-allot-date').value;
  const expDate = document.getElementById('modal-allot-exp').value;
  const doctor = document.getElementById('modal-allot-doctor').value;
  const condition = document.getElementById('modal-allot-condition').value;

  const payload = {
    patient_id: parseInt(patientId) || null,
    patient_name: patientName,
    room_number: roomNum,
    bed_number: bedNum,
    ward: ward,
    admitted_date: admDate,
    expected_discharge: expDate,
    doctor_assigned: doctor,
    condition: condition
  };

  try {
    const res = await fetch(`${BACKEND_URL}/api/allotments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const resp = await res.json();
      payload.id = resp.allotment_id;
    } else {
      payload.id = Date.now();
    }
  } catch (err) {
    payload.id = Date.now();
  }

  payload.status = 'Admitted';
  DATA.allotments.unshift(payload);

  closeModal('add-allotment-modal');
  renderAllotments();
  showToast(`Room ${roomNum} (${bedNum}) successfully allotted to ${patientName}!`);
  speak(`Room ${roomNum} has been allotted to patient ${patientName}.`);
}

async function dischargePatient(allotmentId) {
  const item = DATA.allotments.find(a => a.id === allotmentId);
  if (!item) return;

  if (!confirm(`Confirm discharge for ${item.patient_name} from Room ${item.room_number}? This will free the bed.`)) {
    return;
  }

  try {
    await fetch(`${BACKEND_URL}/api/allotments/${allotmentId}/discharge`, { method: 'POST' });
  } catch (err) {}

  item.status = 'Discharged';
  item.discharged_date = new Date().toISOString().slice(0, 10);
  renderAllotments();
  showToast(`${item.patient_name} discharged. Bed is now available.`);
  speak(`${item.patient_name} has been discharged and Room ${item.room_number} is now cleared.`);
}

async function fetchBackendAllotments(silent) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/allotments`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        DATA.allotments = data;
        renderAllotments();
        if (!silent) showToast('Synchronised with the SQLite database.');
        return true;
      }
    }
  } catch (err) {
    if (!silent) showToast('Backend offline or not reachable. Running on local in-memory store.');
  }
  return false;
}

// ═══════════════════════════════════════════════
// INIT — Currency, notifications, etc.
// ═══════════════════════════════════════════════
const INR_PER_UNIT = 60;
function inrAmount(amount) { return Number(amount || 0) * INR_PER_UNIT; }
function inr(amount, decimals) {
  const digits = decimals === undefined ? 0 : decimals;
  return '₹' + inrAmount(amount).toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}
function aiMoney(n) { return inr(n); }

function aiNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  const parsed = parseFloat(String(value == null ? '' : value).replace(/[^0-9.\-]/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

function aiAdmittedRows() {
  return (DATA.allotments || []).filter(a => a && String(a.status).toLowerCase() === 'admitted');
}

function aiBedStats() {
  const rooms = Array.isArray(DATA.rooms) ? DATA.rooms : [];
  const totalBeds = rooms.length
    ? rooms.reduce((sum, room) => sum + aiNumber(room.total_beds), 0)
    : 18;
  const occupied = aiAdmittedRows().length;
  return {
    occupied: occupied,
    available: Math.max(0, totalBeds - occupied),
    totalBeds: totalBeds
  };
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function renderDashboardStats() {
  const billing = DATA.billing || [];
  const billed = billing.reduce((s, b) => s + aiNumber(b.amount), 0);
  const paid = billing.filter(b => b.status === 'Paid').reduce((s, b) => s + aiNumber(b.amount), 0);
  const due = billed - paid;
  const patients = DATA.patients || [];
  const active = patients.filter(p => String(p.status).toLowerCase() === 'active').length;
  const appts = DATA.appointments || [];
  const pending = appts.filter(a => a.status === 'Pending').length;
  const beds = aiBedStats();
  const admitted = aiAdmittedRows().length;

  setText('dash-revenue', inr(paid));
  setText('dash-revenue-sub', inr(due) + ' still outstanding');
  setText('dash-patients', String(patients.length));
  setText('dash-patients-sub', active + ' active records');
  setText('dash-appts', String(appts.length));
  setText('dash-appts-sub', pending + ' awaiting confirmation');
  setText('dash-beds', String(beds ? beds.occupied : admitted));
  setText('dash-beds-sub', beds ? beds.available + ' of ' + beds.totalBeds + ' beds free' : admitted + ' admissions open');

  const nextAppt = appts.find(a => a.status === 'Confirmed') || appts[0];
  if (nextAppt) {
    setText('dash-next-appt-title', nextAppt.treatment + ' — ' + nextAppt.patient);
    setText('dash-next-appt-time', nextAppt.time + ' · ' + nextAppt.doctor);
  }
}
function renderBillingStats() {
  const billing = DATA.billing || [];
  const billed = billing.reduce((s, b) => s + aiNumber(b.amount), 0);
  const paid = billing.filter(b => b.status === 'Paid').reduce((s, b) => s + aiNumber(b.amount), 0);
  const dueRows = billing.filter(b => b.status !== 'Paid');
  setText('bill-total', inr(billed));
  setText('bill-total-sub', billing.length + ' invoices issued');
  setText('bill-paid', inr(paid));
  setText('bill-paid-sub', billing.filter(b => b.status === 'Paid').length + ' invoices settled');
  setText('bill-due', inr(billed - paid));
  setText('bill-due-sub', dueRows.length + ' invoices awaiting payment');
}

function resetBillingFilters() {
  const s = document.getElementById('bill-search');
  const st = document.getElementById('bill-status');
  if (s) s.value = '';
  if (st) st.value = 'all';
  renderBilling();
}

function renderBilling() {
  const tbody = document.getElementById('billing-tbody');
  if (!tbody) return;
  const q = ((document.getElementById('bill-search') || {}).value || '').toLowerCase().trim();
  const status = (document.getElementById('bill-status') || {}).value || 'all';
  const statusMap = { Paid: 'badge-green', Pending: 'badge-orange', Overdue: 'badge-red' };

  let rows = (DATA.billing || []).slice();
  if (status !== 'all') rows = rows.filter(b => b.status === status);
  if (q) rows = rows.filter(b => (b.id + ' ' + b.patient + ' ' + b.doctor + ' ' + b.treatment).toLowerCase().indexOf(q) !== -1);

  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="padding:28px;text-align:center;color:var(--slate-400);font-size:12.5px">No invoices match these filters.</td></tr>';
  } else {
    tbody.innerHTML = rows.map(b => `
      <tr>
        <td><span style="font-weight:600;font-family:var(--font-mono);font-size:11.5px;color:var(--teal)">${b.id}</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="ava ava-sm">${b.patient.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
            <span style="font-weight:500">${b.patient}</span>
          </div>
        </td>
        <td style="color:var(--slate-500)">${b.date}</td>
        <td>${b.treatment}</td>
        <td style="font-size:12px;color:var(--slate-500)">${b.doctor}</td>
        <td style="font-weight:600;font-variant-numeric:tabular-nums">${inr(b.amount)}</td>
        <td><span class="badge ${statusMap[b.status]}">${b.status}</span></td>
        <td>
          <div style="display:flex;gap:4px">
            <button class="btn btn-secondary btn-sm" onclick="openInvoice('${b.id}')">View</button>
            ${b.status !== 'Paid'
              ? `<button class="btn btn-primary btn-sm" onclick="markInvoicePaid('${b.id}')">Mark paid</button>`
              : `<button class="btn btn-secondary btn-sm" onclick="printInvoiceById('${b.id}')">Print</button>`}
          </div>
        </td>
      </tr>`).join('');
  }
  renderBillingStats();
  renderDashboardStats();
}

function markInvoicePaid(id) {
  const invoice = (DATA.billing || []).find(b => String(b.id) === String(id));
  if (!invoice) return;
  if (invoice.status === 'Paid') { showToast('Invoice ' + id + ' is already paid.'); return; }
  invoice.status = 'Paid';
  renderBilling();
  renderBillingStats();
  refreshNotifications(true);
  showToast('Invoice ' + id + ' marked as paid · ' + inr(invoice.amount));
}

function stockLevel(item) {
  const stock = aiNumber(item.stock);
  const reorder = aiNumber(item.reorder);
  if (stock <= 0) return 'CRITICAL';
  if (reorder > 0 && stock <= reorder * 0.5) return 'CRITICAL';
  if (reorder > 0 && stock <= reorder) return 'LOW';
  return 'OK';
}

function aiInventoryRows() {
  return (DATA.inventory || []).map(item => {
    const row = {
      id: item.id,
      name: item.name || '',
      category: item.category || 'General',
      unit: item.unit || 'units',
      stock: aiNumber(item.stock),
      maxStock: aiNumber(item.maxStock),
      reorder: aiNumber(item.reorder),
      price: aiNumber(item.price)
    };
    row.level = stockLevel(row);
    return row;
  });
}

function renderInventoryStats() {
  const items = aiInventoryRows();
  const low = items.filter(i => i.level === 'LOW').length;
  const critical = items.filter(i => i.level === 'CRITICAL').length;
  setText('inv-total', String(items.length));
  setText('inv-low', String(low));
  setText('inv-critical', String(critical));
}

function populateInventoryCategories() {
  const select = document.getElementById('inv-category');
  if (!select || select.dataset.filled === '1') return;
  const categories = [];
  (DATA.inventory || []).forEach(i => { if (categories.indexOf(i.category) === -1) categories.push(i.category); });
  categories.sort().forEach(c => {
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    select.appendChild(opt);
  });
  select.dataset.filled = '1';
}

function renderInventory() {
  const tbody = document.getElementById('inventory-tbody');
  if (!tbody) return;
  populateInventoryCategories();
  const q = ((document.getElementById('inv-search') || {}).value || '').toLowerCase().trim();
  const category = (document.getElementById('inv-category') || {}).value || 'all';
  const status = (document.getElementById('inv-status') || {}).value || 'all';
  const badge = { OK: 'badge-green', LOW: 'badge-orange', CRITICAL: 'badge-red' };

  let items = aiInventoryRows();
  if (category !== 'all') items = items.filter(i => i.category === category);
  if (status !== 'all') items = items.filter(i => i.level === status);
  if (q) items = items.filter(i => i.name.toLowerCase().indexOf(q) !== -1 || i.category.toLowerCase().indexOf(q) !== -1);

  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="padding:28px;text-align:center;color:var(--slate-400);font-size:12.5px">No medicines match these filters.</td></tr>';
  } else {
    tbody.innerHTML = items.map(item => {
      const pct = Math.max(0, Math.min(100, Math.round((item.stock / (item.maxStock || 1)) * 100)));
      const cls = item.level === 'OK' ? 'stock-ok' : item.level === 'LOW' ? 'stock-low' : 'stock-critical';
      return `
        <tr>
          <td>
            <div style="font-weight:600;font-size:13px">${item.name}</div>
            <div style="font-size:11px;color:var(--slate-400)">${item.stock} ${item.unit} on hand</div>
          </td>
          <td><span class="badge badge-blue">${item.category}</span></td>
          <td style="min-width:140px">
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--slate-500);margin-bottom:3px">
              <span>${item.stock} ${item.unit}</span><span>${pct}%</span>
            </div>
            <div class="stock-bar"><div class="stock-fill ${cls}" style="width:${pct}%"></div></div>
          </td>
          <td style="font-weight:600;font-variant-numeric:tabular-nums">${inr(item.price, 2)}</td>
          <td>${item.reorder} ${item.unit}</td>
          <td><span class="badge ${badge[item.level]}">${item.level}</span></td>
          <td>
            <div style="display:flex;gap:4px">
              <button class="btn btn-primary btn-sm" onclick="restockItem(${item.id})">Restock</button>
              <button class="btn btn-secondary btn-sm" onclick="showItemHistory(${item.id})">Details</button>
            </div>
          </td>
        </tr>`;
    }).join('');
  }
  renderInventoryStats();
}

function restockItem(id) {
  const item = (DATA.inventory || []).find(i => String(i.id) === String(id));
  if (!item) return;
  const target = aiNumber(item.maxStock);
  const add = Math.max(0, target - aiNumber(item.stock));
  if (!add) { showToast(item.name + ' is already at full stock.'); return; }
  item.stock = target;
  item.status = stockLevel(item);
  renderInventory();
  refreshNotifications(true);
  showToast('Restocked ' + item.name + ' · +' + add + ' ' + item.unit + ' (' + inr(add * aiNumber(item.price)) + ')');
}

function showItemHistory(id) {
  const item = aiInventoryRows().find(i => String(i.id) === String(id));
  if (!item) return;
  openModal('department-modal');
  document.getElementById('department-title').textContent = item.name;
  document.getElementById('department-body').innerHTML = `
    <div class="grid-2" style="gap:10px;margin-bottom:12px">
      <div><div class="micro">Stock on hand</div><div style="font-weight:600">${item.stock} ${item.unit}</div></div>
      <div><div class="micro">Reorder level</div><div style="font-weight:600">${item.reorder} ${item.unit}</div></div>
      <div><div class="micro">Category</div><div style="font-weight:600">${item.category}</div></div>
      <div><div class="micro">Unit price</div><div style="font-weight:600">${inr(item.price, 2)}</div></div>
      <div><div class="micro">Stock value</div><div style="font-weight:600">${inr(item.stock * item.price)}</div></div>
      <div><div class="micro">Status</div><div style="font-weight:600">${item.level}</div></div>
    </div>
    <div style="font-size:11.5px;color:var(--slate-500);line-height:1.6">
      Stock levels are recalculated from the quantity on hand against the reorder threshold on every render, so the
      status always matches the figure above.
    </div>`;
}

// ── Notifications ─────────────────────────────────────────
let NOTIFICATIONS = [];
let NOTIF_READ = new Set();
try { NOTIF_READ = new Set(JSON.parse(localStorage.getItem('careos-notif-read') || '[]')); } catch (e) { NOTIF_READ = new Set(); }

function saveNotifRead() {
  try { localStorage.setItem('careos-notif-read', JSON.stringify([...NOTIF_READ].slice(-200))); } catch (e) {}
}

function buildNotifications() {
  const items = [];
  aiInventoryRows().forEach(item => {
    if (item.level === 'OK') return;
    items.push({
      id: 'stock-' + item.id,
      kind: item.level === 'CRITICAL' ? 'critical' : 'warning',
      icon: '💊',
      title: item.name + (item.level === 'CRITICAL' ? ' is critically low' : ' is running low'),
      detail: item.stock + ' ' + item.unit + ' left · reorder at ' + item.reorder + ' · ' + item.category,
      page: 'inventory'
    });
  });
  (DATA.billing || []).forEach(b => {
    if (b.status === 'Paid') return;
    items.push({
      id: 'inv-' + b.id,
      kind: b.status === 'Overdue' ? 'critical' : 'warning',
      icon: '₹',
      title: 'Invoice ' + b.id + ' is ' + b.status.toLowerCase(),
      detail: b.patient + ' · ' + inr(b.amount) + ' · ' + b.treatment,
      page: 'billing'
    });
  });
  (DATA.appointments || []).forEach(a => {
    if (a.status !== 'Pending') return;
    items.push({
      id: 'appt-' + a.id,
      kind: 'info',
      icon: '📅',
      title: 'Appointment awaiting confirmation',
      detail: a.patient + ' with ' + a.doctor + ' at ' + a.time + ' (' + a.treatment + ')',
      page: 'appointments'
    });
  });
  aiAdmittedRows().forEach(a => {
    items.push({
      id: 'adm-' + a.id,
      kind: 'info',
      icon: '🛏️',
      title: a.patient_name + ' is in Room ' + a.room_number,
      detail: a.ward + ' · ' + a.doctor_assigned + ' · expected discharge ' + (a.expected_discharge || 'not set'),
      page: 'allotments'
    });
  });
  (DATA.messages || []).forEach(m => {
    if (!m.unread) return;
    items.push({
      id: 'msg-' + m.id,
      kind: 'info',
      icon: '✉️',
      title: m.unread + ' unread message' + (m.unread > 1 ? 's' : '') + ' from ' + m.from,
      detail: m.preview,
      page: 'messages'
    });
  });
  // Only administrators see emergency alerts in the notification panel.
  if (isAdministrator()) {
    EMERGENCIES.forEach(e => {
      const isActive = String(e.status).toLowerCase() === 'active';
      const acc = e.accuracy != null ? ' · ±' + Number(e.accuracy).toFixed(1) + ' m' : '';
      const loc = e.location_available ? ('location ' + (Number(e.lat).toFixed(4) + ', ' + Number(e.lon).toFixed(4)) + acc) : 'location unavailable';
      const time = e.created_at ? new Date(e.created_at).toLocaleString() : '—';
      items.push({
        id: 'emergency-' + e.id,
        kind: isActive ? 'critical' : 'info',
        icon: '🆘',
        title: 'Emergency alert — ' + escapeHtml(e.patient_name),
        detail: 'Raised ' + time + ' · status: ' + e.status + ' · ' + loc,
        page: 'emergency'
      });
    });
  }
  const order = { critical: 0, warning: 1, info: 2 };
  return items.sort((a, b) => order[a.kind] - order[b.kind]);
}

function refreshNotifications(announce) {
  const previous = new Set(NOTIFICATIONS.map(n => n.id));
  NOTIFICATIONS = buildNotifications();
  const unread = NOTIFICATIONS.filter(n => !NOTIF_READ.has(n.id));

  const count = document.getElementById('notif-count');
  const dot = document.getElementById('notif-dot');
  if (count) {
    count.hidden = unread.length === 0;
    count.textContent = unread.length > 9 ? '9+' : String(unread.length);
  }
  if (dot) dot.hidden = unread.length === 0;

  const bell = document.getElementById('notif-btn');
  if (bell) {
    bell.title = unread.length
      ? unread.length + ' unread alert' + (unread.length > 1 ? 's' : '') + ' · ' + NOTIFICATIONS[0].title
      : 'Notifications — all clear';
  }

  if (announce) {
    const fresh = NOTIFICATIONS.filter(n => !previous.has(n.id) && !NOTIF_READ.has(n.id));
    if (fresh.length === 1) {
      showToast(fresh[0].title + ' — ' + fresh[0].detail);
    } else if (fresh.length > 1) {
      showToast(fresh.length + ' new alerts — ' + fresh[0].title + '; ' + fresh[1].title);
    }
    if (fresh.length && bell) {
      bell.classList.remove('ping');
      void bell.offsetWidth;
      bell.classList.add('ping');
    }
  }
  const modal = document.getElementById('notifications-modal');
  if (modal && modal.classList.contains('open')) renderNotificationList();
  renderEmergencyBanner();
}

function renderNotificationList() {
  const list = document.getElementById('notif-list');
  if (!list) return;
  const unread = NOTIFICATIONS.filter(n => !NOTIF_READ.has(n.id)).length;
  setText('notif-summary', NOTIFICATIONS.length + ' alerts · ' + unread + ' unread');
  if (!NOTIFICATIONS.length) {
    list.innerHTML = '<div class="notif-empty">Nothing needs your attention right now.</div>';
    return;
  }
  list.innerHTML = NOTIFICATIONS.map(n => {
    const read = NOTIF_READ.has(n.id);
    const tone = n.kind === 'critical' ? 'background:#FEE2E2' : n.kind === 'warning' ? 'background:#FEF3C7' : 'background:#EFF6FF';
    return `<button class="notif-row ${read ? 'read' : 'unread'}" onclick="openNotification('${n.id}')">
      <span class="ndot"></span>
      <span class="notif-ico" style="${tone}">${n.icon}</span>
      <span style="flex:1">
        <span class="notif-title" style="display:block">${n.title}</span>
        <span class="notif-detail" style="display:block">${n.detail}</span>
      </span>
    </button>`;
  }).join('');
}

function openNotificationsModal() {
  refreshNotifications(false);
  renderNotificationList();
  openModal('notifications-modal');
}

function openNotification(id) {
  const item = NOTIFICATIONS.find(n => n.id === id);
  if (!item) return;
  NOTIF_READ.add(id);
  saveNotifRead();
  refreshNotifications(false);
  renderNotificationList();
  closeModal('notifications-modal');
  if (item.page === 'emergency') openEmergencyPanel();
  else navTo(item.page, null);
  if (item.page === 'billing' && item.id.indexOf('inv-') === 0) openInvoice(item.id.replace('inv-', ''));
}

function markAllNotificationsRead() {
  NOTIFICATIONS.forEach(n => NOTIF_READ.add(n.id));
  saveNotifRead();
  refreshNotifications(false);
  renderNotificationList();
  showToast('All notifications marked as read.');
}
// ── Global search ─────────────────────────────────────────
function closeSearch() {
  const box = document.getElementById('search-results');
  if (box) box.classList.remove('open');
  const hm = document.getElementById('hm-search-results');
  if (hm) hm.classList.remove('open');
}

function runSearch(value, resultsId) {
  const box = document.getElementById(resultsId || 'search-results');
  if (!box) return;
  const q = String(value || '').toLowerCase().trim();
  if (!q) { box.innerHTML = ''; box.classList.remove('open'); return; }

  const rows = [];
  const isAdmin = isAdministrator();
  (DATA.patients || []).filter(p => p.name.toLowerCase().indexOf(q) !== -1 || String(p.id).indexOf(q) === 0).slice(0, 4)
    .forEach(p => rows.push({ icon: '👤', title: p.name, sub: 'Patient · ID #' + p.id + ' · ' + p.age + 'y', call: `searchGoPatient(${p.id})` }));
  (DATA.doctors || []).filter(d => d.name.toLowerCase().indexOf(q) !== -1 || d.specialty.toLowerCase().indexOf(q) !== -1).slice(0, 3)
    .forEach(d => rows.push({ icon: '🩺', title: d.name, sub: 'Doctor · ' + d.specialty, call: `searchGoDoctor(${d.id})` }));
  // Regular users must not see billing/inventory through search.
  if (isAdmin) {
    (DATA.billing || []).filter(b => b.id.toLowerCase().indexOf(q) !== -1 || b.patient.toLowerCase().indexOf(q) !== -1).slice(0, 3)
      .forEach(b => rows.push({ icon: '₹', title: b.id + ' · ' + inr(b.amount), sub: b.patient + ' · ' + b.status, call: `searchGoInvoice('${b.id}')` }));
    aiInventoryRows().filter(i => i.name.toLowerCase().indexOf(q) !== -1).slice(0, 3)
      .forEach(i => rows.push({ icon: '💊', title: i.name, sub: i.stock + ' ' + i.unit + ' · ' + i.level, call: `searchGoMedicine('${encodeURIComponent(i.name)}')` }));
  }

  box.innerHTML = rows.length
    ? rows.map(r => `<button class="search-row" onclick="${r.call}">
        <span class="s-ico">${r.icon}</span>
        <span style="flex:1"><span class="s-title">${r.title}</span><br><span class="s-sub">${r.sub}</span></span>
      </button>`).join('')
    : '<div class="search-empty">No patients, doctors, invoices or medicines match that search.</div>';
  box.classList.add('open');
}

function searchGoPatient(id) { closeSearch(); navTo('patients', null); showPatientDetail(id); }
function searchGoDoctor(id) { closeSearch(); navTo('doctors', null); showDocDetail(id); }
function searchGoInvoice(id) { closeSearch(); navTo('billing', null); openInvoice(id); }
function searchGoMedicine(name) {
  closeSearch(); navTo('inventory', null);
  const input = document.getElementById('inv-search');
  if (input) { input.value = decodeURIComponent(name); renderInventory(); }
}

// ── Account menu + sign out ───────────────────────────────
function toggleUserMenu(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById('user-dropdown');
  const btn = document.getElementById('user-menu-btn');
  if (!menu) return;
  const open = menu.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeUserMenu() {
  const menu = document.getElementById('user-dropdown');
  const btn = document.getElementById('user-menu-btn');
  if (menu) menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// ═══════════════════════════════════════════════
// ADMIN AUTHENTICATION
// Email + password sign-in. The credential is stored as a hash,
// and the session persists on this device until you log out.
const AUTH_ACCOUNT_KEY = 'careos-admin-account';
const AUTH_SESSION_KEY = 'careos-admin-session';
const AUTH_LAST_EMAIL_KEY = 'careos-last-email';
const DEFAULT_ADMIN = {
  name: 'Srinith',
  email: 'srinithcm@gmail.com',
  role: 'Hospital Administrator',
  password: '7800'
};

// Demo user account (hardcoded demo credentials, local development only).
// Not suitable for production; exists so the login flow can be exercised.
const DEMO_USER = {
  name: 'Demo User',
  email: 'demo@careos.local',
  role: 'Clinical User',
  password: 'demo1234'
};

function authStore(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) { return null; }
  return value;
}

function hashPassword(value) {
  if (window.crypto && window.crypto.subtle && window.TextEncoder) {
    return window.crypto.subtle
      .digest('SHA-256', new TextEncoder().encode(value))
      .then(function (buffer) {
        return Array.prototype.map.call(new Uint8Array(buffer), function (b) {
          return b.toString(16).padStart(2, '0');
        }).join('');
      })
      .catch(function () { return fallbackHash(value); });
  }
  return Promise.resolve(fallbackHash(value));
}

function fallbackHash(value) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < value.length; i++) {
    h1 ^= value.charCodeAt(i); h1 = Math.imul(h1, 16777619) >>> 0;
    h2 = Math.imul(h2 ^ value.charCodeAt(i), 2246822519) >>> 0;
  }
  return 'local-' + h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
}

function readAccount() {
  try { return JSON.parse(authStore(AUTH_ACCOUNT_KEY) || 'null'); } catch (e) { return null; }
}

function saveAccount(account) {
  authStore(AUTH_ACCOUNT_KEY, JSON.stringify(account));
}

function ensureAdminAccount() {
  const existing = readAccount();
  if (existing && existing.email && existing.hash &&
      String(existing.email).toLowerCase() === DEFAULT_ADMIN.email.toLowerCase()) {
    return Promise.resolve(existing);
  }
  try {
    localStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_LAST_EMAIL_KEY);
  } catch (e) {}
  return hashPassword(DEFAULT_ADMIN.password).then(function (hash) {
    const account = {
      name: DEFAULT_ADMIN.name,
      email: DEFAULT_ADMIN.email,
      role: DEFAULT_ADMIN.role,
      hash: hash,
      createdAt: new Date().toISOString()
    };
    saveAccount(account);
    return account;
  });
}

function readSession() {
  try { return JSON.parse(authStore(AUTH_SESSION_KEY) || 'null'); } catch (e) { return null; }
}

function currentUserRole() {
  const session = readSession();
  return session ? String(session.role || '').toLowerCase() : '';
}

function isAdministrator() {
  return currentUserRole() === 'administrator' || currentUserRole() === 'hospital administrator';
}

function currentUserEmail() {
  const session = readSession();
  return session ? String(session.email || '').toLowerCase() : '';
}

function initialsOf(name) {
  return String(name || '')
    .replace(/^Dr\.?\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .map(function (part) { return part[0]; })
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'AD';
}

function applyIdentity(user) {
  const name = user.name || DEFAULT_ADMIN.name;
  const mail = user.email || DEFAULT_ADMIN.email;
  const role = user.role || DEFAULT_ADMIN.role;
  const initials = initialsOf(name);

  const sidebarName = document.querySelector('.sidebar-user-name');
  const sidebarRole = document.querySelector('.sidebar-user-role');
  const sidebarAva = document.querySelector('.sidebar-user-ava');
  if (sidebarName) sidebarName.textContent = name;
  if (sidebarRole) sidebarRole.textContent = role;
  if (sidebarAva) sidebarAva.textContent = initials;

  const topAva = document.querySelector('.user-menu .user-ava');
  const topName = document.querySelector('.user-info .name');
  const topRole = document.querySelector('.user-info .role');
  if (topAva) topAva.textContent = initials;
  if (topName) topName.textContent = name;
  if (topRole) topRole.textContent = role;

  const dropAva = document.querySelector('.user-dropdown-head .ava');
  const dropName = document.querySelector('.user-dropdown-name');
  const dropMail = document.querySelector('.user-dropdown-mail');
  if (dropAva) dropAva.textContent = initials;
  if (dropName) dropName.textContent = name;
  if (dropMail) dropMail.textContent = mail;

  applyRoleBasedNav();
}

function applyRoleBasedNav() {
  const adminOnly = ['appointments', 'billing', 'inventory', 'departments', 'allotments'];
  const userOnlyPages = ['overview', 'patients', 'schedule', 'ai-assistant', 'emergency', 'dashboard'];
  const role = currentUserRole();
  const isAdmin = isAdministrator();

  document.querySelectorAll('.nav-item').forEach(function (item) {
    const page = item.getAttribute('data-page');
    if (!page) return;
    if (!isAdmin && adminOnly.indexOf(page) !== -1) {
      item.style.display = 'none';
    } else {
      item.style.display = '';
    }
  });

  // Also hide the sidebar-promo "Talk to Mr.Care" button? No, users can access AI assistant.
  // Hide the Emergency section header if no emergency nav item visible (admin only case handled above)
  const emergencySection = document.querySelector('.nav-section');
  // Keep all nav sections; individual items are hidden/shown.
}

function authError(message) {
  const box = document.getElementById('auth-error');
  const text = document.getElementById('auth-error-text');
  if (!box || !text) return;
  text.textContent = message;
  box.classList.add('show');
  const card = document.getElementById('auth-pane-inner');
  if (card) {
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  }
  const email = document.getElementById('auth-email');
  const password = document.getElementById('auth-password');
  if (email && password) {
    const field = (email.value.trim() ? password : email);
    const wrap = document.getElementById(field === password ? 'auth-password-wrap' : 'auth-email-wrap');
    if (wrap) wrap.classList.add('has-error');
    field.focus();
  }
}

function clearAuthError() {
  const box = document.getElementById('auth-error');
  if (box) box.classList.remove('show');
  ['auth-email-wrap', 'auth-password-wrap'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('has-error');
  });
}

function togglePasswordVisibility() {
  const input = document.getElementById('auth-password');
  const button = document.getElementById('auth-eye');
  if (!input) return;
  const showing = input.type === 'text';
  input.type = showing ? 'password' : 'text';
  if (button) {
    button.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    button.classList.toggle('is-on', !showing);
  }
  input.focus();
}

function fillDemoCredentials() {
  const email = document.getElementById('auth-email');
  const password = document.getElementById('auth-password');
  if (email) email.value = DEFAULT_ADMIN.email;
  if (password) password.value = DEFAULT_ADMIN.password;
  clearAuthError();
  if (password) password.focus();
}

const AUTH_HELP = {
  forgot: 'Password recovery is handled by the hospital IT desk (ext. 2200). Your session stays on this device until you log out.',
  google: 'Google sign-in is not connected in this build. Use your administrator email and password above.',
  facebook: 'Facebook sign-in is not connected in this build. Use your administrator email and password above.',
  register: 'Administrator accounts are provisioned by IT — ask them to create your CARE OS login.'
};

function authHelp(kind) {
  if (kind === 'register') {
    openRegisterModal();
    return;
  }
  const note = document.getElementById('auth-provider-note');
  if (!note) return;
  note.textContent = AUTH_HELP[kind] || '';
  note.classList.add('show');
  if (kind === 'forgot') {
    const email = document.getElementById('auth-email');
    if (email && email.value) email.focus();
    else if (email) email.focus();
  }
}

function openRegisterModal() {
  closeUserMenu();
  const err = document.getElementById('reg-error');
  if (err) err.style.display = 'none';
  ['reg-name', 'reg-email', 'reg-role', 'reg-password', 'reg-password-confirm'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const role = document.getElementById('reg-role');
  if (role) role.value = 'Hospital Administrator';
  const modal = document.getElementById('register-modal');
  if (modal) modal.classList.add('open');
  const name = document.getElementById('reg-name');
  if (name) name.focus();
}

async function submitRegistration() {
  const name = (document.getElementById('reg-name') || {}).value || '';
  const email = ((document.getElementById('reg-email') || {}).value || '').trim().toLowerCase();
  const role = (document.getElementById('reg-role') || {}).value || 'Hospital Administrator';
  const password = (document.getElementById('reg-password') || {}).value || '';
  const confirm = (document.getElementById('reg-password-confirm') || {}).value || '';
  const errBox = document.getElementById('reg-error');

  if (!name) { showRegError('Please enter your full name.'); return; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showRegError('Enter a valid email address.'); return; }
  if (!role) { showRegError('Please enter your role.'); return; }
  if (password.length < 4) { showRegError('Password must be at least 4 characters long.'); return; }
  if (password !== confirm) { showRegError('Passwords do not match.'); return; }

  try {
    const existing = readAccount();
    if (existing && String(existing.email).toLowerCase() === email) {
      showRegError('An account with this email already exists. Sign in instead.');
      return;
    }
    const hash = await hashPassword(password);
    const account = {
      name: name.trim(),
      email: email,
      role: role,
      hash: hash,
      createdAt: new Date().toISOString()
    };
    saveAccount(account);
    const session = {
      email: account.email,
      name: account.name,
      role: account.role,
      signedInAt: new Date().toISOString()
    };
    authStore(AUTH_SESSION_KEY, JSON.stringify(session));
    authStore(AUTH_LAST_EMAIL_KEY, account.email);
    applyIdentity(account);
    closeModal('register-modal');
    hideAuthScreen();
    showToast('Account created for ' + account.name + '. Signed in.');
  } catch (e) {
    showRegError('Registration failed. Please try again.');
    console.error('[register]', e);
  }
}

function showRegError(message) {
  const box = document.getElementById('reg-error');
  if (!box) return;
  box.textContent = message;
  box.style.display = 'block';
}

function setAuthBusy(busy) {
  const submit = document.getElementById('auth-submit');
  const label = document.getElementById('auth-submit-label');
  if (!submit) return;
  submit.disabled = busy;
  if (label) label.textContent = busy ? 'Checking credentials…' : 'Login';
}

function showAuthScreen() {
  const screen = document.getElementById('auth-screen');
  if (screen) screen.classList.add('open');
  document.body.classList.add('signed-out');
  closeUserMenu();
}

function hideAuthScreen() {
  const screen = document.getElementById('auth-screen');
  if (screen) screen.classList.remove('open');
  document.body.classList.remove('signed-out');
}

function handleLogin(event) {
  if (event) event.preventDefault();
  clearAuthError();

  const emailField = document.getElementById('auth-email');
  const passwordField = document.getElementById('auth-password');
  const email = (emailField ? emailField.value : '').trim().toLowerCase();
  const password = passwordField ? passwordField.value : '';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    authError('Enter a valid email address, for example srinithcm@gmail.com.');
    return;
  }
  if (password.length < 4) {
    authError('Your password must be at least 4 characters long.');
    return;
  }

  setAuthBusy(true);
  // Check against the stored administrator account first, then the demo user.
  Promise.resolve().then(function () {
    return ensureAdminAccount().then(function (account) {
      return { kind: 'admin', account: account };
    });
  }).then(function (result) {
    return hashPassword(password).then(function (hash) {
      const acct = result.account;
      if (email === String(acct.email).toLowerCase() && hash === acct.hash) {
        const session = {
          email: acct.email,
          name: acct.name,
          role: acct.role,
          signedInAt: new Date().toISOString()
        };
        authStore(AUTH_SESSION_KEY, JSON.stringify(session));
        authStore(AUTH_LAST_EMAIL_KEY, acct.email);
        if (passwordField) passwordField.value = '';
        applyIdentity(acct);
        setAuthBusy(false);
        hideAuthScreen();
        showToast('Signed in as ' + acct.name + '.');
        const firstField = document.getElementById('ai-input');
        if (firstField && window.innerWidth > 768) firstField.blur();
        return;
      }
      // Fall back to the demo user account.
      if (email === DEMO_USER.email.toLowerCase()) {
        const demoHash = hashPassword(DEMO_USER.password);
        Promise.resolve(demoHash).then(function (demoHashVal) {
          if (hash === demoHashVal) {
            const session = {
              email: DEMO_USER.email,
              name: DEMO_USER.name,
              role: DEMO_USER.role,
              signedInAt: new Date().toISOString()
            };
            authStore(AUTH_SESSION_KEY, JSON.stringify(session));
            authStore(AUTH_LAST_EMAIL_KEY, DEMO_USER.email);
            if (passwordField) passwordField.value = '';
            applyIdentity(DEMO_USER);
            setAuthBusy(false);
            hideAuthScreen();
            showToast('Signed in as ' + DEMO_USER.name + '.');
            const firstField = document.getElementById('ai-input');
            if (firstField && window.innerWidth > 768) firstField.blur();
            return;
          }
          setAuthBusy(false);
          authError('That email and password do not match an administrator or demo account.');
        });
        return;
      }
      setAuthBusy(false);
      authError('That email and password do not match an administrator or demo account.');
    });
  }).catch(function () {
    setAuthBusy(false);
    authError('Sign in could not be completed. Please try again.');
  });
}

function signOut() {
  try { localStorage.removeItem(AUTH_SESSION_KEY); } catch (e) {}
  // Drop in-memory emergency state so the next account cannot see the previous one's alerts.
  EMERGENCIES = [];
  EMERGENCY_RENDER_SIG = '';
  EMERGENCY_BANNER_SIG = '';
  EMERGENCY_BANNER_DISMISSED.clear();
  stopEmergencyLocationUpdates();
  const emergencyBody = emergencyPageBody();
  if (emergencyBody) emergencyBody.innerHTML = '';
  const emergencyBanner = document.getElementById('emergency-banner');
  if (emergencyBanner) { emergencyBanner.classList.remove('show'); emergencyBanner.innerHTML = ''; }
  closeUserMenu();
  document.querySelectorAll('.modal-overlay.open').forEach(function (modal) { modal.classList.remove('open'); });
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  showAuthScreen();
  clearAuthError();
  const password = document.getElementById('auth-password');
  if (password) password.value = '';
  showToast('Signed out of CARE OS AI.');
}

function logout() { signOut(); }

let AUTH_READY = null;

function bootstrapAuth(options) {
  const autoOpen = options && options.autoOpen;
  AUTH_READY = ensureAdminAccount().then(function (account) {
    const session = readSession();
    const valid = session && String(session.email).toLowerCase() === String(account.email).toLowerCase();
    if (valid) {
      applyIdentity(account);
      hideAuthScreen();
      return true;
    }
    // No valid session: always show the login screen. Never auto-sign-in.
    applyIdentity(account);
    const emailField = document.getElementById('auth-email');
    let remembered = null;
    try { remembered = localStorage.getItem(AUTH_LAST_EMAIL_KEY); } catch (e) {}
    if (emailField) emailField.value = remembered || account.email;
    showAuthScreen();
    setTimeout(function () {
      const field = document.getElementById('auth-password');
      if (field) field.focus();
    }, 220);
    return false;
  });
  return AUTH_READY;
}
// ── Sidebar: collapse to a rail, slide the active marker ──
let navCollapsed = false;
try { navCollapsed = localStorage.getItem('careos-nav-collapsed') === '1'; } catch (e) {}

function moveNavIndicator() {
  const indicator = document.getElementById('nav-indicator');
  const active = document.querySelector('.nav-item.active');
  if (!indicator || !active) return;
  if (document.body.classList.contains('nav-collapsed') || window.innerWidth <= 768) {
    indicator.style.opacity = '0';
    return;
  }
  indicator.style.height = Math.max(24, active.offsetHeight - 6) + 'px';
  indicator.style.transform = 'translateY(' + (active.offsetTop + 3) + 'px)';
  indicator.style.opacity = '1';
}

function applyNavCollapsed() {
  const collapsed = navCollapsed && window.innerWidth > 768;
  document.body.classList.toggle('nav-collapsed', collapsed);
  const btn = document.getElementById('menuBtn');
  if (btn) btn.setAttribute('aria-label', collapsed ? 'Expand menu' : 'Collapse menu');
  document.querySelectorAll('.nav-item').forEach(item => {
    const label = item.getAttribute('data-page') || '';
    const badge = item.querySelector('.nav-badge');
    item.title = collapsed ? (label.charAt(0).toUpperCase() + label.slice(1).replace('-', ' ')) : '';
    if (badge) badge.style.display = collapsed ? 'none' : '';
  });
  moveNavIndicator();
}

function toggleSidebar() {
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.toggle('open');
    return;
  }
  navCollapsed = !navCollapsed;
  try { localStorage.setItem('careos-nav-collapsed', navCollapsed ? '1' : '0'); } catch (e) {}
  applyNavCollapsed();
}

const _originalNavTo = navTo;
navTo = function (page, el) {
  if (!document.getElementById('page-' + page)) return;
  // Role-based access: regular users cannot open admin-only pages.
  const adminOnlyPages = ['appointments', 'billing', 'inventory', 'departments', 'allotments'];
  if (!isAdministrator() && adminOnlyPages.indexOf(page) !== -1) {
    showToast('This area is restricted to administrators.');
    return;
  }
  _originalNavTo(page, el);
  moveNavIndicator();
  closeSearch();
  closeUserMenu();
  if (window.innerWidth <= 768) document.getElementById('sidebar').classList.remove('open');
  if (page !== 'emergency' && !isAdministrator()) stopEmergencyLocationUpdates();
  if (page === 'emergency') refreshEmergencyState(false);
  if (page === 'billing') renderBilling();
  if (page === 'inventory') renderInventory();
  if (page === 'dashboard') renderDashboardStats();
  scrollPageToTop();
};

function scrollPageToTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch (e) { window.scrollTo(0, 0); }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  const content = document.querySelector('.content');
  if (content) content.scrollTop = 0;
}

// ── Appointments: reschedule actually moves the booking ───
function shiftDateLabel(label, days) {
  const parsed = new Date(label);
  if (isNaN(parsed)) return label;
  parsed.setDate(parsed.getDate() + days);
  const text = parsed.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  return text.replace(/^0/, '');
}

function rescheduleAppointment(id) {
  const appt = (DATA.appointments || []).find(a => String(a.id) === String(id));
  if (!appt) return;
  if (appt.status === 'Cancelled') { showToast('Cancelled appointments cannot be moved. Book a new slot instead.'); return; }
  appt.date = shiftDateLabel(appt.date, 1);
  appt.status = 'Confirmed';
  renderAppointments();
  refreshNotifications(false);
  showToast('Appointment #' + id + ' moved to ' + appt.date + ' at ' + appt.time);
}

let apptViewMode = 'table';

function switchApptView(mode, btn) {
  apptViewMode = mode === 'board' ? 'board' : 'table';
  if (btn) {
    btn.closest('.tabs').querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  }
  const tableCard = document.getElementById('appt-table-card');
  const board = document.getElementById('appt-board');
  if (tableCard) tableCard.hidden = apptViewMode === 'board';
  if (board) board.hidden = apptViewMode !== 'board';
  renderAppointments();
}

function moveAppointmentStatus(id, newStatus) {
  const appt = (DATA.appointments || []).find(a => String(a.id) === String(id));
  if (!appt || appt.status === newStatus) return;
  const prevStatus = appt.status;
  appt.status = newStatus;
  renderAppointments();
  renderDashboardStats();
  refreshNotifications(false);
  showToast('Moved ' + appt.patient + ' to ' + newStatus);
  const drawer = document.getElementById('glass-drawer');
  if (drawer && drawer.classList.contains('open') && String(drawer.dataset.apptId) === String(id)) {
    openAppointmentDrawer(id);
  }
  void prevStatus;
}

function openGlassDrawer(config) {
  const backdrop = document.getElementById('glass-drawer-backdrop');
  const drawer = document.getElementById('glass-drawer');
  if (!backdrop || !drawer) return;
  setText('drawer-eyebrow', config.eyebrow || 'Details');
  setText('drawer-title', config.title || '—');
  setText('drawer-subtitle', config.subtitle || '');
  const body = document.getElementById('drawer-body');
  const foot = document.getElementById('drawer-foot');
  if (body) body.innerHTML = config.bodyHtml || '';
  if (foot) foot.innerHTML = config.footHtml || '<button class="btn btn-secondary btn-sm" onclick="closeGlassDrawer()">Close</button>';
  drawer.dataset.apptId = config.apptId ? String(config.apptId) : '';
  backdrop.classList.add('open');
  drawer.classList.add('open');
}

function closeGlassDrawer() {
  const backdrop = document.getElementById('glass-drawer-backdrop');
  const drawer = document.getElementById('glass-drawer');
  if (backdrop) backdrop.classList.remove('open');
  if (drawer) drawer.classList.remove('open');
}

function openAppointmentDrawer(id) {
  const a = (DATA.appointments || []).find(item => String(item.id) === String(id));
  if (!a) return;
  const statusColors = { Confirmed: 'badge-teal', Pending: 'badge-orange', Cancelled: 'badge-gray' };
  const patient = (DATA.patients || []).find(p => p.name === a.patient);
  openGlassDrawer({
    apptId: a.id,
    eyebrow: 'Appointment #' + a.id,
    title: a.patient,
    subtitle: a.treatment + ' · ' + a.date + ' at ' + a.time,
    bodyHtml: `
      <div style="display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;background:rgba(255,255,255,0.68);border:1px solid var(--glass-hairline)">
        <div class="ava ava-lg">${a.patient.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
        <div style="flex:1">
          <div style="font-size:15px;font-weight:700;color:var(--navy)">${a.patient}</div>
          <div style="font-size:12px;color:var(--slate-500);margin-top:2px">${a.doctor}</div>
          <div style="margin-top:6px"><span class="badge ${statusColors[a.status] || 'badge-gray'}">${a.status}</span></div>
        </div>
      </div>
      <div>
        <div class="micro">Appointment Info</div>
        <div class="info-grid">
          <div class="info-item"><div class="label">Date</div><div class="value">${a.date}</div></div>
          <div class="info-item"><div class="label">Time</div><div class="value">${a.time}</div></div>
          <div class="info-item"><div class="label">Treatment</div><div class="value">${a.treatment}</div></div>
          <div class="info-item"><div class="label">Attending Doctor</div><div class="value">${a.doctor}</div></div>
        </div>
      </div>
      <div>
        <div class="micro">Status Stage</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-sm ${a.status === 'Confirmed' ? 'btn-primary' : 'btn-secondary'}" onclick="moveAppointmentStatus(${a.id},'Confirmed')">Confirmed</button>
          <button type="button" class="btn btn-sm ${a.status === 'Pending' ? 'btn-primary' : 'btn-secondary'}" onclick="moveAppointmentStatus(${a.id},'Pending')">Pending</button>
          <button type="button" class="btn btn-sm ${a.status === 'Cancelled' ? 'btn-danger' : 'btn-secondary'}" onclick="moveAppointmentStatus(${a.id},'Cancelled')">Cancelled</button>
        </div>
      </div>
      ${patient ? `
      <div>
        <div class="micro">Patient Snapshot</div>
        <div style="padding:12px 14px;border-radius:14px;background:rgba(255,255,255,0.62);border:1px solid var(--glass-hairline);font-size:12.5px;line-height:1.6">
          <div><b>ID #${patient.id}</b> · ${patient.age}y · ${patient.gender} · ${patient.insurance}</div>
          <div style="color:var(--slate-500);margin-top:3px">Vitals: BP ${patient.bp} · HR ${patient.heartRate} bpm · Sugar ${patient.sugar} mg/dL</div>
        </div>
      </div>` : ''}
    `,
    footHtml: `
      ${patient ? `<button class="btn btn-secondary btn-sm" onclick="closeGlassDrawer();searchGoPatient(${patient.id})">Patient Chart ↗</button>` : ''}
      ${a.status !== 'Cancelled' ? `<button class="btn btn-primary btn-sm" onclick="rescheduleAppointment(${a.id});openAppointmentDrawer(${a.id})">Reschedule +1d</button>` : ''}
      <button class="btn btn-secondary btn-sm" onclick="closeGlassDrawer()">Close</button>
    `
  });
}

function renderAppointments() {
  const all = DATA.appointments || [];
  setText('appt-count-all', String(all.length));
  setText('appt-count-confirmed', String(all.filter(a => a.status === 'Confirmed').length));
  setText('appt-count-pending', String(all.filter(a => a.status === 'Pending').length));
  setText('appt-count-cancelled', String(all.filter(a => a.status === 'Cancelled').length));

  const search = ((document.getElementById('appt-search') || {}).value || '').toLowerCase();
  const statusColors = { Confirmed: 'badge-teal', Pending: 'badge-orange', Cancelled: 'badge-gray' };
  let list = all.slice();
  if (typeof apptFilter === 'string' && apptFilter !== 'all') list = list.filter(a => a.status.toLowerCase() === apptFilter);
  if (search) list = list.filter(a => a.patient.toLowerCase().indexOf(search) !== -1 || a.doctor.toLowerCase().indexOf(search) !== -1 || a.treatment.toLowerCase().indexOf(search) !== -1);

  const tbody = document.getElementById('appt-tbody');
  if (tbody) {
    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="padding:28px;text-align:center;color:var(--slate-400);font-size:12.5px">No appointments match this view.</td></tr>';
    } else {
      tbody.innerHTML = list.map(a => `
        <tr style="cursor:pointer" onclick="openAppointmentDrawer(${a.id})">
          <td onclick="event.stopPropagation()"><input type="checkbox"></td>
          <td>
            <div style="display:flex;align-items:center;gap:8px">
              <div class="ava ava-sm">${a.patient.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
              <span style="font-weight:600;color:var(--navy)">${a.patient}</span>
            </div>
          </td>
          <td style="color:var(--slate-500)">${a.date}</td>
          <td>${a.time}</td>
          <td>${a.doctor}</td>
          <td><span style="color:var(--slate-500)">${a.treatment}</span></td>
          <td><span class="badge ${statusColors[a.status]}">${a.status}</span></td>
          <td onclick="event.stopPropagation()">
            <div style="display:flex;gap:6px">
              ${a.status !== 'Cancelled'
                ? `<button class="btn btn-secondary btn-sm" onclick="rescheduleAppointment(${a.id})">Reschedule</button>
                   <button class="btn btn-sm" style="background:rgba(239,68,68,0.08);color:var(--red);border:1px solid rgba(239,68,68,0.22)" onclick="cancelAppointment(${a.id})">Cancel</button>`
                : `<span style="font-size:11.5px;color:var(--slate-400)">Closed</span>`}
            </div>
          </td>
        </tr>`).join('');
    }
  }

  const board = document.getElementById('appt-board');
  if (board) {
    const columns = [
      { key: 'Confirmed', dot: '#1D5B8C' },
      { key: 'Pending', dot: '#F59E0B' },
      { key: 'Cancelled', dot: '#94A3B8' }
    ];
    board.innerHTML = columns.map(col => {
      const colItems = list.filter(a => a.status === col.key);
      return `
        <div class="kanban-col">
          <div class="kanban-col-head">
            <div class="kanban-col-title">
              <span class="kanban-dot" style="background:${col.dot}"></span>
              ${col.key}
              <span class="kanban-count">${colItems.length}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="openModal('add-appt-modal')" style="padding:3px 9px">+</button>
          </div>
          ${colItems.length ? colItems.map(a => `
            <div class="kanban-card" onclick="openAppointmentDrawer(${a.id})">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <span class="badge ${statusColors[a.status]}">${a.treatment}</span>
                <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--slate-400)">${a.time}</span>
              </div>
              <div class="kanban-card-title">${a.patient}</div>
              <div class="kanban-card-sub">${a.doctor}</div>
              <div class="kanban-card-foot">
                <span>${a.date}</span>
                <div style="display:flex;gap:4px" onclick="event.stopPropagation()">
                  ${a.status !== 'Confirmed' ? `<button type="button" class="btn btn-secondary btn-sm" style="padding:3px 9px;font-size:11px" onclick="moveAppointmentStatus(${a.id},'Confirmed')">Confirm</button>` : ''}
                  ${a.status === 'Confirmed' ? `<button type="button" class="btn btn-secondary btn-sm" style="padding:3px 9px;font-size:11px" onclick="moveAppointmentStatus(${a.id},'Pending')">Hold</button>` : ''}
                </div>
              </div>
            </div>`).join('') : '<div style="padding:28px 12px;text-align:center;font-size:12px;color:var(--slate-400)">No items</div>'}
        </div>`;
    }).join('');
  }
}

function filterPatientsByControls() {
  const q = ((document.getElementById('patient-search') || {}).value || '').toLowerCase().trim();
  const st = (document.getElementById('patient-status-filter') || {}).value || 'all';
  let list = (DATA.patients || []).slice();
  if (st !== 'all') list = list.filter(p => p.status === st);
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || String(p.id).includes(q) || (p.email || '').toLowerCase().includes(q));
  renderPatients(list);
}
// ── Patients: a working edit dialog ───────────────────────
let editingPatientId = null;

function editPatient(id) {
  const patient = (DATA.patients || []).find(p => String(p.id) === String(id));
  if (!patient) return;
  editingPatientId = patient.id;
  const map = {
    'new-p-name': patient.name,
    'new-p-dob': patient.dob,
    'new-p-gender': patient.gender,
    'new-p-phone': patient.phone,
    'new-p-mem': patient.membership,
    'new-p-cond': (patient.conditions || []).join(', ')
  };
  Object.keys(map).forEach(key => {
    const el = document.getElementById(key);
    if (el) el.value = map[key] || '';
  });
  const title = document.getElementById('add-patient-title');
  if (title) title.textContent = 'Edit patient — ' + patient.name;
  openModal('add-patient-modal');
}

function submitNewPatient() {
  const name = (document.getElementById('new-p-name') || {}).value || '';
  const trimmed = name.trim();
  if (!trimmed) { showToast('Please enter the patient name.'); return; }
  const dob = (document.getElementById('new-p-dob') || {}).value || '1995-04-12';
  const gender = (document.getElementById('new-p-gender') || {}).value || 'Female';
  const phone = (document.getElementById('new-p-phone') || {}).value || '+91 90000 00000';
  const membership = (document.getElementById('new-p-mem') || {}).value || 'Blue Member';
  const conditionsRaw = (document.getElementById('new-p-cond') || {}).value || '';

  if (editingPatientId !== null) {
    const patient = DATA.patients.find(p => p.id === editingPatientId);
    if (patient) {
      patient.name = trimmed;
      patient.dob = dob;
      patient.gender = gender;
      patient.phone = phone;
      patient.membership = membership;
      patient.age = new Date().getFullYear() - parseInt(String(dob).slice(0, 4), 10);
      if (conditionsRaw.trim()) patient.conditions = conditionsRaw.split(',').map(c => c.trim()).filter(Boolean);
    }
    editingPatientId = null;
    const title = document.getElementById('add-patient-title');
    if (title) title.textContent = 'Register New Patient';
    renderPatients(DATA.patients);
    closeModal('add-patient-modal');
    showToast('Patient record updated for ' + trimmed + '.');
    refreshNotifications(false);
    return;
  }

  const newPatient = {
    id: 300 + DATA.patients.length + 1,
    name: trimmed,
    dob: dob,
    gender: gender,
    age: new Date().getFullYear() - parseInt(String(dob).slice(0, 4), 10),
    occupation: 'Patient',
    insurance: 'HealthCare Plus',
    phone: phone,
    email: trimmed.toLowerCase().replace(/\s+/g, '.') + '@careos.ai',
    address: 'Springfield, IL, USA',
    emergency: 'Family contact on file',
    status: 'Active',
    membership: membership,
    height: '5 ft 8 in',
    weight: '160 lbs',
    bmi: 24.3,
    heartRate: 72,
    bp: '120/80 mmHg',
    sugar: 92,
    cholesterol: 175,
    respiratory: 16,
    hemoglobin: 14.2,
    allergies: ['None recorded'],
    conditions: conditionsRaw.trim() ? conditionsRaw.split(',').map(c => c.trim()).filter(Boolean) : ['Under evaluation'],
    meds: ['None active'],
    notes: [{ date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), title: 'Registration', text: 'Registered through CARE OS AI inpatient intake.' }]
  };
  DATA.patients.unshift(newPatient);
  renderPatients(DATA.patients);
  renderDashboardStats();
  closeModal('add-patient-modal');
  showToast('Patient ' + trimmed + ' registered.');
  refreshNotifications(false);
}

function submitNewDoctor() {
  const name = ((document.getElementById('new-d-name') || {}).value || '').trim();
  if (!name) { showToast('Please enter the physician name.'); return; }
  const specialty = (document.getElementById('new-d-spec') || {}).value || 'General Medicine';
  const hours = ((document.getElementById('new-d-hours') || {}).value || '09:00–02:00 PM').trim();
  const nextId = (DATA.doctors || []).reduce((max, d) => Math.max(max, aiNumber(d.id)), 0) + 1;
  const slug = name.replace(/^Dr\.?\s*/i, '').toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '');

  DATA.doctors.unshift({
    id: nextId,
    name: /^Dr\.?\s/i.test(name) ? name : 'Dr. ' + name,
    specialty: specialty,
    status: 'Available',
    hours: hours,
    patients: 0,
    appointments: 0,
    phone: '+1 555-010-0000',
    email: slug + '@careos.ai',
    avatar: initialsOf(name.replace(/^Dr\.?\s*/i, '')),
    about: 'Joined the CARE OS physician roster through the Add Physician form.'
  });

  renderDoctors();
  closeModal('add-doctor-modal');
  const nameField = document.getElementById('new-d-name');
  if (nameField) nameField.value = '';
  showToast('Physician ' + name + ' added to the roster.');
  refreshNotifications(false);
}

function submitNewInventory() {
  const name = ((document.getElementById('new-inv-name') || {}).value || '').trim();
  if (!name) { showToast('Please enter the medication name.'); return; }
  const category = ((document.getElementById('new-inv-cat') || {}).value || '').trim() || 'General';
  const qty = Math.max(0, Math.round(aiNumber((document.getElementById('new-inv-qty') || {}).value)));
  const nextId = (DATA.inventory || []).reduce((max, i) => Math.max(max, aiNumber(i.id)), 0) + 1;
  const reorder = Math.max(10, Math.round(qty * 0.2));

  const item = {
    id: nextId,
    name: name,
    category: category,
    stock: qty,
    maxStock: Math.max(qty, reorder * 4),
    unit: 'tablets',
    price: 0.5,
    reorder: reorder,
    status: 'OK'
  };
  item.status = stockLevel(item);

  DATA.inventory.unshift(item);
  renderInventory();
  renderInventoryStats();
  closeModal('add-inventory-modal');
  const nameField = document.getElementById('new-inv-name');
  if (nameField) nameField.value = '';
  showToast(name + ' added to pharmacy stock (' + qty + ' tablets).');
  refreshNotifications(true);
}

function openSettingsModal() {
  let session = null;
  try { session = JSON.parse(authStore(AUTH_SESSION_KEY) || 'null'); } catch (e) { session = null; }
  const signedInAt = session && session.signedInAt ? new Date(session.signedInAt) : null;

  const admin = document.getElementById('settings-admin');
  if (admin) admin.value = session ? (session.name + ' · ' + session.email) : (DEFAULT_ADMIN.name + ' · ' + DEFAULT_ADMIN.email);

  const sessionField = document.getElementById('settings-session');
  if (sessionField) {
    sessionField.value = signedInAt && !isNaN(signedInAt.getTime())
      ? 'Signed in ' + signedInAt.toLocaleString()
      : 'Local demo session';
  }

  const endpoint = document.getElementById('settings-endpoint');
  if (endpoint) endpoint.value = (BACKEND_URL || window.location.origin) + ' (API_BASE: ' + (BACKEND_URL || 'same origin') + ')';

  const store = document.getElementById('settings-store');
  if (store) {
    store.value = typeof Store.isOnline === 'function' && Store.isOnline()
      ? 'CARE OS SQLite server · online'
      : 'Browser memory · server offline';
  }

  openModal('settings-modal');
}

function renderPatients(list) {
  const tbody = document.getElementById('patients-tbody');
  if (!tbody) return;
  const rows = Array.isArray(list) ? list : DATA.patients;
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="padding:28px;text-align:center;color:var(--slate-400);font-size:12.5px">No patients match this search.</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map(p => `
    <tr style="cursor:pointer" onclick="showPatientDetail(${p.id})">
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          ${avaHtml(p, 'ava ava-sm')}
          <div>
            <div style="font-weight:600;font-size:13px">${p.name}</div>
            <div style="font-size:11px;color:var(--slate-400)">${p.email}</div>
          </div>
        </div>
      </td>
      <td style="font-size:12px;color:var(--slate-500);font-family:var(--font-mono)">#${p.id}</td>
      <td>${p.age}y · ${p.gender}</td>
      <td style="font-size:12px">${p.phone}</td>
      <td style="font-size:12px">${p.insurance}</td>
      <td><span class="badge ${p.status === 'Active' ? 'badge-green' : 'badge-gray'}">${p.status}</span></td>
      <td>
        <div style="display:flex;gap:4px">
          <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();showPatientDetail(${p.id})">View</button>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();editPatient(${p.id})">Edit</button>
        </div>
      </td>
    </tr>`).join('');
}

// ── Departments: open the roster for a card ───────────────
function showDepartment(name) {
  const doctors = (DATA.doctors || []).filter(d => d.specialty === name);
  const admitted = aiAdmittedRows().filter(a => (a.ward || '').toLowerCase().indexOf(String(name).toLowerCase().split(' ')[0]) !== -1);
  openModal('department-modal');
  document.getElementById('department-title').textContent = name;
  document.getElementById('department-body').innerHTML = `
    <div class="micro">Consultants on rota</div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px">
      ${doctors.length ? doctors.map(d => `
        <div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid var(--slate-200);border-radius:10px">
          <div class="ava ava-sm">${d.avatar}</div>
          <div style="flex:1">
            <div style="font-size:12.5px;font-weight:600;color:var(--navy)">${d.name}</div>
            <div style="font-size:11px;color:var(--slate-500)">${d.hours} · ${d.patients} patients</div>
          </div>
          <span class="badge ${d.status === 'Available' ? 'badge-green' : 'badge-gray'}">${d.status}</span>
        </div>`).join('') : '<div style="font-size:12px;color:var(--slate-400)">No consultant is assigned to this department yet.</div>'}
    </div>
    <div class="micro">Inpatients in this unit</div>
    <div style="font-size:12px;color:var(--slate-600);line-height:1.6">
      ${admitted.length ? admitted.map(a => a.patient_name + ' · Room ' + a.room_number).join('<br>') : 'No inpatient is currently admitted under this department.'}
    </div>`;
}

// ── Charts fed by real records, priced in rupees ──
function updateChartsForTheme(theme) {
  const dark = theme === 'dark';
  const gridCol = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)';
  const tickCol = dark ? '#94A3B8' : '#64748B';
  [patientChart, revenueChart].forEach(ch => {
    if (!ch || !ch.options || !ch.options.scales) return;
    if (ch.options.scales.x && ch.options.scales.x.ticks) ch.options.scales.x.ticks.color = tickCol;
    if (ch.options.scales.y) {
      if (ch.options.scales.y.ticks) ch.options.scales.y.ticks.color = tickCol;
      if (ch.options.scales.y.grid) ch.options.scales.y.grid.color = gridCol;
    }
    ch.update();
  });
}

function initCharts() {
  if (typeof Chart === 'undefined') return;
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const gridCol = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)';
  const tickCol = dark ? '#94A3B8' : '#64748B';

  const bands = { Child: 0, Adult: 0, Senior: 0 };
  (DATA.patients || []).forEach(p => {
    const age = aiNumber(p.age);
    if (age < 18) bands.Child++;
    else if (age < 60) bands.Adult++;
    else bands.Senior++;
  });
  const pCanvas = document.getElementById('patientChart');
  if (pCanvas) {
    patientChart = new Chart(pCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: Object.keys(bands),
        datasets: [{
          label: 'Patients',
          data: Object.values(bands),
          backgroundColor: ['rgba(255,255,255,0.85)', 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0.35)'],
          borderRadius: 999,
          borderSkipped: false,
          maxBarThickness: 42
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#000000',
            padding: 10,
            cornerRadius: 12,
            displayColors: false
          }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: tickCol } },
          y: { beginAtZero: true, border: { display: false }, ticks: { precision: 0, color: tickCol }, grid: { color: gridCol } }
        }
      }
    });
  }

  const rCanvas = document.getElementById('revenueChart');
  if (rCanvas) {
    const rCtx = rCanvas.getContext('2d');
    const areaGrad = rCtx.createLinearGradient(0, 0, 0, 190);
    areaGrad.addColorStop(0, 'rgba(255,255,255,0.14)');
    areaGrad.addColorStop(1, 'rgba(255,255,255,0.01)');

    const days = [], billed = [], collected = [];
    (DATA.billing || []).forEach(b => { if (days.indexOf(b.date) === -1) days.push(b.date); });
    days.forEach(day => {
      let dayBilled = 0, dayPaid = 0;
      (DATA.billing || []).filter(b => b.date === day).forEach(b => {
        dayBilled += inrAmount(b.amount);
        if (b.status === 'Paid') dayPaid += inrAmount(b.amount);
      });
      billed.push(dayBilled);
      collected.push(dayPaid);
    });
    revenueChart = new Chart(rCtx, {
      type: 'line',
      data: {
        labels: days,
        datasets: [
          {
            label: 'Billed',
            data: billed,
            borderColor: '#FFFFFF',
            backgroundColor: areaGrad,
            borderWidth: 2.5,
            pointRadius: 3.5,
            pointHoverRadius: 6,
            pointBackgroundColor: '#FFFFFF',
            tension: 0.42,
            fill: true
          },
          {
            label: 'Collected',
            data: collected,
            borderColor: 'rgba(255,255,255,0.55)',
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderDash: [5, 4],
            borderWidth: 2,
            pointRadius: 3,
            pointBackgroundColor: 'rgba(255,255,255,0.55)',
            tension: 0.42,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, usePointStyle: true, pointStyle: 'circle', font: { size: 11 } } },
          tooltip: { backgroundColor: '#000000', padding: 10, cornerRadius: 12 }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: tickCol } },
          y: { beginAtZero: true, border: { display: false }, grid: { color: gridCol }, ticks: { color: tickCol, callback: v => '₹' + (v / 1000) + 'k' } }
        }
      }
    });
  }

  const dCanvas = document.getElementById('deptChart');
  if (dCanvas) {
    const counts = {};
    (DATA.appointments || []).forEach(a => {
      const doc = (DATA.doctors || []).find(d => d.name === a.doctor);
      const dept = doc ? doc.specialty : 'Other';
      counts[dept] = (counts[dept] || 0) + 1;
    });
    const labels = Object.keys(counts);
    const colours = ['#FFFFFF', 'rgba(255,255,255,0.82)', 'rgba(255,255,255,0.64)', 'rgba(255,255,255,0.48)', 'rgba(255,255,255,0.34)', 'rgba(255,255,255,0.22)', 'rgba(255,255,255,0.14)'];
    deptChart = new Chart(dCanvas.getContext('2d'), {
      type: 'doughnut',
      data: { labels: labels, datasets: [{ data: Object.values(counts), backgroundColor: labels.map((_, i) => colours[i % colours.length]), borderWidth: 0, hoverOffset: 6 }] },
      options: { responsive: true, cutout: '72%', plugins: { legend: { display: false } } }
    });
    const total = Object.values(counts).reduce((s, n) => s + n, 0) || 1;
    setText('dash-dept-total', String(total));
    const legend = document.getElementById('deptLegend');
    if (legend) {
      legend.innerHTML = labels.map((l, i) =>
        `<div style="display:flex;align-items:center;gap:7px"><div style="width:9px;height:9px;border-radius:50%;background:${colours[i % colours.length]};flex-shrink:0"></div><span style="font-size:11.5px;color:var(--slate-500)">${l} · <b style="color:var(--navy)">${Math.round((counts[l] / total) * 100)}%</b></span></div>`
      ).join('');
    }
  }
}

function switchRevenueTab(el, range) {
  el.closest('.tabs').querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  const group = (keyFn) => {
    const totals = {};
    (DATA.billing || []).forEach(b => {
      const key = keyFn(b);
      totals[key] = (totals[key] || 0) + inrAmount(b.amount);
    });
    return totals;
  };
  const totals = range === 'month'
    ? group(b => b.status)
    : range === 'year'
      ? group(b => b.doctor)
      : group(b => b.date);
  if (!revenueChart) return;
  revenueChart.data.labels = Object.keys(totals);
  revenueChart.data.datasets[0].data = Object.values(totals);
  revenueChart.data.datasets[1].data = Object.values(totals).map(v => Math.round(v * 0.7));
  revenueChart.update();
}
// ── Emotion-synced speech ─────────────────────────────────
const AI_EMOTION_CUES = [
  { key: 'concerned', re: /\b(concerning|monitor closely|borderline|slightly (low|high|elevated)|abnormal|follow up|needs review)\b/i },
  { key: 'reassure', re: /critical|emergency|overdue|urgent|warning|out of stock|hypotens|hypertens|risk|attention/i },
  { key: 'wave', re: /^(hello|hi\b|good morning|good afternoon|welcome)/i },
  { key: 'supportive', re: /all good|within range|normal range|no .*recorded|settled|paid|available|cleared|is on file/i },
  { key: 'explain', re: /\b(because|means|reference|range|protocol|for example|which means|guideline)\b/i }
];

function emotionForText(text) {
  const value = String(text || '');
  for (let i = 0; i < AI_EMOTION_CUES.length; i++) {
    if (AI_EMOTION_CUES[i].re.test(value)) return AI_EMOTION_CUES[i].key;
  }
  return 'happy';
}

function pickVoice() {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const prefix = String(window.selectedLang || 'en-US').split('-')[0];
  return voices.find(v => v.lang.replace('_', '-') === window.selectedLang)
    || voices.find(v => v.lang.replace('_', '-').indexOf(prefix) === 0)
    || voices.find(v => /^en/i.test(v.lang))
    || voices[0];
}

function speak(text, emotion, langOverride) {
  if (window.CopilotMultilingual && window.CopilotMultilingual.speakAsync) {
    setEmotion('speak');
    return window.CopilotMultilingual.speakAsync(text, emotion, langOverride).then(() => {
      const closingMood = emotion && emotion !== 'speak' ? emotion : 'happy';
      setEmotion(closingMood, 2600);
    });
  }
  if (!window.speechSynthesis) return Promise.resolve();
  try { window.speechSynthesis.cancel(); } catch (e) {}
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return Promise.resolve();
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = langOverride || window.selectedLang || 'en-US';
  let voice = null;
  if (window.CopilotMultilingual && typeof window.CopilotMultilingual.pickBestVoice === 'function') {
    voice = window.CopilotMultilingual.pickBestVoice(u.lang);
  }
  if (!voice) voice = pickVoice();
  if (voice) u.voice = voice;
  try { window.speechSynthesis.speak(u); } catch (e) {}
  return Promise.resolve();
}
window.speak = speak;

// ── Shift Timer Widget (Video Time Tracker) ───────────────
let shiftSeconds = 5048;
let shiftRunning = true;
let shiftInterval = null;

function formatShiftClock(totalSec) {
  const s = Math.max(0, totalSec | 0);
  const hh = String(Math.floor(s / 3600)).padStart(2, '0');
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return hh + ':' + mm + ':' + ss;
}

function renderShiftTimer() {
  setText('shift-timer-clock', formatShiftClock(shiftSeconds));
  setText('shift-timer-state', shiftRunning ? 'Live' : 'Paused');
  const btn = document.getElementById('shift-timer-toggle');
  if (btn) btn.textContent = shiftRunning ? '❚❚' : '▶';
}

function startShiftTimer() {
  clearInterval(shiftInterval);
  shiftInterval = setInterval(() => {
    if (shiftRunning) {
      shiftSeconds += 1;
      renderShiftTimer();
    }
  }, 1000);
  renderShiftTimer();
}

function toggleShiftTimer() {
  shiftRunning = !shiftRunning;
  renderShiftTimer();
}

function resetShiftTimer() {
  shiftSeconds = 0;
  shiftRunning = false;
  renderShiftTimer();
  showToast('Shift timer reset to 00:00:00');
}

function initQrCode() {
  const qrEl = document.getElementById('qr-code');
  const labelEl = document.getElementById('qr-label');
  if (!qrEl || typeof QRCode === 'undefined') return;
  const session = readSession();
  const name = (session && session.name) ? session.name : 'Admin User';
  const role = (session && session.role) ? session.role : 'Hospital Administrator';
  const payload = 'CARE OS AI · ' + name + ' · ' + role + ' · ' + (window.location.origin || 'http://localhost:8080');
  qrEl.innerHTML = '';
  try {
    new QRCode(qrEl, {
      text: payload,
      width: 160,
      height: 160,
      colorDark: '#0F172A',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  } catch (e) {
    qrEl.textContent = 'QR unavailable';
    console.error('[qr]', e);
  }
  if (labelEl) labelEl.textContent = name + ' · ' + role;
}

function downloadQrCode() {
  const qrEl = document.getElementById('qr-code');
  if (!qrEl) return;
  const img = qrEl.querySelector('img');
  const canvas = qrEl.querySelector('canvas');
  const src = img ? img.src : (canvas ? canvas.toDataURL() : null);
  if (!src) { showToast('QR code not ready.'); return; }
  const link = document.createElement('a');
  link.download = 'careos-staff-badge.png';
  link.href = src;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Staff QR badge downloaded.');
}

// ═══════════════════════════════════════════════
// EMERGENCY ALERT
// ═════════════════════════════════════════════════
let EMERGENCIES = [];
let EMERGENCY_WATCH_ID = null;
let EMERGENCY_INTERVAL = null;
let EMERGENCY_REQUESTING = false;
let EMERGENCY_LOAD_ERROR = false;
const EMERGENCY_UPDATE_MS = 60000;

let EMERGENCY_BANNER_SHOWING = false;
let EMERGENCY_BANNER_ALERT_ID = null;
let EMERGENCY_BANNER_SIG = '';
let EMERGENCY_RENDER_SIG = '';
const EMERGENCY_BANNER_DISMISSED = new Set();

function emergencyPageBody() { return document.getElementById('emergency-page-body'); }

function openEmergencyPanel() {
  closeUserMenu();
  navTo('emergency', null);
}

function closeEmergencyPanel() {
  navTo('dashboard', null);
}

async function refreshEmergencies() {
  try {
    const res = await fetch(BACKEND_URL + '/api/emergencies', {
      cache: 'no-store',
      headers: {
        'X-CareOS-Role': currentUserRole(),
        'X-CareOS-User': currentUserEmail(),
      },
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const rows = await res.json();
    EMERGENCIES = Array.isArray(rows) ? rows : [];
    EMERGENCY_LOAD_ERROR = false;
    return true;
  } catch (err) {
    EMERGENCY_LOAD_ERROR = true;
    console.warn('[emergency] backend unreachable:', err.message);
    return false;
  }
}

async function refreshEmergencyState(announce) {
  const loaded = await refreshEmergencies();
  if (loaded && !isAdministrator()) {
    const mine = myActiveEmergency();
    if (!mine) stopEmergencyLocationUpdates();
    else if (mine.location_available && document.visibilityState !== 'hidden' &&
        document.getElementById('page-emergency').classList.contains('active') &&
        EMERGENCY_WATCH_ID == null) startEmergencyLocationUpdates();
  }
  if (loaded) refreshNotifications(Boolean(announce));
  const page = document.getElementById('page-emergency');
  if (page && page.classList.contains('active')) renderEmergencyPanel();
  return loaded;
}

function myActiveEmergency() {
  const email = currentUserEmail();
  if (!email || isAdministrator()) return null;
  return EMERGENCIES.find(e => String(e.status).toLowerCase() === 'active' &&
    String(e.patient_email || '').toLowerCase() === email) || null;
}

function renderEmergencyAlertCard(alert, ownAlert, canEnd) {
  const person = alert.patient_name || 'Person on file';
  const time = alert.created_at ? new Date(alert.created_at).toLocaleString() : '—';
  const updated = alert.updated_at ? new Date(alert.updated_at).toLocaleString() : '—';
  const hasLocation = Boolean(alert.location_available && Number.isFinite(Number(alert.lat)) && Number.isFinite(Number(alert.lon)));
  const loc = hasLocation
    ? (Number(alert.lat).toFixed(5) + ', ' + Number(alert.lon).toFixed(5) +
      (alert.accuracy != null ? ' · ±' + Number(alert.accuracy).toFixed(1) + ' m' : ''))
    : 'Unavailable';
  const mapLinks = hasLocation
    ? `<div class="emergency-map-links">
        <button type="button" class="btn btn-secondary btn-sm" onclick="openMapsUrl('google', ${Number(alert.lat)}, ${Number(alert.lon)})">Open in Google Maps ↗</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="openMapsUrl('apple', ${Number(alert.lat)}, ${Number(alert.lon)})">Open in Apple Maps ↗</button>
      </div>`
    : '<div class="emergency-pane-empty">No GPS location was received for this alert.</div>';
  const locationNote = hasLocation
    ? 'Location refreshes while the student keeps this page open and location permission is available. Browser tracking may pause when the page is hidden or closed.' +
      (alert.updated_at && Date.now() - Date.parse(alert.updated_at) > 180000 ? ' The last update is over 3 minutes old, so this location may be stale.' : '')
    : 'The alert was sent without GPS. The student can enable location permission and retry sharing from this page.';
  const retryLocation = ownAlert && !hasLocation
    ? '<button type="button" class="btn btn-secondary btn-sm" onclick="retryEmergencyLocation()">Retry location sharing</button>'
    : '';
  return `
    <article class="card emergency-active-card" aria-label="Emergency alert for ${escapeHtml(person)}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px">
        <div>
          <div class="page-title">Emergency Alert — Active</div>
          <div class="page-sub" style="color:var(--red);font-weight:700">Status: Active · ${ownAlert ? 'Your alert' : (isAdministrator() ? 'Student alert' : 'Active alert')}</div>
        </div>
        <span style="font-size:40px" aria-hidden="true">🆘</span>
      </div>
      <div class="emergency-field"><span class="emergency-label">Person</span><span class="emergency-value">${escapeHtml(person)}</span></div>
      <div class="emergency-field"><span class="emergency-label">Alert time</span><span class="emergency-value">${escapeHtml(time)}</span></div>
      <div class="emergency-field"><span class="emergency-label">Location updated</span><span class="emergency-value">${escapeHtml(updated)}</span></div>
      <div class="emergency-field"><span class="emergency-label">Location</span><span class="emergency-value">${escapeHtml(loc)}</span></div>
      ${mapLinks}
      <div class="emergency-location-note" role="status">${locationNote}</div>
      ${retryLocation}
      ${canEnd ? `<div class="emergency-card-actions"><button type="button" class="btn btn-danger btn-sm" onclick="endEmergencyAlert(${Number(alert.id)})">End Alert</button></div>` : ''}
    </article>`;
}

function emergencySignature() {
  return [
    currentUserRole(), currentUserEmail(), EMERGENCY_LOAD_ERROR ? 'err' : 'ok',
    EMERGENCIES.map(e => [e.id, e.status, e.patient_name, e.patient_email, e.created_at,
      e.updated_at, e.closed_at, e.location_available, e.lat, e.lon, e.accuracy].join('~')).join('|')
  ].join('#');
}

function renderEmergencyPanel() {
  const body = emergencyPageBody();
  if (!body) return;
  // Skip identical re-renders so the 15s poll cannot steal keyboard focus.
  const sig = emergencySignature();
  if (sig === EMERGENCY_RENDER_SIG && body.innerHTML) return;
  EMERGENCY_RENDER_SIG = sig;
  const errorNotice = EMERGENCY_LOAD_ERROR
    ? '<div class="emergency-load-error" role="status">Could not reach the emergency service. Retry to check for active alerts. <button type="button" class="btn btn-secondary btn-sm" onclick="refreshEmergencyState(false)">Retry</button></div>'
    : '';

  if (isAdministrator()) {
    const activeAlerts = EMERGENCIES.filter(e => String(e.status).toLowerCase() === 'active');
    body.innerHTML = errorNotice + (activeAlerts.length
      ? activeAlerts.map(alert => renderEmergencyAlertCard(alert, false, true)).join('')
      : '<div class="card emergency-empty-card"><div class="emergency-empty-state"><div class="emergency-empty-icon" aria-hidden="true">🆘</div><div class="emergency-empty-title">No active emergency alerts</div><div class="emergency-empty-copy">New alerts sent by users will appear here and in the administrator notification panel.</div></div></div>');
    return;
  }

  const mine = myActiveEmergency();
  if (mine) {
    body.innerHTML = errorNotice + renderEmergencyAlertCard(mine, true, true);
    return;
  }

  const lastClosed = EMERGENCIES.find(e => String(e.status).toLowerCase() === 'closed');
  body.innerHTML = errorNotice + `
    ${lastClosed ? '<div class="emergency-closed-note" role="status">Your previous emergency alert has ended. You can send a new alert if you need help.</div>' : ''}
    <div class="card emergency-empty-card">
      <div class="emergency-empty-state">
        <div class="emergency-empty-icon" aria-hidden="true">🆘</div>
        <div class="emergency-empty-title">Need urgent medical help?</div>
        <div class="emergency-empty-copy">Send an alert to the medical team with your identity, alert time, and current location when you grant permission.</div>
        <div class="emergency-field emergency-sent-to"><span class="emergency-label">Sent to</span><span class="emergency-value">Campus medical team</span></div>
        <button type="button" class="btn btn-danger emergency-send-btn" id="emergency-send-btn" onclick="confirmEmergencyAlert()">Send Emergency Alert</button>
        <div class="emergency-location-note">If you deny location permission or GPS is unavailable, the alert can still be sent without a location.</div>
      </div>
    </div>`;
}

async function confirmEmergencyAlert() {
  if (EMERGENCY_REQUESTING) return;
  if (myActiveEmergency()) return;

  const confirmed = confirm('Confirm emergency alert?\n\nThis will notify medical staff with your name, the alert time and your location (if you grant permission). Only use this for a real emergency.');
  if (!confirmed) return;

  EMERGENCY_REQUESTING = true;
  const btn = document.getElementById('emergency-send-btn');
  const oldLabel = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Sending alert…'; }

  try {
    const payload = {
      location_available: false,
    };

    let location = null;
    let locationAvailable = false;
    try {
      location = await getCurrentPositionPromise({ enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
      locationAvailable = true;
    } catch (err) {
      console.warn('[emergency] location unavailable:', err && err.message ? err.message : err);
      locationAvailable = false;
    }

    if (location) {
      payload.lat = location.coords.latitude;
      payload.lon = location.coords.longitude;
      payload.accuracy = location.coords.accuracy != null ? location.coords.accuracy : null;
      payload.location_available = true;
    } else {
      payload.lat = null;
      payload.lon = null;
      payload.accuracy = null;
      payload.location_available = false;
    }

    const res = await fetch(BACKEND_URL + '/api/emergencies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CareOS-Role': currentUserRole(),
        'X-CareOS-User': currentUserEmail(),
      },
      body: JSON.stringify(payload),
    });
    if (res.status === 409) {
      await refreshEmergencyState(false);
      showToast('You already have an active emergency alert.');
      return;
    }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const created = await res.json();

    EMERGENCIES = [created].concat(EMERGENCIES.filter(alert => String(alert.id) !== String(created.id)));
    await refreshEmergencyState(true);

    showToast('Emergency alert sent. Medical staff have been notified.');
  } catch (err) {
    showToast('Could not send the emergency alert. Please try again.');
    console.error('[emergency] send failed:', err);
  } finally {
    EMERGENCY_REQUESTING = false;
    if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
  }
}

async function endEmergencyAlert(alertId) {
  const target = isAdministrator()
    ? EMERGENCIES.find(alert => String(alert.status).toLowerCase() === 'active' &&
        (alertId == null || String(alert.id) === String(alertId)))
    : myActiveEmergency();
  if (!target || (alertId != null && String(target.id) !== String(alertId))) return;
  if (!confirm('End this emergency alert and stop location updates?')) return;

  try {
    const res = await fetch(BACKEND_URL + '/api/emergencies/' + target.id + '/close', {
      method: 'POST',
      headers: {
        'X-CareOS-Role': currentUserRole(),
        'X-CareOS-User': currentUserEmail(),
      },
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const closed = await res.json();
    EMERGENCIES = EMERGENCIES.map(alert => String(alert.id) === String(closed.id) ? closed : alert);
  } catch (err) {
    showToast('Could not end the alert right now.');
    console.error('[emergency] close failed:', err);
    return;
  }

  stopEmergencyLocationUpdates();
  await refreshEmergencies();
  renderEmergencyPanel();
  refreshNotifications(true);
  showToast('Emergency alert ended.');
}

function getCurrentPositionPromise(options) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('Geolocation not supported'));
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });
}

async function retryEmergencyLocation() {
  const mine = myActiveEmergency();
  if (!mine) return;
  try {
    const pos = await getCurrentPositionPromise({ enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
    const sent = await sendLocationUpdate(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, true);
    if (!sent) throw new Error('The location update could not be saved');
    if (myActiveEmergency() && myActiveEmergency().location_available) {
      startEmergencyLocationUpdates();
      showToast('Location sharing is active while this page stays open.');
    }
  } catch (err) {
    showToast('Location is still unavailable. Check browser location permission and try again.');
    console.warn('[emergency] location retry failed:', err.message);
  }
}

function startEmergencyLocationUpdates() {
  stopEmergencyLocationUpdates();
  const page = document.getElementById('page-emergency');
  const mine = myActiveEmergency();
  if (!navigator.geolocation || !mine || !mine.location_available || document.visibilityState === 'hidden' || !page || !page.classList.contains('active')) return;

  EMERGENCY_WATCH_ID = navigator.geolocation.watchPosition(
    pos => sendLocationUpdate(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, true),
    err => { console.warn('[emergency] watch position:', err.message); },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
  );

  EMERGENCY_INTERVAL = setInterval(async () => {
    try {
      const pos = await getCurrentPositionPromise({ enableHighAccuracy: true, timeout: 12000, maximumAge: 0 });
      await sendLocationUpdate(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, true);
    } catch (e) {
      // best effort
    }
  }, EMERGENCY_UPDATE_MS);
}

function stopEmergencyLocationUpdates() {
  if (EMERGENCY_WATCH_ID != null) {
    try { navigator.geolocation.clearWatch(EMERGENCY_WATCH_ID); } catch (e) {}
    EMERGENCY_WATCH_ID = null;
  }
  if (EMERGENCY_INTERVAL != null) {
    clearInterval(EMERGENCY_INTERVAL);
    EMERGENCY_INTERVAL = null;
  }
}

async function sendLocationUpdate(lat, lon, accuracy, available) {
  const mine = myActiveEmergency();
  if (!mine) {
    stopEmergencyLocationUpdates();
    return false;
  }
  try {
    const res = await fetch(BACKEND_URL + '/api/emergencies/' + mine.id + '/location', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CareOS-Role': currentUserRole(),
        'X-CareOS-User': currentUserEmail(),
      },
      body: JSON.stringify({ lat, lon, accuracy, location_available: available }),
    });
    if (!res.ok) {
      if (res.status === 404) stopEmergencyLocationUpdates();
      throw new Error('HTTP ' + res.status);
    }
    const updated = await res.json();
    EMERGENCIES = EMERGENCIES.map(alert => String(alert.id) === String(updated.id) ? updated : alert);
    const page = document.getElementById('page-emergency');
    if (page && page.classList.contains('active')) renderEmergencyPanel();
    return true;
  } catch (e) {
    console.warn('[emergency] location update failed:', e.message);
    return false;
  }
}

function openMapsUrl(provider, lat, lon) {
  const url = provider === 'apple'
    ? 'https://maps.apple.com/?daddr=' + encodeURIComponent(lat + ',' + lon)
    : 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(lat + ',' + lon);
  window.open(url, '_blank', 'noopener');
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderEmergencyBanner() {
  const banner = document.getElementById('emergency-banner');
  if (!banner) return;
  const isAdmin = isAdministrator();
  const activeAlerts = isAdmin
    ? EMERGENCIES.filter(alert => String(alert.status).toLowerCase() === 'active' &&
        !EMERGENCY_BANNER_DISMISSED.has(String(alert.id)))
    : [];
  const sig = (isAdmin ? 'admin' : 'user') + '#' + activeAlerts.map(alert =>
    [alert.id, alert.patient_name, alert.created_at, alert.updated_at, alert.location_available,
      alert.lat, alert.lon].join('~')).join('|');
  // Skip identical re-renders so the live region does not re-announce or replay its animation.
  if (sig === EMERGENCY_BANNER_SIG) return;
  EMERGENCY_BANNER_SIG = sig;

  if (!activeAlerts.length) {
    banner.classList.remove('show');
    banner.innerHTML = '';
    EMERGENCY_BANNER_SHOWING = false;
    EMERGENCY_BANNER_ALERT_ID = null;
    return;
  }
  banner.innerHTML = activeAlerts.map(active => {
    const person = active.patient_name || 'Person on file';
    const loc = active.location_available
      ? (Number(active.lat).toFixed(4) + ', ' + Number(active.lon).toFixed(4))
      : 'location unavailable';
    const raised = active.created_at ? new Date(active.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';
    const updated = active.updated_at ? new Date(active.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';
    return `<div class="emergency-banner-item">
      <span class="eb-icon" aria-hidden="true">🆘</span>
      <div class="eb-body">
        <div class="eb-title">Emergency alert — ${escapeHtml(person)}</div>
        <div class="eb-detail">Raised ${raised} · Status: Active · ${loc} · updated ${updated}</div>
      </div>
      <div class="eb-actions">
        <button type="button" class="eb-btn" onclick="openEmergencyPanel()">Open Emergency Page</button>
        <button type="button" class="eb-dismiss" onclick="dismissEmergencyBanner()">Dismiss</button>
      </div>
    </div>`;
  }).join('');
  banner.classList.add('show');
  EMERGENCY_BANNER_SHOWING = true;
  EMERGENCY_BANNER_ALERT_ID = String(activeAlerts[0].id);
}

function dismissEmergencyBanner() {
  EMERGENCIES.filter(alert => String(alert.status).toLowerCase() === 'active')
    .forEach(alert => EMERGENCY_BANNER_DISMISSED.add(String(alert.id)));
  const banner = document.getElementById('emergency-banner');
  if (banner) {
    banner.classList.remove('show');
    banner.innerHTML = '';
  }
  EMERGENCY_BANNER_SHOWING = false;
  EMERGENCY_BANNER_ALERT_ID = null;
}

// ── Startup wiring ────────────────────────────────────────
function bindGlobalUi() {
  document.addEventListener('click', event => {
    if (!event.target.closest('.user-menu-wrap')) closeUserMenu();
    if (!event.target.closest('.topbar-search') && !event.target.closest('.hm-search-wrap')) closeSearch();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeUserMenu(); closeSearch(); closeGlassDrawer(); }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      const s = document.querySelector('#page-overview.active #hm-search') || document.getElementById('topbar-search');
      if (s) { s.focus(); s.select(); }
    }
  });

  const grid = document.getElementById('dept-grid');
  if (grid) {
    grid.addEventListener('click', event => {
      const card = event.target.closest('.dept-card, [data-dept]');
      if (!card) return;
      const heading = card.querySelector('.dept-name, .card-title, .section-title, h3');
      const label = card.getAttribute('data-dept') || (heading ? heading.textContent.trim() : '');
      if (label) showDepartment(label);
    });
  }

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => setTimeout(moveNavIndicator, 40));
    Array.prototype.slice.call(item.childNodes).forEach(node => {
      if (node.nodeType === 3 && node.textContent.trim()) {
        const span = document.createElement('span');
        span.className = 'nav-label';
        span.textContent = node.textContent.trim();
        item.replaceChild(span, node);
      }
    });
  });

  window.addEventListener('resize', () => { applyNavCollapsed(); moveNavIndicator(); });
  window.addEventListener('pagehide', stopEmergencyLocationUpdates);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopEmergencyLocationUpdates();
    else refreshEmergencyState(false);
  });
  setInterval(() => refreshEmergencyState(true), 15000);
  refreshNotifications(false);
}

(async function init() {
  const boot = await Store.bootstrap();
  renderAppointments();
  renderPatients(DATA.patients);
  renderDoctors();
  renderDepartments();
  renderSchedule();
  renderBilling();
  renderInventory();
  renderMessages();
  renderAllotments();
  fetchBackendAllotments(true);
  initDashboard();
  initQrCode();
  startShiftTimer();

  document.getElementById('menuBtn').style.display = 'flex';
  applyNavCollapsed();
  moveNavIndicator();
  bindGlobalUi();
  renderDashboardStats();
  renderInventoryStats();
  refreshNotifications(false);

  await bootstrapAuth({ autoOpen: true });
  // After auth resolves, navigate to the overview page if signed in.
  // If not signed in, the login screen is shown and the app stays hidden.
  if (readSession()) {
    navTo('overview', document.querySelector('.nav-item[data-page="overview"]'));
  }
  applyRoleBasedNav();
  await refreshEmergencyState(false);
  if (!boot.online) {
    console.warn('[store] persistence disabled for this session');
  }
})();
