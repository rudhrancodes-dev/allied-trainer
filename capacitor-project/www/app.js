// ──────────────────────────────────────────────────────────────────────────────
//  ALLIED · Rudhran's Trainer
//  Goal: Daniel Park · Lookism Chapter 602 physique
//  Lean-muscular V-taper, fighter-athletic build, striking-ready conditioning.
//  Tuned from the Toji template: more back/shoulder volume for V-shape,
//  added boxing/shadow work, HIIT tilted for leanness over raw mass.
// ──────────────────────────────────────────────────────────────────────────────

// ─── DATA ────────────────────────────────────────────────────────────────────

const WEEK_PLAN = {
  0: { // Sunday
    name: 'REST', type: 'rest',
    exercises: [],
    note: 'Full rest. 30 min morning walk · dead hang 3 × 60s · mobility 10 min.',
    isRest: true
  },
  1: { // Monday — PUSH (chest, shoulders, triceps)
    name: 'PUSH', type: 'push',
    time: '6:00 PM',
    exercises: [
      { name: 'Jump Rope', detail: '5 min warmup', sets: 1, reps: '5 min', tip: 'Skip rope is Daniel Park / fighter standard. Keeps shoulders warm and ankles springy. If no rope — jog + arm circles.' },
      { name: 'Shadow Boxing', detail: '3 × 2 min rounds', sets: 3, reps: '2 min/round', tip: 'Jab, cross, hook, uppercut. Move feet. Breathe out on punches. This primes your nervous system for explosive lifts.' },
      { name: 'Bench Press', detail: '4 sets × 8–10 reps', sets: 4, reps: '8–10 reps', weight: '5 kg dumbbells (progress weekly)', tip: 'Full range — dumbbells down to chest level. 3 sec down, explode up. 90 sec rest. Daniel has full chest definition, not puffy — prioritize controlled reps over heavy ego lifts.' },
      { name: 'Incline Dumbbell Press', detail: '3 sets × 10 reps', sets: 3, reps: '10 reps', weight: '5 kg each', tip: 'Bench at 30–45°. This builds the upper chest shelf that makes shoulders look wider from the front.' },
      { name: 'Overhead Press', detail: '4 sets × 8 reps', sets: 4, reps: '8 reps', weight: '5 kg each', tip: 'Daniel\'s shoulders are the signature — wide, capped, round. OHP is the #1 builder. Stand straight, core tight, push straight up.' },
      { name: 'Lateral Raises', detail: '4 sets × 15 reps', sets: 4, reps: '15 reps', weight: '3 kg each', tip: 'Upgraded to 4 sets for the V-taper. Pinky slightly higher at top. No swinging — if you\'re swinging, go lighter.' },
      { name: 'Rear Delt Fly', detail: '3 sets × 15 reps', sets: 3, reps: '15 reps', weight: '3 kg each', tip: 'Bend 45° forward. Raise arms like a bird. Rear delts give the "3D shoulder" look from behind — most people skip this and look flat.' },
      { name: 'Tricep Pushdowns', detail: '3 sets × 12 reps', sets: 3, reps: '12 reps', weight: 'Light cable', tip: 'Elbows pinned at sides. Push fully down. Long head of tricep = horseshoe look from the side.' },
      { name: 'Push-ups (finisher)', detail: '5 sets: 15/12/10/10/max', sets: 5, reps: '15/12/10/10/max', tip: 'Chest to floor, full lockout. 45 sec rest. Last set to absolute failure — this is where conditioning beats pure strength.' },
      { name: 'Dead Hang', detail: '3 × 60 sec', sets: 3, reps: '60 seconds', tip: 'Daily non-negotiable. Relax shoulders. Decompresses spine — helps your 19-yr-old growth plates.' },
      { name: 'Cobra Stretch', detail: '3 × 30 sec', sets: 3, reps: '30 sec', tip: 'Lie flat, push chest up, hold. Opens chest after all that pressing.' }
    ]
  },
  2: { // Tuesday — CONDITIONING (boxing + core + mobility)
    name: 'CONDITION', type: 'cond',
    time: '6:00 PM',
    exercises: [
      { name: 'Jump Rope', detail: '3 × 3 min rounds', sets: 3, reps: '3 min/round', tip: 'Mix: 1 min basic, 1 min alternate feet, 1 min fast. 30 sec rest between rounds. Classic fighter conditioning.' },
      { name: 'Shadow Boxing', detail: '5 × 2 min rounds', sets: 5, reps: '2 min/round', tip: 'Round 1–2: jab/cross combos. Round 3–4: add hooks, uppercuts. Round 5: full freestyle. 60 sec rest. Daniel Park signature conditioning.' },
      { name: 'Burpees', detail: '3 × 12 reps', sets: 3, reps: '12 reps', tip: 'Full body explosive. Jump up at top. Chest to floor at bottom. This is your "Gun training" cardio.' },
      { name: 'Mountain Climbers', detail: '3 × 45 sec', sets: 3, reps: '45 sec', tip: 'Fast pace. Core tight. Hips level — don\'t bounce them.' },
      { name: 'Plank', detail: '3 × 60 sec', sets: 3, reps: '60 sec', tip: 'Straight line head to heel. Breathe. Core locked. Upgraded to 60 sec from 45 — you\'re ready.' },
      { name: 'Ab Wheel / Leg Raises', detail: '3 × 12 reps', sets: 3, reps: '12 reps', tip: 'Ab wheel if available. Otherwise hanging leg raises on the pull-up bar. Straight legs to horizontal. Slow on the way down.' },
      { name: 'Russian Twists', detail: '3 × 30 reps (15/side)', sets: 3, reps: '30 reps total', weight: 'Light dumbbell / water bottle', tip: 'Feet off floor. Touch weight to each side. Controlled rotation — spine stays neutral.' },
      { name: 'Dead Hang', detail: '3 × 60 sec', sets: 3, reps: '60 seconds', tip: 'Every session. No exceptions.' },
      { name: 'Full Mobility Flow', detail: '10 min', sets: 1, reps: '10 min', tip: 'Hip circles, thoracic rotations, shoulder dislocates with towel, cat-cow. This is recovery work that lets you train harder tomorrow.' }
    ]
  },
  3: { // Wednesday — PULL (back, biceps, rear delts)
    name: 'PULL', type: 'pull',
    time: '6:00 PM',
    exercises: [
      { name: 'Cycling / Rowing warmup', detail: '5 min', sets: 1, reps: '5 min', tip: 'Get back and arms warm. Hip circles + band pull-aparts after.' },
      { name: 'Pull-ups (wide grip)', detail: '5 sets × 6–8 reps', sets: 5, reps: '6–8 reps', tip: 'Upgraded to 5 sets — your single most important exercise for the Daniel Park V-shape. Wide grip. Dead hang bottom. Chin over bar. Rest 90 sec.' },
      { name: 'Seated Cable Row', detail: '4 sets × 10 reps', sets: 4, reps: '10 reps', tip: 'Pull to belly button. Squeeze shoulder blades. Slow release. Thickness of back — Daniel has this from behind.' },
      { name: 'Lat Pulldown', detail: '3 sets × 12 reps', sets: 3, reps: '12 reps', tip: 'Wide grip. Pull to upper chest. Slight backward lean. Squeeze lats hard at bottom.' },
      { name: 'Single-arm Dumbbell Row', detail: '3 × 10/arm', sets: 3, reps: '10 per arm', weight: '7–10 kg', tip: 'Knee + hand on bench. Pull dumbbell to hip. Elbow drives back — not out. Builds the rear V.' },
      { name: 'Dumbbell Bicep Curls', detail: '3 sets × 12 reps', sets: 3, reps: '12 reps', weight: '5 kg each', tip: 'Elbows fixed. Full extension at bottom. Squeeze at top. Daniel\'s arms are defined but proportional — no mass-monster curls.' },
      { name: 'Hammer Curls', detail: '3 sets × 10 reps', sets: 3, reps: '10 reps', weight: '5 kg each', tip: 'Palms facing. Hits brachialis — the muscle that pushes biceps up and makes arms look thicker from the side.' },
      { name: 'Face Pulls', detail: '3 sets × 15 reps', sets: 3, reps: '15 reps', tip: 'Pull rope / band to eyes. Elbows high. External rotation at end. This fixes posture from sitting in college — instant V-shape upgrade.' },
      { name: 'Ab Wheel Rollout', detail: '3 × 10 reps', sets: 3, reps: '10 reps', tip: 'Roll out slowly, return with core. Stop if lower back rounds. Knee version until you can do standing.' },
      { name: 'Dead Hang', detail: '3 × 60 sec', sets: 3, reps: '60 seconds', tip: 'After pull-ups this will feel brutal. Do it anyway.' },
      { name: 'Child\'s Pose', detail: '2 × 45 sec', sets: 2, reps: '45 sec', tip: 'Arms forward, forehead on floor. Breathe into back. Cool down.' }
    ]
  },
  4: { // Thursday — ACTIVE RECOVERY (boxing + mobility, no weights)
    name: 'ACTIVE REC', type: 'rest',
    time: '6:00 PM',
    exercises: [
      { name: 'Jump Rope', detail: '5 min', sets: 1, reps: '5 min', tip: 'Easy pace. Just keep blood moving.' },
      { name: 'Shadow Boxing', detail: '3 × 2 min', sets: 3, reps: '2 min/round', tip: 'Technical work today. Focus on form, not power. Watch yourself in a mirror if possible.' },
      { name: 'Face Pulls / Band Pull-aparts', detail: '3 × 20 reps', sets: 3, reps: '20 reps', tip: 'Light bands only. Posture work. Rear delt health.' },
      { name: 'Plank', detail: '3 × 60 sec', sets: 3, reps: '60 sec', tip: 'Core engaged. Breathe.' },
      { name: 'Dead Hang', detail: '3 × 60 sec', sets: 3, reps: '60 sec', tip: 'Non-negotiable.' },
      { name: 'Full Body Stretch', detail: '15 min', sets: 1, reps: '15 min', tip: 'Hip flexors, hamstrings, chest, lats, shoulders. Hold each 30 sec. This is how recovery actually happens — not by skipping it.' }
    ],
    isOptional: true
  },
  5: { // Friday — LEGS
    name: 'LEGS', type: 'legs',
    time: '6:00 PM',
    exercises: [
      { name: 'Cycling warmup', detail: '5 min', sets: 1, reps: '5 min', tip: 'Easy pace. Then leg swings + glute bridges × 15.' },
      { name: 'Goblet Squat', detail: '4 sets × 10 reps', sets: 4, reps: '10 reps', weight: 'Moderate dumbbell', tip: 'Deep squat — past parallel. Chest up, knees track toes. Daniel has functional legs — not quad-monsters — so form beats weight.' },
      { name: 'Romanian Deadlift', detail: '4 sets × 8 reps', sets: 4, reps: '8 reps', weight: 'Moderate (progress weekly)', tip: 'Hip hinge — push hips back, not down. Feel hamstring stretch. Builds real functional strength for bike pushing.' },
      { name: 'Walking Lunges', detail: '3 × 12 reps/leg', sets: 3, reps: '12/leg', tip: 'Long stride. Back knee nearly touches. Stay upright. Great for fighter-style athleticism.' },
      { name: 'Bulgarian Split Squat', detail: '3 × 10/leg', sets: 3, reps: '10/leg', weight: '5 kg each hand', tip: 'Rear foot on bench. Drop straight down. Single-leg strength = zero quad imbalance. Daniel-style asymmetry-proof athletic legs.' },
      { name: 'Farmer\'s Carry', detail: '3 × 30 metres', sets: 3, reps: '30m walk', weight: 'Heavy dumbbells', tip: 'This DIRECTLY fixes your bike problem. Heavy as you can hold. Walk 30m without dropping. Grip strength + whole-body tension = fighter\'s posture.' },
      { name: 'Calf Raises', detail: '4 sets × 20 reps', sets: 4, reps: '20 reps', tip: 'Full range — all the way up, all the way down. Slow. 1 sec hold at top. Daniel\'s calves are small but defined — prioritize definition.' },
      { name: 'HIIT Sprint Intervals', detail: '10 × 30s sprint / 30s walk', sets: 10, reps: '10 min total', tip: 'Sprint 10–12 km/h, walk 4–5 km/h, incline 1–2%. This is your fat-burner — keeps legs athletic, not bulky.' },
      { name: 'Dead Hang', detail: '3 × 60 sec', sets: 3, reps: '60 seconds', tip: 'After legs this is a relief. Do it anyway.' },
      { name: 'Hip Flexor Stretch', detail: '3 × 30s/side', sets: 3, reps: '30s/side', tip: 'Lunge, back knee on floor. Push hips forward. Essential after squats.' },
      { name: 'Spinal Twist', detail: '2 × 40s/side', sets: 2, reps: '40s/side', tip: 'Lie on back. Knee across body. Look opposite. Breathe.' }
    ]
  },
  6: { // Saturday — CARDIO + CORE
    name: 'CARDIO + CORE', type: 'cond',
    time: '6:00 PM',
    exercises: [
      { name: 'Jump Rope', detail: '5 min warmup', sets: 1, reps: '5 min', tip: 'Fighter warmup.' },
      { name: 'Treadmill Incline Walk', detail: '20 min', sets: 1, reps: '20 min', tip: 'Incline 5–8%. Speed 5–6 km/h. Burns fat without stressing muscles — this is how Daniel stays lean while gaining muscle.' },
      { name: 'Hanging Leg Raises', detail: '3 × 12 reps', sets: 3, reps: '12 reps', tip: 'Straight legs to horizontal. Slow down. No swinging. This is the six-pack builder.' },
      { name: 'Side Plank', detail: '3 × 45s/side', sets: 3, reps: '45s/side', tip: 'Obliques — the cut on the side of the waist that makes the torso look V-shaped. Daniel has this defined.' },
      { name: 'Russian Twists', detail: '3 × 30 reps', sets: 3, reps: '30 total', weight: 'Light dumbbell', tip: 'Feet off floor. Touch each side. Controlled.' },
      { name: 'Dead Hang', detail: '3 × 60 sec', sets: 3, reps: '60 sec', tip: 'Every session. Non-negotiable.' },
      { name: 'Downward Dog', detail: '3 × 30 sec', sets: 3, reps: '30 sec', tip: 'Heels towards floor. Straight back. Breathe.' },
      { name: 'Hip Flexor Stretch', detail: '3 × 30s/side', sets: 3, reps: '30s/side', tip: 'Deep lunge. Hold and breathe. Releases tight hips from college sitting.' },
      { name: 'Spinal Twist', detail: '2 × 40 sec', sets: 2, reps: '40 sec', tip: 'Full spinal decompression. Slow.' }
    ]
  }
};

