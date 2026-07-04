/**
 * Tounes Stories - Game Engine
 */

// --- GAME STATE ---
const state = {
  time: 8 * 60, // 08:00
  day: 1,
  season: 'Spring',
  location: 'campus',
  money: 150,
  debt: 0,
  debtDays: 0,
  vehicle: 'none',
  stats: { energy: 80, stress: 20, academic: 50, social: 30, heat: 0 },
  activeMissions: [],
  completedMissions: [],
  inventory: []
};

// --- ITEMS DATABASE ---
const ITEMS = {
  coffee: { id: 'coffee', name: 'Capucin', icon: '☕', desc: '+15 Energy, -5 Stress', cost: 2, effect: { energy: 15, stress: -5 } },
  brik: { id: 'brik', name: 'Brik a l\'Oeuf', icon: '🥟', desc: '+25 Energy', cost: 3, effect: { energy: 25 } },
  energy_drink: { id: 'energy_drink', name: 'RedBull', icon: '🥫', desc: '+40 Energy, +10 Stress', cost: 5, effect: { energy: 40, stress: 10 } },
  cigar: { id: 'cigar', name: 'Cigarette', icon: '🚬', desc: '-20 Stress, -5 Energy', cost: 1, effect: { stress: -20, energy: -5 } }
};

// --- SCHEDULE ---
const SCHEDULE = {
  student: [
    { time: 10 * 60, name: "Constitutional Law Class", loc: "campus", stat: "academic", reward: 10, penalty: 15 }
  ],
  lawyer: [
    { time: 9 * 60, name: "Morning Court Hearing", loc: "tunis_court", stat: "academic", reward: 15, penalty: 20 }
  ],
  astrologer: [
    { time: 14 * 60, name: "Corporate Standup", loc: "lac_office", stat: "stress", reward: 0, penalty: 20 }
  ],
  crypto: [
    { time: 15 * 60, name: "Alpha Group Call", loc: "coworking", stat: "social", reward: 15, penalty: 10 }
  ]
};

// --- DATABASE ---
const LOCATIONS = {
  home: { name: 'Your Apartment', city: 'Tunis', type: 'social', desc: 'Your messy safe haven. Rent is always looming.', x: 120, y: 200 },
  campus: { name: 'Cité Universitaire', city: 'Tunis', type: 'academic', desc: 'Crowded amphitheatres and cheap coffee.', x: 150, y: 120 },
  cafe_tunis: { name: 'Café de Paris', city: 'Tunis', type: 'social', desc: 'Intellectuals, students, and thick cigarette smoke.', x: 200, y: 180 },
  medina: { name: 'Medina of Tunis', city: 'Tunis', type: 'social', desc: 'Narrow streets, shops, and hidden offices.', x: 260, y: 140 },
  tunis_court: { name: 'Palais de Justice', city: 'Tunis', type: 'economic', desc: 'High stakes, thick files, and stressed lawyers.', x: 230, y: 160 },
  lac_office: { name: 'Lac 2 Corporate', city: 'Tunis', type: 'economic', desc: 'Glass buildings, startup bros, and toxic managers.', x: 300, y: 100 },
  coworking: { name: 'Hub Coworking', city: 'Tunis', type: 'social', desc: 'Neon lights, free coffee, and people talking about Web3.', x: 200, y: 120 },
  sousse_beach: { name: 'Boujaafar Beach', city: 'Sousse', type: 'social', desc: 'Tourists and locals escaping the heat.', x: 500, y: 280 },
  sousse_hotel: { name: 'Marhaba Hotel', city: 'Sousse', type: 'economic', desc: 'Seasonal jobs and foreign currency.', x: 550, y: 320 }
};

const NPCS = {
  yassine: { name: 'Yassine', title: 'The Hustler', avatar: '😎', rep: 'neutral', role: 'Fixer', desc: 'Always has a gig or a problem.' },
  prof_ayari: { name: 'Prof. Ayari', title: 'Law Professor', avatar: '👨‍🏫', rep: 'good', role: 'Academic', desc: 'Strict but respects hard work.' },
  mariem: { name: 'Mariem', title: 'Student Activist', avatar: '✊', rep: 'good', role: 'Activist', desc: 'Organizes protests, very stressed.' },
  uncle_tarek: { name: 'Uncle Tarek', title: 'Café Owner', avatar: '☕', rep: 'good', role: 'Employer', desc: 'Needs help during the summer.' },
  officer_benali: { name: 'Officer Ben Ali', title: 'Police', avatar: '👮', rep: 'bad', role: 'Authority', desc: 'Checking IDs, easily annoyed.' },
  mr_kamel: { name: 'Mr. Kamel', title: 'Wealthy Businessman', avatar: '💼', rep: 'neutral', role: 'Client', desc: 'Needs a lawyer to clean up a "misunderstanding".' },
  sarah_gf: { name: 'Sarah', title: 'Girlfriend', avatar: '👩‍❤️‍👩', rep: 'good', role: 'Partner', desc: 'Supportive but worried about your burnout.' },
  toxic_boss: { name: 'Mr. Slim', title: 'Startup Manager', avatar: '👔', rep: 'bad', role: 'Boss', desc: 'Expects 80 hours a week for minimum wage.' },
  reddit_anon: { name: 'DogeFather_TN', title: 'Reddit Mod', avatar: '👽', rep: 'neutral', role: 'Shitposter', desc: 'Always hyping up the next rug pull.' },
  influencer_amine: { name: 'AmineTech', title: 'Tech YouTuber', avatar: '📱', rep: 'good', role: 'Creator', desc: 'Wants to collab on a video about crypto.' }
};

const MISSIONS = {
  exam_prep: {
    id: 'exam_prep', title: 'Constitutional Law Exam',
    desc: 'Prof. Ayari\'s exam is tomorrow. Study hard or find... alternative methods.',
    tags: ['academic', 'risk'],
    steps: ['Go to the Campus', 'Choose to Study or buy notes from Yassine'],
    rewards: { academic: 20, stress: 15 }
  },
  freelance_gig: {
    id: 'freelance_gig', title: 'Translate Menu for Hotel',
    desc: 'A hotel in Sousse needs its menu translated to English by tonight.',
    tags: ['economic'],
    steps: ['Check Phone for gig details', 'Translate (costs energy)', 'Deliver'],
    rewards: { money: 80, energy: -20 }
  },
  protest_coverage: {
    id: 'protest_coverage', title: 'Campus Protest',
    desc: 'Mariem is organizing a strike. Join them or stay away to avoid police.',
    tags: ['social', 'risk'],
    steps: ['Meet Mariem at Campus', 'Decide your stance'],
    rewards: { social: 30, stress: 20 }
  },
  court_case: {
    id: 'court_case', title: 'Defend Mr. Kamel',
    desc: 'Mr. Kamel is accused of tax evasion. He wants you to stall the judge.',
    tags: ['economic', 'risk'],
    steps: ['Go to Palais de Justice', 'Argue the case'],
    rewards: { money: 1500, stress: 40 }
  },
  corporate_burnout: {
    id: 'corporate_burnout', title: 'The 9-to-5 Ultimatumn',
    desc: 'Mr. Slim wants you to stay late AGAIN. You have a remote astrology reading in 1 hour.',
    tags: ['economic', 'risk'],
    steps: ['Go to Lac 2 Office', 'Confront your boss'],
    rewards: { stress: -20, energy: 30 }
  },
  astrology_reading: {
    id: 'astrology_reading', title: 'Remote Tarot Reading',
    desc: 'A wealthy client from Dubai wants a reading over Zoom.',
    tags: ['social', 'economic'],
    steps: ['Check phone', 'Do the reading'],
    rewards: { money: 150, energy: -20 }
  },
  memecoin_pump: {
    id: 'memecoin_pump', title: 'Shill on Reddit',
    desc: 'DogeFather_TN needs help hyping $HARISSA coin on the Tunisia subreddit.',
    tags: ['social', 'risk'],
    steps: ['Go to Coworking Space', 'Post on Reddit'],
    rewards: { money: 200, stress: 30 }
  },
  podcast_invite: {
    id: 'podcast_invite', title: 'AmineTech Podcast',
    desc: 'Record a podcast explaining how to bypass central bank blocks.',
    tags: ['social', 'academic'],
    steps: ['Meet Amine at Coworking', 'Record the pod'],
    rewards: { social: 40, academic: 10 }
  },
  blocked_funds: {
    id: 'blocked_funds', title: 'Freelance Funds Blocked',
    desc: 'Your Upwork transfer is blocked by the Central Bank. You need cash NOW. Yassine has a risky proposition.',
    tags: ['economic', 'risk'],
    steps: ['Talk to Yassine', 'Sell the stash to friends', 'Collect 60 DT', 'Owe 100 DT'],
    rewards: { money: 60, heat: 40, stress: 30 }
  }
};

const MESSAGES = [
  { sender: 'Yassine', preview: 'Bro, need those notes?', time: '07:45', read: false },
  { sender: 'Mom', preview: 'Did you eat? I sent you 50 DT.', time: 'Yesterday', read: true }
];

// --- CORE FUNCTIONS ---
function updateHUD() {
  const h = Math.floor(state.time / 60).toString().padStart(2, '0');
  const m = (state.time % 60).toString().padStart(2, '0');
  document.getElementById('hud-time').innerText = `${h}:${m}`;
  
  let moneyStr = `💵 ${state.money} DT`;
  if (state.debt > 0) {
    moneyStr += ` | 💳 -${state.debt} DT`;
  }
  document.getElementById('money-display').innerText = moneyStr;
  
  document.getElementById('energy-fill').style.width = `${state.stats.energy}%`;
  document.getElementById('stress-fill').style.width = `${state.stats.stress}%`;
  document.getElementById('academic-fill').style.width = `${state.stats.academic}%`;
  document.getElementById('social-fill').style.width = `${state.stats.social}%`;
  document.getElementById('heat-fill').style.width = `${state.stats.heat}%`;
  document.getElementById('heat-val').innerText = state.stats.heat;
  
  const loc = LOCATIONS[state.location];
  document.getElementById('location-tag').innerText = `📍 ${loc.name} — ${loc.city}`;
  
  checkGameConditions();
}

function checkGameConditions() {
  if (state.stats.stress >= 100) {
    document.getElementById('result-title').innerText = 'Game Over: Burnout';
    document.getElementById('result-desc').innerText = 'The stress of exams, money, and society finally broke you. You decided to take a semester off.';
    document.getElementById('result-rewards').innerHTML = '';
    document.getElementById('mission-result').classList.remove('hidden');
    state.stats.stress = 0; // Prevent infinite loop
    return;
  }
  
  if (state.stats.academic >= 100 && state.money >= 500) {
    document.getElementById('result-title').innerText = 'Victory: Graduation & Independence';
    document.getElementById('result-desc').innerText = 'You passed your exams with flying colors and saved up enough money to start your own life. You survived the Tunisian student experience.';
    document.getElementById('result-rewards').innerHTML = '';
    document.getElementById('mission-result').classList.remove('hidden');
    // Prevent re-triggering immediately
    state.stats.academic = 99;
  }
}

function advanceTime(mins) {
  const oldTime = state.time;
  state.time += mins;
  let dayWrapped = false;
  if (state.time >= 24 * 60) {
    state.time -= 24 * 60;
    state.day++;
    dayWrapped = true;
    triggerDailyEvent();
  }
  
  // Check Schedule
  checkSchedule(oldTime, state.time, dayWrapped);
  
  // Natural drain
  state.stats.energy = Math.max(0, state.stats.energy - (mins / 60) * 5);
  updateHUD();
  updateWorldVisuals();
  
  // 5% chance of random event when advancing time significantly (like traveling or working)
  if (mins >= 30 && Math.random() < 0.05) {
    triggerRandomEvent();
  }
  
  // Police Heat Check (Wanted Level)
  if (state.stats.heat > 50 && Math.random() < (state.stats.heat / 200)) {
    triggerPoliceEncounter();
  }
}

function checkSchedule(oldTime, newTime, dayWrapped) {
  const scheds = SCHEDULE[state.role] || [];
  for (let s of scheds) {
    let passed = false;
    if (!dayWrapped) {
      if (oldTime < s.time && newTime >= s.time) passed = true;
    } else {
      if (oldTime < s.time || newTime >= s.time) passed = true;
    }
    
    if (passed) {
      if (state.location === s.loc) {
        showToast(`Attended: ${s.name}!`);
        if (s.stat === 'academic') state.stats.academic = Math.min(100, state.stats.academic + s.reward);
        if (s.stat === 'social') state.stats.social = Math.min(100, state.stats.social + s.reward);
        if (s.stat === 'stress') state.stats.stress = Math.max(0, state.stats.stress - s.reward);
      } else {
        showToast(`MISSED: ${s.name}!`);
        if (s.stat === 'academic') state.stats.academic = Math.max(0, state.stats.academic - s.penalty);
        if (s.stat === 'social') state.stats.social = Math.max(0, state.stats.social - s.penalty);
        if (s.stat === 'stress') state.stats.stress = Math.min(100, state.stats.stress + s.penalty);
      }
    }
  }
}