const MEALS = [
  { time: '5:10 AM', name: 'Pre-workout fuel', desc: '2 bananas + 8–10 soaked almonds. Eat within 5 min of waking. Prep night before.', tags: ['Quick carbs', 'Healthy fats'] },
  { time: '6:45 AM', name: 'Post-workout breakfast', desc: 'Ragi kanji with jaggery OR 3 idli + 2 boiled eggs + 1 boiled egg extra (whites only). Eat within 15 min of finishing gym.', tags: ['Protein recovery', 'Calcium'] },
  { time: '10:30 AM', name: 'College snack', desc: 'Groundnuts (1 fist) + banana or ragi ladoo. Carry from home. Zero canteen bakery items.', tags: ['Protein', 'Sustained energy'] },
  { time: '1:00 PM', name: 'Lunch — biggest meal', desc: 'Rice + sambar (with murungai) + keerai + dal + egg or chicken. 1.5 cups rice max. Half plate veg, quarter protein, quarter rice.', tags: ['Calcium', 'Protein', 'Carbs'] },
  { time: '5:30 PM', name: 'Post-college snack', desc: 'Kollu sundal + jaggery water + 2 boiled eggs. Eat immediately on reaching home before gym.', tags: ['Protein', 'Rehydration'] },
  { time: '7:30 PM', name: 'Dinner — keep light', desc: 'Chapati or ragi roti + chicken/fish curry + small curd rice. Half cup rice max at night. More protein than carbs.', tags: ['Protein priority', 'Light digestion'] },
  { time: '9:30 PM', name: 'Before sleep', desc: 'Turmeric warm water. Soak almonds. Boil eggs for morning. Lay out gym clothes. Sleep by 10 PM.', tags: ['Anti-inflammatory', 'Prep'] }
];