function triggerPoliceEncounter() {
  document.getElementById('dialogue-box').classList.add('hidden'); // Clear any dialogue
  showToast('🚨 The police stopped you!');
  state.stats.stress += 30;
  
  if (state.stats.heat > 80) {
    startDialogue('officer_benali', 
      "We've been looking for you. You're causing too much trouble.",
      [
        { text: "Bribe him (50 DT)", action: () => {
          if (state.money >= 50) {
            state.money -= 50; state.stats.heat = 0;
            completeMission('police_encounter', { text: 'You paid them off.' });
            showToast('You bribed the officer. Heat cleared.');
          } else {
            showToast('Not enough money! You got arrested.');
            state.stats.heat = 0; state.time += 240; state.money = 0; updateHUD(); document.getElementById('dialogue-box').classList.add('hidden');
          }
        }},
        { text: "Get arrested (Lose all money, +4 Hours)", action: () => {
          state.stats.heat = 0; state.time += 240; state.money = 0; updateHUD(); document.getElementById('dialogue-box').classList.add('hidden'); showToast('You spent the night in a cell.');
        }}
      ]
    );
  } else {
    startDialogue('officer_benali',
      "ID card! What are you doing here? You look suspicious.",
      [
        { text: "I'm just a student/worker! (Talk your way out)", action: () => {
          state.stats.heat = Math.max(0, state.stats.heat - 20); updateHUD(); document.getElementById('dialogue-box').classList.add('hidden'); showToast('He let you go with a warning.');
        }},
        { text: "Run! (+30 Heat, High Risk)", action: () => {
          if (Math.random() > 0.5) { state.stats.heat += 30; state.location = 'medina'; updateHUD(); document.getElementById('dialogue-box').classList.add('hidden'); showToast('You escaped into the Medina.'); }
          else { state.stats.heat = 0; state.time += 240; state.money = 0; updateHUD(); document.getElementById('dialogue-box').classList.add('hidden'); showToast('Caught! You spent the night in a cell.'); }
        }}
      ]
    );
  }
}

function triggerDailyEvent() {
  showToast(`Day ${state.day} begins... Rent is due soon.`);
  state.stats.stress += 5; // Daily anxiety
  
  if (state.debt > 0) {
    state.debtDays++;
    if (state.debtDays >= 3) {
      triggerDebtCollection();
    } else {
      showToast(`Reminder: You owe ${state.debt} DT. (Day ${state.debtDays}/3)`);
    }
  }
}

function triggerDebtCollection() {
  document.getElementById('dialogue-box').classList.add('hidden');
  startDialogue('yassine', 
    "Bro, it's been 3 days. You think this is a charity? The guys are asking for their money. Where is my 100 DT?",
    [
      { text: "Here is your money. (-100 DT)", action: () => {
        if (state.money >= state.debt) {
          state.money -= state.debt;
          state.debt = 0;
          state.debtDays = 0;
          updateHUD();
          document.getElementById('dialogue-box').classList.add('hidden');
          showToast('You paid Yassine off. Debt cleared.');
        } else {
          showToast("You don't have enough money! You need " + state.debt + " DT.");
        }
      }},
      { text: "I don't have it... please!", action: () => {
        state.stats.stress = 90; 
        state.stats.energy = 0;
        state.money = 0; // He takes whatever you have
        let msg = 'Yassine beat you up and took all your cash.';
        if (state.vehicle === 'scooter') {
           state.vehicle = 'none'; // Takes your scooter
           msg = 'Yassine took your cash AND your scooter!';
        }
        state.debt = 0; // Debt forgiven through pain
        state.debtDays = 0;
        updateHUD();
        document.getElementById('dialogue-box').classList.add('hidden');
        showToast(msg);
      }}
    ]
  );
}

function triggerRandomEvent() {
  const events = [
    { text: "Mom called. She sent you 20 DT.", money: 20, stress: -5 },
    { text: "Your phone screen cracked. Cost 30 DT to fix.", money: -30, stress: 10 },
    { text: "Unexpected traffic strike. You lost 1 hour.", time: 60, stress: 15 },
    { text: "You found a great study group online.", academic: 5, energy: -5 }
  ];
  
  const ev = events[Math.floor(Math.random() * events.length)];
  
  if (ev.money) state.money += ev.money;
  if (ev.stress) state.stats.stress += ev.stress;
  if (ev.academic) state.stats.academic += ev.academic;
  if (ev.energy) state.stats.energy += ev.energy;
  if (ev.time) state.time += ev.time;
  
  showToast(`Event: ${ev.text}`);
  updateHUD();
}

function updateWorldVisuals() {
  const canvas = document.getElementById('world-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  // Responsive sizing
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const h = state.time / 60;
  let gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  
  if (h >= 6 && h < 10) { // Morning
    gradient.addColorStop(0, '#87CEEB'); // Sky Blue
    gradient.addColorStop(1, '#e0f6ff');
  } else if (h >= 10 && h < 16) { // Day
    gradient.addColorStop(0, '#4facfe');
    gradient.addColorStop(1, '#00f2fe');
  } else if (h >= 16 && h < 19) { // Sunset
    gradient.addColorStop(0, '#ff7e5f');
    gradient.addColorStop(1, '#feb47b');
  } else { // Night
    gradient.addColorStop(0, '#0f2027');
    gradient.addColorStop(0.5, '#203a43');
    gradient.addColorStop(1, '#2c5364');
  }
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add some aesthetic ambient light or stars at night
  if (h < 6 || h >= 19) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    for(let i=0; i<50; i++) {
      ctx.beginPath();
      // Pseudo-random stars based on fixed seeds so they don't jump around
      let sx = (Math.sin(i * 123) * 0.5 + 0.5) * canvas.width;
      let sy = (Math.cos(i * 321) * 0.5 + 0.5) * (canvas.height / 2);
      ctx.arc(sx, sy, Math.random() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  // === DRAW CHARACTER BODY ===
  drawCharacter(ctx, canvas.width / 2, canvas.height - 120, h);
}

function drawCharacter(ctx, x, y, hour) {
  // Silhouette color (darker at night, lighter during day to match contrast)
  const isNight = (hour < 6 || hour >= 19);
  ctx.fillStyle = isNight ? '#050508' : '#151520';
  
  // Head
  ctx.beginPath();
  ctx.arc(x, y - 100, 22, 0, Math.PI * 2);
  ctx.fill();
  
  // Torso
  ctx.beginPath();
  ctx.roundRect(x - 25, y - 70, 50, 90, 15);
  ctx.fill();
  
  // Role-specific accessories
  ctx.fillStyle = isNight ? '#111' : '#2a2a3a';
  if (state.role === 'student') {
    // Backpack
    ctx.beginPath();
    ctx.roundRect(x - 35, y - 60, 20, 60, 8);
    ctx.fill();
    // Book in hand
    ctx.fillStyle = '#3498db';
    ctx.fillRect(x + 20, y - 30, 15, 25);
  } else if (state.role === 'lawyer') {
    // Briefcase
    ctx.fillStyle = '#8e44ad';
    ctx.fillRect(x + 30, y - 10, 25, 20);
    ctx.fillRect(x + 38, y - 15, 10, 5); // handle
    // Shoulders (suit)
    ctx.fillStyle = isNight ? '#050508' : '#151520';
    ctx.fillRect(x - 30, y - 70, 60, 10);
  } else if (state.role === 'astrologer') {
    // Floating Crystal Ball
    ctx.fillStyle = 'rgba(155, 89, 182, 0.8)';
    ctx.beginPath();
    ctx.arc(x, y - 40, 18, 0, Math.PI * 2);
    ctx.fill();
    // Glow
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#9b59b6';
    ctx.arc(x, y - 40, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else if (state.role === 'crypto') {
    // Phone screen glowing
    ctx.fillStyle = '#2ecc71';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#2ecc71';
    ctx.fillRect(x + 15, y - 50, 10, 18);
    ctx.shadowBlur = 0;
    // Backwards cap
    ctx.fillStyle = isNight ? '#050508' : '#151520';
    ctx.fillRect(x + 10, y - 110, 25, 8);
  }
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3000);
}

// --- UI LOGIC ---
document.getElementById('start-btn').addEventListener('click', () => {
  document.getElementById('splash-screen').classList.add('hidden');
  document.getElementById('char-select').classList.remove('hidden');
});

document.getElementById('play-student-btn').addEventListener('click', () => {
  document.getElementById('char-select').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
  state.role = 'student';
  startGame();
});

document.getElementById('play-lawyer-btn').addEventListener('click', () => {
  document.getElementById('char-select').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
  
  // Lawyer Starting State
  state.role = 'lawyer';
  state.location = 'tunis_court';
  state.money = 1200;
  state.stats.academic = 80;
  state.stats.social = 60;
  
  // Adjust UI labels
  document.getElementById('academic-fill').parentElement.previousElementSibling.innerText = '⚖️ Influence';
  document.getElementById('academic-val').id = 'influence-val';
  
  startGame();
});

document.getElementById('play-astrologer-btn').addEventListener('click', () => {
  document.getElementById('char-select').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
  
  // Astrologer Starting State
  state.role = 'astrologer';
  state.location = 'lac_office';
  state.money = 300;
  state.stats.energy = 20; // Starts exhausted
  state.stats.stress = 85; // On the brink
  state.stats.social = 70;
  state.stats.academic = 40; // Re-used for 'Mysticism'
  
  // Adjust UI labels
  document.getElementById('academic-fill').parentElement.previousElementSibling.innerText = '🔮 Mysticism';
  document.getElementById('academic-val').id = 'mysticism-val';
  
  startGame();
});

document.getElementById('play-crypto-btn').addEventListener('click', () => {
  document.getElementById('char-select').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
  
  // Crypto Starting State
  state.role = 'crypto';
  state.location = 'coworking';
  state.money = 50; // All tied up in crypto
  state.stats.energy = 60; 
  state.stats.stress = 50; 
  state.stats.social = 80;
  state.stats.academic = 60; // Re-used for 'Clout'
  
  // Adjust UI labels
  document.getElementById('academic-fill').parentElement.previousElementSibling.innerText = '📈 Clout';
  document.getElementById('academic-val').id = 'clout-val';
  
  startGame();
});

document.getElementById('btn-profile').addEventListener('click', () => {
  renderProfile();
  togglePanel('profile-panel');
});

// Panel toggles
document.querySelectorAll('.close-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const target = e.target.getAttribute('data-target');
    document.getElementById(target).classList.add('hidden');
  });
});

document.getElementById('btn-phone').addEventListener('click', () => togglePanel('phone-panel'));
document.getElementById('btn-map').addEventListener('click', () => {
  togglePanel('map-panel');
  renderMap();
});
document.getElementById('btn-missions').addEventListener('click', () => {
  renderMissions();
  togglePanel('missions-panel');
});
document.getElementById('btn-inventory').addEventListener('click', () => {
  renderInventory();
  togglePanel('inventory-panel');
});

function togglePanel(id) {
  const p = document.getElementById(id);
  p.classList.toggle('hidden');
}

// Phone Tabs
document.querySelectorAll('.phone-tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    document.querySelectorAll('.phone-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.phone-content').forEach(c => c.classList.add('hidden'));
    e.target.classList.add('active');
    document.getElementById(`phone-${e.target.getAttribute('data-tab')}`).classList.remove('hidden');
  });
});

// Basic Actions
document.getElementById('btn-rest').addEventListener('click', () => {
  state.stats.energy = Math.min(100, state.stats.energy + 30);
  state.stats.stress = Math.max(0, state.stats.stress - 10);
  advanceTime(120);
  showToast('You rested for 2 hours.');
});

document.getElementById('btn-study').addEventListener('click', () => {
  if (state.stats.energy < 20) { showToast('Too tired to study.'); return; }
  state.stats.energy -= 20;
  state.stats.stress += 15;
  state.stats.academic += 10;
  advanceTime(180);
  showToast('Studied for 3 hours. +Academic, -Energy');
});

// Location Actions Menu
document.getElementById('location-tag').addEventListener('click', () => {
  renderLocationActions();
  togglePanel('location-menu');
});