// ─── STATE ───────────────────────────────────────────────────────────────────

let state = JSON.parse(localStorage.getItem('allied_state') || '{}');
const today = new Date();
const todayKey = today.toDateString();
const dayOfWeek = today.getDay();
let currentModalExIndex = null;

if (!state[todayKey]) state[todayKey] = { completed: [], setsChecked: {} };
if (state.streak === undefined) state.streak = 0;
if (!state.lastCompletedDay) state.lastCompletedDay = null;

function saveState() { localStorage.setItem('allied_state', JSON.stringify(state)); }

// ─── INIT ────────────────────────────────────────────────────────────────────

function init() {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('today-day').textContent = days[dayOfWeek];
  document.getElementById('today-date').textContent = months[today.getMonth()] + ' ' + today.getDate();

  const streak = state.streak || 0;
  document.getElementById('streak-val').textContent = streak + (streak === 1 ? ' day' : ' days');

  // Week dots
  const dotContainer = document.getElementById('week-dots');
  const shortDays = ['S','M','T','W','T','F','S'];
  dotContainer.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.textContent = shortDays[i];
    if (i === dayOfWeek) dot.classList.add('today');
    dotContainer.appendChild(dot);
  }

  renderToday();
  renderMeals();
  renderWeekly();
  renderStats();
  wireNav();
  wireButtons();
}

function wireNav() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab, tab));
  });
}

function wireButtons() {
  document.getElementById('complete-btn').addEventListener('click', completeNext);
  document.getElementById('modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
  document.getElementById('modal-done-btn').addEventListener('click', markDoneFromModal);
  document.querySelectorAll('[data-rest]').forEach(b => b.addEventListener('click', () => startRestTimer(parseInt(b.dataset.rest))));
  document.getElementById('rest-stop').addEventListener('click', stopRestTimer);
  // install banner
  document.getElementById('install-close').addEventListener('click', () => {
    document.getElementById('install-banner').classList.remove('show');
    localStorage.setItem('install_dismissed', Date.now());
  });
}

// ─── TODAY ───────────────────────────────────────────────────────────────────

function renderToday() {
  const plan = WEEK_PLAN[dayOfWeek];
  const area = document.getElementById('workout-area');
  const completed = state[todayKey].completed || [];
  const btn = document.getElementById('complete-btn');

  if (plan.isRest && plan.exercises.length === 0) {
    area.innerHTML = `
      <div class="session-header">
        <div class="session-title">${plan.name}</div>
        <div class="session-meta">Today's focus</div>
      </div>
      <div class="tip-card"><strong>Today is rest.</strong> ${plan.note}</div>
      <div class="tip-card"><strong>Still do:</strong> Dead hang 3 × 60 sec · 20 min walk · sleep by 10 PM · hydrate 4L.</div>
    `;
    btn.style.display = 'none';
    return;
  }

  btn.style.display = 'block';
  const total = plan.exercises.length;
  const done = completed.length;
  const pct = (done / total) * 100;

  let html = `
    <div class="session-header">
      <div class="session-title">${plan.name} DAY</div>
      <div class="session-meta">${plan.time || '6:00 PM'} · ${total} exercises${plan.isOptional ? ' · optional' : ''}</div>
    </div>
    <div class="progress-wrap">
      <div class="progress-top">
        <span class="label">Session progress</span>
        <span class="count">${done}/${total}</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
  `;

  if (done === total) {
    html += `
      <div class="congrats">
        <div class="congrats-emoji">🔥</div>
        <div class="congrats-title">SESSION<br>CRUSHED</div>
        <div class="congrats-sub">Eat within 15 min. Dead hang before bed.<br>Sleep by 10 PM — growth hormone peaks 11 PM–1 AM.</div>
      </div>
    `;
  } else {
    plan.exercises.forEach((ex, i) => {
      const isDone = completed.includes(i);
      const isActive = !isDone && i === done;
      html += `
        <div class="ex-card ${isDone ? 'done' : ''} ${isActive ? 'active-now' : ''}" data-ex-idx="${i}">
          <div class="ex-num">${isDone ? '✓' : (i + 1)}</div>
          <div class="ex-info">
            <div class="ex-name">${ex.name}</div>
            <div class="ex-detail">${ex.detail}</div>
          </div>
          <div class="ex-tag">${isActive ? 'NOW' : (ex.sets + '×')}</div>
        </div>
      `;
    });
  }

  area.innerHTML = html;

  // Wire exercise card taps (avoid inline onclick)
  area.querySelectorAll('.ex-card').forEach(card => {
    card.addEventListener('click', () => openExerciseModal(parseInt(card.dataset.exIdx)));
  });

  // Button state
  if (done === total) {
    btn.textContent = 'SESSION COMPLETE 🔥';
    btn.classList.add('all-done');
    btn.disabled = true;
  } else {
    btn.textContent = 'MARK NEXT DONE';
    btn.classList.remove('all-done');
    btn.disabled = false;
  }
}

// ─── EXERCISE MODAL ──────────────────────────────────────────────────────────

function openExerciseModal(idx) {
  const plan = WEEK_PLAN[dayOfWeek];
  const ex = plan.exercises[idx];
  if (!ex) return;
  currentModalExIndex = idx;

  document.getElementById('modal-title').textContent = ex.name.toUpperCase();
  document.getElementById('modal-sub').textContent = ex.detail + (ex.weight ? ' · ' + ex.weight : '');

  const setsKey = idx + '_sets';
  const checkedSets = (state[todayKey].setsChecked && state[todayKey].setsChecked[setsKey]) || [];

  let setsHtml = '';
  for (let s = 1; s <= ex.sets; s++) {
    const checked = checkedSets.includes(s);
    setsHtml += `
      <div class="set-row">
        <div class="set-num">Set ${s}</div>
        <div class="set-detail">${ex.reps}${ex.weight ? ' · ' + ex.weight : ''}</div>
        <div class="set-check ${checked ? 'checked' : ''}" data-set="${s}"></div>
      </div>
    `;
  }
  document.getElementById('modal-sets').innerHTML = setsHtml;
  document.getElementById('modal-tip').innerHTML = '<strong>Form:</strong> ' + ex.tip;

  // Show rest timer for weighted/set-based exercises (sets > 1)
  document.getElementById('rest-timer').style.display = ex.sets > 1 ? 'block' : 'none';
  document.getElementById('rest-timer-val').textContent = '0:00';
  document.getElementById('rest-timer-val').classList.remove('ready');

  // Wire set checks
  document.querySelectorAll('#modal-sets .set-check').forEach(check => {
    check.addEventListener('click', () => {
      const s = parseInt(check.dataset.set);
      const arr = state[todayKey].setsChecked || {};
      if (!arr[setsKey]) arr[setsKey] = [];
      if (arr[setsKey].includes(s)) {
        arr[setsKey] = arr[setsKey].filter(x => x !== s);
        check.classList.remove('checked');
      } else {
        arr[setsKey].push(s);
        check.classList.add('checked');
        // Auto-start 90s rest timer on set complete
        if (ex.sets > 1) startRestTimer(90);
      }
      state[todayKey].setsChecked = arr;
      saveState();
    });
  });

  document.getElementById('modal').classList.add('open');
}

function markDoneFromModal() {
  if (currentModalExIndex === null) return;
  const completed = state[todayKey].completed || [];
  if (!completed.includes(currentModalExIndex)) completed.push(currentModalExIndex);
  state[todayKey].completed = completed;
  saveState();

  const plan = WEEK_PLAN[dayOfWeek];
  if (completed.length === plan.exercises.length && state.lastCompletedDay !== todayKey) {
    state.streak = (state.streak || 0) + 1;
    state.lastCompletedDay = todayKey;
    saveState();
    showToast('🔥 Session complete · streak +1');
  } else {
    showToast('✓ Exercise logged');
  }

  stopRestTimer();
  closeModal();
  setTimeout(() => { renderToday(); renderStats(); }, 300);
}

function completeNext() {
  const plan = WEEK_PLAN[dayOfWeek];
  const completed = state[todayKey].completed || [];
  const nextIdx = completed.length;
  if (nextIdx < plan.exercises.length) openExerciseModal(nextIdx);
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  stopRestTimer();
  currentModalExIndex = null;
}

// ─── REST TIMER ──────────────────────────────────────────────────────────────

let restInterval = null;
let restRemaining = 0;

function startRestTimer(seconds) {
  stopRestTimer();
  restRemaining = seconds;
  const valEl = document.getElementById('rest-timer-val');
  valEl.classList.remove('ready');
  updateRestDisplay();
  restInterval = setInterval(() => {
    restRemaining--;
    updateRestDisplay();
    if (restRemaining <= 0) {
      valEl.classList.add('ready');
      valEl.textContent = 'GO';
      try { if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 200]); } catch (e) {}
      beep();
      clearInterval(restInterval);
      restInterval = null;
    }
  }, 1000);
}