function renderLocationActions() {
  const acts = document.getElementById('loc-menu-actions');
  const loc = LOCATIONS[state.location];
  document.getElementById('loc-menu-title').innerText = loc.name;
  
  let html = '';
  if (state.location === 'campus') {
    html += `<button class="loc-action-btn" onclick="performAction('study_campus')">📚 Study in Library (-15 Energy, +15 Academic)</button>`;
    html += `<button class="loc-action-btn" onclick="performAction('hangout_campus')">☕ Hang out at buvette (-5 DT, -10 Stress)</button>`;
    html += `<button class="loc-action-btn" onclick="buyItem('brik')">🥟 Buy Brik (3 DT)</button>`;
    if (state.debt > 0) html += `<button class="loc-action-btn" style="color:var(--red);" onclick="payDebt()">💸 Pay off Yassine (-${state.debt} DT)</button>`;
  } else if (state.location === 'cafe_tunis') {
    html += `<button class="loc-action-btn" onclick="performAction('drink_coffee')">☕ Drink Capucin (-2 DT, +10 Energy)</button>`;
    html += `<button class="loc-action-btn" onclick="performAction('meet_contacts')">🗣️ Network (-10 Energy, +15 Social)</button>`;
    html += `<button class="loc-action-btn" onclick="buyItem('coffee')">☕ Buy Capucin To-Go (2 DT)</button>`;
    html += `<button class="loc-action-btn" onclick="buyItem('cigar')">🚬 Buy Cigarettes (1 DT)</button>`;
    if (state.debt > 0) html += `<button class="loc-action-btn" style="color:var(--red);" onclick="payDebt()">💸 Pay off Yassine (-${state.debt} DT)</button>`;
  } else if (state.location === 'home') {
    html += `<button class="loc-action-btn" onclick="performAction('sleep_home')">🛏️ Sleep in bed (Full Restore, 8 Hours)</button>`;
    html += `<button class="loc-action-btn" onclick="performAction('astrology_reading_gig')">🔮 Zoom Astrology Reading (+30 DT, +15 Stress)</button>`;
    html += `<button class="loc-action-btn" onclick="performAction('vibe_code')">💻 Vibe Coding (+80 DT, -40 Energy)</button>`;
    html += `<button class="loc-action-btn" onclick="performAction('write_article')">✍️ Write Tech Article (+50 DT, -30 Energy)</button>`;
  } else if (state.location === 'sousse_hotel') {
    html += `<button class="loc-action-btn" onclick="performAction('work_shift')">💼 Work summer shift (+40 DT, -30 Energy, +20 Stress)</button>`;
  } else if (state.location === 'coworking') {
    html += `<button class="loc-action-btn" onclick="performAction('vibe_code')">💻 Vibe Coding (+80 DT, -40 Energy)</button>`;
    html += `<button class="loc-action-btn" onclick="performAction('write_article')">✍️ Write Tech Article (+50 DT, -30 Energy)</button>`;
    html += `<button class="loc-action-btn" onclick="buyItem('energy_drink')">🥫 Buy RedBull (5 DT)</button>`;
  } else if (state.location === 'sousse_beach') {
    html += `<button class="loc-action-btn" onclick="performAction('swim')">🏖️ Swim and relax (-20 Stress, +5 Energy)</button>`;
  } else if (state.location === 'medina') {
    html += `<button class="loc-action-btn" onclick="performAction('shady_deal')">🕵️ Shady Deal (+50 DT, +20 Heat, +10 Stress)</button>`;
    if (state.vehicle === 'none') {
      html += `<button class="loc-action-btn" onclick="buyVehicle('scooter', 300)">🛵 Buy Used Peugeot 103 (300 DT)</button>`;
    }
  } else {
    html += `<p style="font-size:0.8rem; color:var(--text-muted); text-align:center;">Nothing special to do here right now.</p>`;
  }
  acts.innerHTML = html;
}

window.payDebt = function() {
  if (state.money >= state.debt) {
    state.money -= state.debt;
    state.debt = 0;
    state.debtDays = 0;
    updateHUD();
    renderLocationActions();
    showToast('You paid off your debt to Yassine.');
  } else {
    showToast("You don't have enough money to clear the debt.");
  }
};

window.buyVehicle = function(type, price) {
  if (state.money >= price) {
    state.money -= price;
    state.vehicle = type;
    showToast(`Bought a Peugeot 103! Travel is now cheaper and faster.`);
    updateHUD();
    renderLocationActions();
  } else {
    showToast('Not enough money!');
  }
};

window.buyItem = function(itemId) {
  const item = ITEMS[itemId];
  if (state.money >= item.cost) {
    state.money -= item.cost;
    state.inventory.push(itemId);
    showToast(`Bought ${item.name} for ${item.cost} DT.`);
    updateHUD();
    renderLocationActions(); // re-render just in case money updates
  } else {
    showToast('Not enough money!');
  }
};

window.useItem = function(index) {
  const itemId = state.inventory[index];
  const item = ITEMS[itemId];
  
  if (item.effect.energy) state.stats.energy = Math.min(100, Math.max(0, state.stats.energy + item.effect.energy));
  if (item.effect.stress) state.stats.stress = Math.min(100, Math.max(0, state.stats.stress + item.effect.stress));
  
  state.inventory.splice(index, 1);
  showToast(`Used ${item.name}.`);
  updateHUD();
  renderInventory();
};

function renderInventory() {
  const p = document.getElementById('inventory-list-panel');
  if (state.inventory.length === 0) {
    p.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem; padding: 10px;">Your backpack is empty.</p>';
    return;
  }
  
  p.innerHTML = state.inventory.map((itemId, i) => {
    const item = ITEMS[itemId];
    return `
      <div class="mission-card" style="display:flex; justify-content: space-between; align-items: center;">
        <div>
          <span style="font-size:1.5rem;">${item.icon}</span>
          <span style="font-weight: bold; margin-left: 8px;">${item.name}</span>
          <div style="font-size: 0.8rem; color: #888;">${item.desc}</div>
        </div>
        <button class="btn-primary" style="padding: 4px 8px;" onclick="useItem(${i})">Use</button>
      </div>
    `;
  }).join('');
}