function stopRestTimer() {
  if (restInterval) { clearInterval(restInterval); restInterval = null; }
  restRemaining = 0;
  const valEl = document.getElementById('rest-timer-val');
  if (valEl) { valEl.textContent = '0:00'; valEl.classList.remove('ready'); }
}

function updateRestDisplay() {
  const m = Math.floor(restRemaining / 60);
  const s = restRemaining % 60;
  document.getElementById('rest-timer-val').textContent = m + ':' + (s < 10 ? '0' : '') + s;
}

// Simple beep via Web Audio API (no external file needed)
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = 800;
    gain.gain.value = 0.2;
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, 200);
  } catch (e) {}
}

// ─── MEALS ───────────────────────────────────────────────────────────────────

function renderMeals() {
  const hour = today.getHours();
  const area = document.getElementById('meals-area');
  let html = '';

  MEALS.forEach(meal => {
    const t = meal.time;
    const [hm, ampm] = t.split(' ');
    const [hh] = hm.split(':').map(Number);
    const isPM = ampm === 'PM';
    const mealH = isPM && hh !== 12 ? hh + 12 : (hh === 12 && !isPM ? 0 : hh);
    const isCurrent = hour >= mealH - 1 && hour < mealH + 2;

    html += `
      <div class="meal-card ${isCurrent ? 'current' : ''}">
        <div class="meal-time">${meal.time}${isCurrent ? ' · NOW' : ''}</div>
        <div class="meal-name">${meal.name}</div>
        <div class="meal-desc">${meal.desc}</div>
        <div class="meal-tags">${meal.tags.map(t => `<span class="meal-tag">${t}</span>`).join('')}</div>
      </div>
    `;
  });

  html += `
    <div class="sec-divider"><span>Protein targets</span></div>
    <div class="tip-card"><strong>Daily protein:</strong> ~130–150g (65 kg × 2g/kg). Eggs, chicken, fish, dal, kollu — hit every meal.</div>
    <div class="tip-card"><strong>Avoid always:</strong> soft drinks, Maggi, bakery puffs daily, maida, late-night heavy meals. These directly block lean gains.</div>
    <div class="tip-card"><strong>Cheat meal:</strong> Sunday lunch only — mutton biryani, fried chicken (3–4 pieces max), or pizza (2 slices). One meal, not one day.</div>
    <div class="tip-card"><strong>Fish & eggs priority:</strong> Fish 2–3× per week (Vitamin D + height). Eggs 3–5/day — whole-body recovery.</div>
  `;

  area.innerHTML = html;
}