window.performAction = function(action) {
  if (action === 'study_campus') {
    if (state.stats.energy < 15) return showToast('Too tired.');
    state.stats.energy -= 15; state.stats.academic += 15; advanceTime(120);
    showToast('Studied at the library.');
  } else if (action === 'hangout_campus') {
    if (state.money < 5) return showToast('Not enough money.');
    state.money -= 5; state.stats.stress = Math.max(0, state.stats.stress - 10); advanceTime(60);
    showToast('Drank a terrible coffee and relaxed.');
  } else if (action === 'drink_coffee') {
    if (state.money < 2) return showToast('Not enough money.');
    state.money -= 2; state.stats.energy = Math.min(100, state.stats.energy + 10); advanceTime(30);
    showToast('Enjoyed a strong Capucin.');
  } else if (action === 'meet_contacts') {
    if (state.stats.energy < 10) return showToast('Too tired to network.');
    state.stats.energy -= 10; state.stats.social += 15; advanceTime(90);
    showToast('Met some useful contacts at the café.');
  } else if (action === 'work_shift') {
    if (state.stats.energy < 30) return showToast('Too exhausted to work a shift.');
    state.stats.energy -= 30; state.stats.stress += 20; state.money += 40; advanceTime(240); // 4 hours
    showToast('Worked a long shift at the hotel.');
  } else if (action === 'swim') {
    state.stats.stress = Math.max(0, state.stats.stress - 20); state.stats.energy = Math.min(100, state.stats.energy + 5); advanceTime(120);
    showToast('Went for a swim at Boujaafar.');
  } else if (action === 'shady_deal') {
    state.money += 50; state.stats.heat += 20; state.stats.stress += 10; advanceTime(60);
    showToast('Completed a sketchy deal in the Medina.');
  } else if (action === 'sleep_home') {
    state.stats.energy = 100; state.stats.stress = Math.max(0, state.stats.stress - 30); advanceTime(480);
    showToast('Slept like a baby in your own bed.');
  } else if (action === 'astrology_reading_gig') {
    if (state.stats.energy < 15) return showToast('Too exhausted to read stars.');
    state.money += 30; state.stats.stress += 15; state.stats.energy -= 10; advanceTime(60);
    showToast('Did a tarot reading on Zoom. Easy money, but exhausting.');
  } else if (action === 'vibe_code') {
    if (state.stats.energy < 40) return showToast('Need more energy to vibe code.');
    state.money += 80; state.stats.stress += 10; state.stats.energy -= 40; state.stats.academic += 5; advanceTime(180);
    showToast('Put on lofi beats and shipped a feature. +80 DT!');
  } else if (action === 'write_article') {
    if (state.stats.energy < 30) return showToast('Too tired to write.');
    state.money += 50; state.stats.energy -= 30; state.stats.academic += 10; advanceTime(120);
    showToast('Wrote an article about African Startups. +50 DT.');
  }
  updateHUD();
  togglePanel('location-menu');
};

function renderPhone() {
  // Messages
  const ml = document.getElementById('messages-list');
  ml.innerHTML = MESSAGES.map(m => `
    <div class="msg-item ${m.read ? '' : 'msg-unread'}">
      <div class="msg-avatar">👤</div>
      <div class="msg-body">
        <div class="msg-sender">${m.sender}</div>
        <div class="msg-preview">${m.preview}</div>
      </div>
      <div class="msg-time">${m.time}</div>
    </div>
  `).join('');
  
  // Contacts
  const cl = document.getElementById('contacts-list');
  cl.innerHTML = Object.values(NPCS).map(n => `
    <div class="contact-item">
      <div class="contact-avatar">${n.avatar}</div>
      <div>
        <div class="contact-name">${n.name}</div>
        <div class="contact-role">${n.role}</div>
      </div>
      <div class="contact-rep rep-${n.rep}">${n.rep}</div>
    </div>
  `).join('');
  
  // Gigs
  const gl = document.getElementById('gigs-list');
  gl.innerHTML = `
    <div class="gig-item">
      <div class="gig-title">Hotel Menu Translation</div>
      <div class="gig-client">Marhaba Hotel, Sousse</div>
      <div class="gig-meta">
        <span class="gig-pay">80 DT</span>
        <button class="gig-accept" onclick="acceptMission('freelance_gig')">Accept</button>
      </div>
    </div>
    <div class="gig-item">
      <div class="gig-title">Emergency: Blocked Transfer</div>
      <div class="gig-client">Central Bank of Tunisia</div>
      <div class="gig-meta">
        <span class="gig-pay" style="color:var(--red);">0 DT (Need Cash)</span>
        <button class="gig-accept" onclick="acceptMission('blocked_funds')">Meet Yassine</button>
      </div>
    </div>
  `;
}

function renderMissions() {
  const p = document.getElementById('missions-list-panel');
  if (state.activeMissions.length === 0) {
    p.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">No active missions.</p>';
    return;
  }
  
  p.innerHTML = state.activeMissions.map(mId => {
    const m = MISSIONS[mId];
    return `
      <div class="mission-card" onclick="playMission('${mId}')">
        <div class="mission-title">📍 ${m.title}</div>
        <div class="mission-desc">${m.desc}</div>
        <div class="mission-meta">
          ${m.tags.map(t => `<span class="mission-tag tag-${t}">${t}</span>`).join('')}
        </div>
      </div>
    `;
  }).join('');
}

window.acceptMission = function(id) {
  if (!state.activeMissions.includes(id)) {
    state.activeMissions.push(id);
    showToast(`Mission Accepted: ${MISSIONS[id].title}`);
    togglePanel('phone-panel');
  }
};

window.playMission = function(id) {
  togglePanel('missions-panel');
  const m = MISSIONS[id];
  
  if (id === 'freelance_gig') {
    startDialogue('uncle_tarek', 
      "Ah, the student! You got my menu? Needs to be perfect English, the tourists complain too much.",
      [
        { text: "It's done. Give me the 80 DT.", action: () => completeMission('freelance_gig', { money: 80, energy: -20 }) },
        { text: "It took all night. I need 100 DT.", action: () => completeMission('freelance_gig', { money: 100, stress: 10, energy: -20 }) },
        { text: "I didn't finish it...", action: () => { document.getElementById('dialogue-box').classList.add('hidden'); showToast('Failed gig.'); state.activeMissions = state.activeMissions.filter(x=>x!=='freelance_gig'); } }
      ]
    );
  } else if (id === 'exam_prep') {
    startDialogue('prof_ayari',
      "The exam is starting. I hope you prepared well. No phones on the desk.",
      [
        { text: "Write the exam normally (Requires 50+ Academic)", action: () => {
          if (state.stats.academic >= 50) completeMission('exam_prep', { academic: 20, stress: 20 });
          else { showToast('You failed.'); document.getElementById('dialogue-box').classList.add('hidden'); }
        }},
        { text: "Cheat using Yassine's notes (High Risk)", action: () => {
           if (Math.random() > 0.5) completeMission('exam_prep', { academic: 30, stress: 40 });
           else { showToast('Caught cheating!'); document.getElementById('dialogue-box').classList.add('hidden'); state.stats.academic -= 30; }
        }}
      ]
    );
  } else if (id === 'protest_coverage') {
      startDialogue('mariem',
        "The police are coming! Are you staying with us or running?",
        [
          { text: "Stand our ground! (Boosts Social)", action: () => completeMission('protest_coverage', { social: 30, stress: 40 }) },
          { text: "I can't risk my degree. I'm leaving.", action: () => { document.getElementById('dialogue-box').classList.add('hidden'); showToast('You left the protest.'); } }
        ]
      );
  } else if (id === 'court_case') {
      startDialogue('mr_kamel',
        "Maître! I need this delayed. Tell the judge I have a medical emergency, anything! Just get it postponed.",
        [
          { text: "Argue a technicality (-10 Energy, +1500 DT)", action: () => completeMission('court_case', { money: 1500, stress: 30, energy: -10 }) },
          { text: "Refuse the corrupt case (Boosts reputation, lose client)", action: () => {
             document.getElementById('dialogue-box').classList.add('hidden');
             showToast('You dropped Mr. Kamel as a client. +Respect.');
             state.activeMissions = state.activeMissions.filter(x=>x!=='court_case');
             state.stats.social += 20;
             updateHUD();
          }}
        ]
      );
  } else if (id === 'corporate_burnout') {
      startDialogue('toxic_boss',
        "You're leaving at 6 PM? We are a family here. We hustle. I need those reports done by midnight.",
        [
          { text: "I quit. (Massive stress relief, lose job)", action: () => completeMission('corporate_burnout', { stress: -50, energy: 30, social: 10 }) },
          { text: "Okay, I'll stay... (Max stress, earn 50 DT)", action: () => completeMission('corporate_burnout', { money: 50, stress: 20, energy: -20 }) }
        ]
      );
  } else if (id === 'astrology_reading') {
      startDialogue('sarah_gf',
        "Babe, your Zoom client is waiting. You look exhausted... are you sure you can do this reading?",
        [
          { text: "I have to. We need the money.", action: () => completeMission('astrology_reading', { money: 150, energy: -20, stress: 10 }) },
          { text: "I can't. Let's just cuddle and ignore the world.", action: () => {
             document.getElementById('dialogue-box').classList.add('hidden');
             showToast('You canceled the reading. +Energy, +Love.');
             state.activeMissions = state.activeMissions.filter(x=>x!=='astrology_reading');
             state.stats.energy += 30; state.stats.stress -= 20;
             updateHUD();
          }}
        ]
      );
  } else if (id === 'memecoin_pump') {
      startDialogue('reddit_anon',
        "Bro, we need 100 upvotes in the next hour or the pump dies. Drop the copypasta!",
        [
          { text: "Post it and buy the dip! (+200 DT, +Stress)", action: () => completeMission('memecoin_pump', { money: 200, stress: 30, energy: -15 }) },
          { text: "This is a rug pull. I'm out.", action: () => {
             document.getElementById('dialogue-box').classList.add('hidden');
             showToast('You saved your conscience but lost the gains.');
             state.activeMissions = state.activeMissions.filter(x=>x!=='memecoin_pump');
             state.stats.stress -= 10;
             updateHUD();
          }}
        ]
      );
  } else if (id === 'podcast_invite') {
      startDialogue('influencer_amine',
        "Welcome to the pod! Tell the viewers, is crypto the only way out of the dinar inflation?",
        [
          { text: "Absolutely, Web3 is the future. (+Clout)", action: () => completeMission('podcast_invite', { social: 40, academic: 10, energy: -10 }) },
          { text: "Be honest about the extreme risks.", action: () => completeMission('podcast_invite', { social: 20, academic: 30, energy: -10 }) }
        ]
      );
  } else if (id === 'blocked_funds') {
      startDialogue('yassine',
        "Bro, your money is stuck abroad? Classic Tunisia. Listen, I have 100 DT worth of weed. Take it on credit. Sell it to your friends for a 40 and a 20. You get 60 DT cash right now to survive, and you owe me the 100 when your transfer clears.",
        [
          { text: "Give it to me. I need the cash now. (+60 DT, +40 Heat, Owe 100)", action: () => {
             state.debt += 100; // Add the debt
             state.debtDays = 0; // Reset debt timer
             completeMission('blocked_funds', { money: 60, heat: 40, stress: 30 });
             showToast("You sold it. You now owe Yassine 100 DT.");
          }},
          { text: "I can't risk jail time for 60 DT. I'll starve.", action: () => {
             document.getElementById('dialogue-box').classList.add('hidden');
             showToast('You refused the deal. Hunger increases stress.');
             state.activeMissions = state.activeMissions.filter(x=>x!=='blocked_funds');
             state.stats.stress += 25;
             updateHUD();
          }}
        ]
      );
  }
};

function startDialogue(npcId, text, choices) {
  const npc = NPCS[npcId];
  document.getElementById('dialogue-avatar').innerText = npc.avatar;
  document.getElementById('dialogue-name').innerText = npc.name;
  document.getElementById('dialogue-title').innerText = npc.title;
  document.getElementById('dialogue-text').innerText = text;
  
  const cBox = document.getElementById('dialogue-choices');
  cBox.innerHTML = '';
  choices.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerText = c.text;
    btn.onclick = c.action;
    cBox.appendChild(btn);
  });
  
  document.getElementById('dialogue-box').classList.remove('hidden');
}

function completeMission(id, rewards) {
  document.getElementById('dialogue-box').classList.add('hidden');
  
  if (rewards.money) state.money += rewards.money;
  if (rewards.academic) state.stats.academic += rewards.academic;
  if (rewards.social) state.stats.social += rewards.social;
  if (rewards.stress) state.stats.stress += rewards.stress;
  if (rewards.energy) state.stats.energy += rewards.energy;
  
  state.activeMissions = state.activeMissions.filter(m => m !== id);
  state.completedMissions.push(id);
  
  const m = MISSIONS[id];
  document.getElementById('result-title').innerText = 'Mission Complete: ' + m.title;
  document.getElementById('result-desc').innerText = m.desc;
  
  let rewHTML = '';
  if (rewards.money) rewHTML += `<div class="reward-chip reward-money">+${rewards.money} DT</div>`;
  if (rewards.academic) rewHTML += `<div class="reward-chip reward-academic">+${rewards.academic} Acad</div>`;
  if (rewards.social) rewHTML += `<div class="reward-chip reward-social">+${rewards.social} Soc</div>`;
  document.getElementById('result-rewards').innerHTML = rewHTML;
  
  document.getElementById('mission-result').classList.remove('hidden');
  updateHUD();
}