// ─── WEEKLY ──────────────────────────────────────────────────────────────────

function renderWeekly() {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const area = document.getElementById('weekly-area');
  let html = '';

  for (let d = 0; d < 7; d++) {
    const plan = WEEK_PLAN[d];
    const isToday = d === dayOfWeek;
    const typeClass = 'type-' + plan.type;
    const exCount = plan.exercises.length;

    html += `
      <div class="week-day ${isToday ? 'today-day' : ''}">
        <div class="week-day-header">
          <div class="week-day-name">${days[d].toUpperCase()}${isToday ? ' ← TODAY' : ''}</div>
          <div class="week-day-type ${typeClass}">${plan.name}</div>
        </div>
        <div class="week-day-detail">
          ${plan.isRest && !exCount ? plan.note : `${plan.time || '6:00 PM'} · ${exCount} exercises${plan.isOptional ? ' (optional)' : ''}`}
        </div>
      </div>
    `;
  }

  area.innerHTML = html;
}

// ─── STATS ───────────────────────────────────────────────────────────────────

function renderStats() {
  const area = document.getElementById('stats-area');
  const streak = state.streak || 0;

  area.innerHTML = `
    <div class="goal-card">
      <div class="goal-label">Target physique</div>
      <div class="goal-name">DANIEL PARK<br>CH. 602</div>
      <div class="goal-desc">Post-Gun-training build: lean-muscular V-taper, defined shoulders, visible abs, fighter-athletic conditioning. Not a bodybuilder — a built athlete who can actually move.</div>
    </div>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-val">${streak}</div>
        <div class="stat-label">Day streak 🔥</div>
        <div class="stat-sub">Keep it going</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">65</div>
        <div class="stat-label">Current weight (kg)</div>
        <div class="stat-sub">Target: 70–74 kg lean</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">20</div>
        <div class="stat-label">Push-ups now</div>
        <div class="stat-sub">Target: 50+ reps</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">6</div>
        <div class="stat-label">Pull-ups now</div>
        <div class="stat-sub">Target: 15+ reps</div>
      </div>
    </div>
    <div class="sec-divider"><span>Goal timelines</span></div>
    <div class="tip-card"><strong>Month 1–2:</strong> Posture visibly improved, shoulders start to round, push-ups jump to 30+, bike pushing easy.</div>
    <div class="tip-card"><strong>Month 3–4:</strong> V-taper forming — shoulders wider than waist. First ab lines visible (top 2). Jawline sharper.</div>
    <div class="tip-card"><strong>Month 6:</strong> Daniel Park original-body level. 3–5 kg lean muscle. Visible 4-pack. Pull-ups 10+.</div>
    <div class="tip-card"><strong>Month 12–18:</strong> Ch. 602 build — full V-taper, defined 6-pack, boxer conditioning, fighter posture. Height maxed.</div>
    <div class="sec-divider"><span>Daily non-negotiables</span></div>
    <div class="tip-card">🔥 Dead hang 3 × 60 sec — every day including rest</div>
    <div class="tip-card">😴 Sleep by 10:00 PM — growth hormone peaks 11 PM–1 AM</div>
    <div class="tip-card">☀️ 20 min morning sunlight — free Vitamin D, Coimbatore sun is your gift</div>
    <div class="tip-card">💧 4 litres water daily — non-negotiable in Coimbatore heat</div>
    <div class="tip-card">❌ Zero soft drinks — single biggest fat-loss lever you own</div>
    <div class="tip-card">🥊 Shadow box 5 min daily — even on rest days. This is what makes you move like Daniel, not just look like him.</div>
  `;
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function switchTab(tab, tabEl) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('screen-' + tab).classList.add('active');
  tabEl.classList.add('active');

  const btn = document.getElementById('complete-btn');
  const plan = WEEK_PLAN[dayOfWeek];
  const isRestEmpty = plan.isRest && plan.exercises.length === 0;
  btn.style.display = (tab === 'today' && !isRestEmpty) ? 'block' : 'none';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// ─── INSTALL PROMPT (PWA) ────────────────────────────────────────────────────

let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // Don't show if user dismissed in last 7 days
  const dismissed = parseInt(localStorage.getItem('install_dismissed') || '0');
  if (Date.now() - dismissed > 7 * 24 * 3600 * 1000) {
    document.getElementById('install-banner').classList.add('show');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const ib = document.getElementById('install-btn');
  if (ib) {
    ib.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        document.getElementById('install-banner').classList.remove('show');
      }
      deferredPrompt = null;
    });
  }
});

window.addEventListener('appinstalled', () => {
  document.getElementById('install-banner').classList.remove('show');
});

init();