document.getElementById('result-close').addEventListener('click', () => {
  document.getElementById('mission-result').classList.add('hidden');
});

// Map System
function renderProfile() {
  const avatars = {
    student: '🎓', lawyer: '⚖️', astrologer: '🔮', crypto: '📈'
  };
  const names = {
    student: 'The Student', lawyer: 'The Lawyer', astrologer: 'The Astrologer', crypto: 'The Crypto Bro'
  };
  const roles = {
    student: 'Campus Hustler', lawyer: 'Legal Defender', astrologer: 'Mystic Worker', crypto: 'Web3 Enthusiast'
  };
  const bios = {
    student: "You're just trying to pass your exams and avoid going broke. You rely on cheap coffee and copying notes.",
    lawyer: "You wear a sharp suit but carry the heavy burden of the Tunis courts. You navigate corruption and high-stakes drama.",
    astrologer: "You work three jobs. A toxic corporate 9-to-5, and a secret life doing Tarot for rich clients while your GF tries to keep you sane.",
    crypto: "You live on Discord and Reddit. You believe fiat currency is a scam and you're one memecoin away from a lambo."
  };
  const goals = {
    student: "Graduation (100 Academic)", lawyer: "Wealth & Clout", astrologer: "Survive Burnout", crypto: "To The Moon"
  };
  const weaknesses = {
    student: "Always Broke", lawyer: "Ethical Dilemmas", astrologer: "Severe Exhaustion", crypto: "High Volatility"
  };
  const vehicles = { 'none': 'None (Walking/Louage)', 'scooter': '🛵 Peugeot 103 Scooter' };

  const r = state.role;
  document.getElementById('profile-avatar').innerText = avatars[r] || '👤';
  document.getElementById('profile-name').innerText = names[r] || 'Unknown';
  document.getElementById('profile-role').innerText = roles[r] || 'Citizen';
  document.getElementById('profile-bio').innerText = bios[r] || '';
  document.getElementById('profile-goal').innerText = goals[r] || 'Survive';
  document.getElementById('profile-weakness').innerText = weaknesses[r] || 'None';
  if (document.getElementById('profile-vehicle')) {
    document.getElementById('profile-vehicle').innerText = vehicles[state.vehicle] || 'None';
  }
}

function renderMap() {
  const canvas = document.getElementById('map-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw basic coastline/roads as background aesthetics
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 50); ctx.quadraticCurveTo(300, 100, 400, 400); ctx.stroke();
  
  Object.keys(LOCATIONS).forEach(key => {
    const loc = LOCATIONS[key];
    const isCurrent = (state.location === key);
    
    // Draw point
    ctx.beginPath();
    ctx.arc(loc.x, loc.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = isCurrent ? '#e8a020' : (loc.type === 'academic' ? '#3498db' : loc.type === 'economic' ? '#f1c40f' : '#1abc9c');
    ctx.fill();
    ctx.strokeStyle = isCurrent ? '#fff' : 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw label
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '12px Inter';
    ctx.fillText(loc.name, loc.x + 12, loc.y + 4);
    
    // Draw player indicator
    if (isCurrent) {
      ctx.beginPath();
      ctx.arc(loc.x, loc.y, 16, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(232, 160, 32, 0.5)';
      ctx.stroke();
    }
  });
}

document.getElementById('map-canvas').addEventListener('click', (e) => {
  const rect = e.target.getBoundingClientRect();
  const scaleX = e.target.width / rect.width;
  const scaleY = e.target.height / rect.height;
  const x = (e.clientX - rect.left) * scaleX;
  const y = (e.clientY - rect.top) * scaleY;
  
  for (const key in LOCATIONS) {
    const loc = LOCATIONS[key];
    const dx = x - loc.x;
    const dy = y - loc.y;
    if (dx * dx + dy * dy < 144) { // 12px radius click
      if (state.location === key) {
        showToast('You are already here.');
        return;
      }
      travelTo(key);
      break;
    }
  }
});

function travelTo(newLocId) {
  const fromLoc = LOCATIONS[state.location];
  const toLoc = LOCATIONS[newLocId];
  
  // Calculate fake distance
  const isIntercity = fromLoc.city !== toLoc.city;
  let costEnergy = isIntercity ? 15 : 5;
  let costTime = isIntercity ? 120 : 20; // 2 hours vs 20 mins
  let costMoney = isIntercity ? 10 : 1; // Louage vs Taxi/Metro
  
  if (state.vehicle === 'scooter') {
    costEnergy = isIntercity ? 5 : 2;
    costTime = isIntercity ? 60 : 10;
    costMoney = isIntercity ? 3 : 0; // Just gas money
  }
  
  if (state.stats.energy < costEnergy) {
    showToast('Too tired to travel. Rest first.');
    return;
  }
  if (state.money < costMoney) {
    showToast('Not enough money for transport.');
    return;
  }
  
  // Curfew Mechanic
  const h = state.time / 60;
  if (h >= 1 && h < 5) {
    // Traveling late at night increases heat
    state.stats.heat += 10;
    showToast('Traveling during curfew! +10 Heat.');
  }

  // Apply costs
  state.stats.energy -= costEnergy;
  state.money -= costMoney;
  advanceTime(costTime);
  state.location = newLocId;
  
  showToast(`Traveled to ${toLoc.name}. (-${costMoney} DT, -${costEnergy} Energy)`);
  updateHUD();
  renderMap();
  document.getElementById('map-panel').classList.add('hidden');
}

// Give initial missions
function startGame() {
  if (state.role === 'student') {
    state.activeMissions.push('exam_prep');
    state.activeMissions.push('protest_coverage');
  } else if (state.role === 'lawyer') {
    state.activeMissions.push('court_case');
  } else if (state.role === 'astrologer') {
    state.activeMissions.push('corporate_burnout');
    state.activeMissions.push('astrology_reading');
  } else if (state.role === 'crypto') {
    state.activeMissions.push('memecoin_pump');
    state.activeMissions.push('podcast_invite');
  }
  
  updateHUD();
  renderPhone();
  updateWorldVisuals();
  
  window.addEventListener('resize', updateWorldVisuals);
  
  setInterval(() => {
    advanceTime(5); // 5 in-game minutes per real second
  }, 1000);
}
