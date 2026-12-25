// ═══ EDIT YOUR PERSONAL DETAILS RIGHT HERE ═══
const CONFIG = {
  herName: "My Love",
  yourName: "Yours Always",
  heroTitle: "Merry Christmas, My Love",
  heroMsg: "Because you light up every season the way fairy lights brighten a winter night, I wrapped a handful of gifts, memories, and promises just for you.",
  letterSalutation: "My Dearest,",
  letterParagraphs: [
    "Merry Christmas! Loving you and being loved by you sits right at the very top of everything I am grateful for this year.",
    "I know how much you love unwrapping Christmas gifts, so I wanted to give you more than just one box under the tree.",
    "Every box above holds a small piece of my heart — cozy nights, adventures, pampering, and promises I cannot wait to keep with you."
  ],
  gifts: [
    { id: "g1", theme: "cranberry", category: "Cozy Evening", title: "Private Movie Night", code: "COCOA-2026", msg: "Blanket fort, phones off, your favorite Christmas films, and unlimited hot cocoa.", detail: "Redeem any winter evening." },
    { id: "g2", theme: "pine", category: "Date Night", title: "Candlelit Dinner", code: "STARLIGHT", msg: "Your favorite restaurant or a surprise evening planned entirely by me.", detail: "Always includes dessert." },
    { id: "g3", theme: "gold", category: "Pamper Night", title: "At-Home Spa Evening", code: "GLOW-REST", msg: "Candles, face masks, warm playlist, takeout, and zero chores.", detail: "Shoulder massage included." },
    { id: "g4", theme: "blue", category: "Adventure", title: "Weekend Getaway", code: "WANDER-NORTH", msg: "Pick a weekend and pack something warm. I'll handle the route, stay, and stops.", detail: "Destination revealed that morning." },
    { id: "g5", theme: "ivory", category: "Sweet Morning", title: "Breakfast in Bed", code: "SUNRISE-TRAY", msg: "Sleep in late. Fresh coffee, warm pastries, and your favorite breakfast delivered.", detail: "Any weekend morning." },
    { id: "g6", theme: "berry", category: "Real Surprise", title: "Box Under the Tree", code: "REAL-GIFT", msg: "This one isn't digital — look for the real box tied with a gold ribbon!", detail: "Go unwrap it now." }
  ],
  bonus: {
    title: "My Golden Promise for the New Year",
    code: "ALWAYS-365",
    msg: "You opened all six gifts! Here is the biggest one: a year of surprise flowers, handwritten notes, and 12 monthly date nights planned by me.",
    detail: "Valid forever — no expiration date."
  },
  memories: [
    { id: "m1", cls: "", caption: "When this year became unforgettable", img: "" },
    { id: "m2", cls: "berry", caption: "Laughing way too hard together", img: "" },
    { id: "m3", cls: "gold", caption: "Warm drinks and crisp air", img: "" },
    { id: "m4", cls: "blue", caption: "Here's to a thousand more", img: "" }
  ]
};

// Safe localStorage wrapper (works even on file:// URLs)
const KEY = "xmas-gift-simple-v1";
let savedState = {};
try { savedState = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
const state = Object.assign({ opened: [], redeemed: [], wishes: ["Cozy mornings & laughter all year"], photos: {}, captions: {} }, savedState);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
let activeId = null, uploadId = null;

// Copy
document.getElementById("her-curtain").textContent = CONFIG.herName;
document.getElementById("nav-brand").textContent = `✦ For ${CONFIG.herName}`;
document.getElementById("hero-title").textContent = CONFIG.heroTitle;
document.getElementById("hero-msg").textContent = CONFIG.heroMsg;
document.getElementById("footer").textContent = `Made with love by ${CONFIG.yourName} • Christmas 2026`;
document.getElementById("letter-card").innerHTML = `<h3>${CONFIG.letterSalutation}</h3>${CONFIG.letterParagraphs.map(p => `<p>${p}</p>`).join("")}<p class="sig">${CONFIG.yourName}</p>`;

// Snow + Confetti Burst
const snowC = document.getElementById("snow"), sCtx = snowC.getContext("2d");
const burstC = document.getElementById("burst"), bCtx = burstC.getContext("2d");
let flakes = [], parts = [];
function resize() {
  snowC.width = burstC.width = window.innerWidth;
  snowC.height = burstC.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);
flakes = Array.from({ length: 60 }, () => ({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, r: 1 + Math.random() * 2.5, s: 0.4 + Math.random() * 0.9, d: Math.random() * 6 }));
(function drawSnow() {
  sCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  flakes.forEach(f => {
    f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.35;
    if (f.y > window.innerHeight) { f.y = -4; f.x = Math.random() * window.innerWidth; }
    sCtx.fillStyle = "rgba(255,250,238,0.65)";
    sCtx.beginPath(); sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2); sCtx.fill();
  });
  requestAnimationFrame(drawSnow);
})();
function burst(x, y, n = 48) {
  const cols = ["#f3dfae", "#c9a45c", "#fff8ea", "#c84b5b"];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = 2.5 + Math.random() * 6;
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, s: 4 + Math.random() * 4, c: cols[i % 4], life: 1 });
  }
}
(function drawBurst() {
  bCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  parts = parts.filter(p => p.life > 0.03);
  parts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.life -= 0.016;
    bCtx.globalAlpha = p.life; bCtx.fillStyle = p.c;
    bCtx.fillRect(p.x, p.y, p.s, p.s * 0.65);
  });
  bCtx.globalAlpha = 1;
  requestAnimationFrame(drawBurst);
})();

// Unwrap Curtain
document.getElementById("unwrap-btn").addEventListener("click", () => {
  const r = document.getElementById("hero-box").getBoundingClientRect();
  document.getElementById("hero-box").classList.add("shake");
  burst(r.left + r.width / 2, r.top + r.height / 2, 70);
  setTimeout(() => {
    document.getElementById("curtain").classList.add("open");
    document.body.classList.remove("is-wrapped");
  }, 480);
});

// Music Box (Web Audio)
let actx, timer, playing = false, ni = 0;
const tune = [[392,.4],[523,.4],[523,.2],[587,.2],[523,.2],[494,.2],[440,.4],[440,.4],[440,.4],[587,.4],[587,.2],[659,.2],[587,.2],[523,.2],[494,.4],[392,.4],[392,.4],[659,.4],[659,.2],[698,.2],[659,.2],[587,.2],[523,.4],[440,.4],[392,.2],[392,.2],[440,.4],[587,.4],[494,.4],[523,.8]];
function playNote() {
  if (!playing) return;
  const [f, d] = tune[ni++ % tune.length];
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = "sine"; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, actx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.07, actx.currentTime + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d * 1.4);
  o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d * 1.5);
  timer = setTimeout(playNote, d * 1000);
}
const mBtn = document.getElementById("music-btn");
mBtn.addEventListener("click", () => {
  if (!playing) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    actx = actx || new AC();
    actx.resume();
    playing = true;
    mBtn.setAttribute("aria-pressed", "true");
    mBtn.textContent = "♪ Playing";
    playNote();
  } else {
    playing = false;
    clearTimeout(timer);
    mBtn.setAttribute("aria-pressed", "false");
    mBtn.textContent = "♪ Music";
  }
});

// Gifts
function renderGifts() {
  const grid = document.getElementById("gift-grid");
  grid.innerHTML = "";
  CONFIG.gifts.forEach((g, i) => {
    const op = state.opened.includes(g.id), red = state.redeemed.includes(g.id);
    const btn = document.createElement("button");
    btn.className = `tile t-${g.theme} ${op ? "opened" : ""} ${red ? "redeemed" : ""}`;
    btn.innerHTML = `<span class="status-pill">${red ? "Claimed ✓" : op ? "Opened" : "Wrapped"}</span><span class="tag">No. 0${i + 1}</span><div class="gbox"><div class="lid"></div><div class="body"></div></div><h3>${op ? g.title : g.category}</h3><p>${op ? "Tap to view voucher" : "Tap to unwrap"}</p>`;
    btn.addEventListener("click", () => {
      if (!op) {
        state.opened.push(g.id);
        save();
        const r = btn.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + 80, 40);
        renderGifts();
      }
      openModal(g);
    });
    grid.appendChild(btn);
  });
  const n = state.opened.filter(id => CONFIG.gifts.some(g => g.id === id)).length;
  document.getElementById("prog-text").textContent = `${n} of 6 unwrapped`;
  document.getElementById("red-text").textContent = `${state.redeemed.length} claimed`;
  document.getElementById("prog-bar").style.width = `${(n / 6) * 100}%`;
  const all = n === 6;
  document.getElementById("bonus-box").classList.toggle("unlocked", all);
  document.getElementById("bonus-btn").disabled = !all;
  if (all) {
    document.getElementById("bonus-title").textContent = CONFIG.bonus.title;
    document.getElementById("bonus-desc").textContent = "All six ribbons untied! Open your finale surprise.";
  }
}
function openModal(g) {
  activeId = g.id;
  document.getElementById("m-cat").textContent = g.category || "Secret 7th Gift";
  document.getElementById("m-title").textContent = g.title;
  document.getElementById("m-msg").textContent = g.msg;
  document.getElementById("m-detail").textContent = g.detail;
  document.getElementById("m-code").textContent = g.code;
  const red = state.redeemed.includes(g.id);
  document.getElementById("voucher").classList.toggle("redeemed", red);
  document.getElementById("redeem-btn").textContent = red ? "Claimed ✓" : "Claim This Gift";
  document.getElementById("modal").hidden = false;
}
document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", () => { document.getElementById("modal").hidden = true; }));
document.getElementById("redeem-btn").addEventListener("click", () => {
  const i = state.redeemed.indexOf(activeId);
  if (i === -1) { state.redeemed.push(activeId); burst(window.innerWidth / 2, window.innerHeight / 2, 42); }
  else state.redeemed.splice(i, 1);
  save(); renderGifts();
  const red = state.redeemed.includes(activeId);
  document.getElementById("voucher").classList.toggle("redeemed", red);
  document.getElementById("redeem-btn").textContent = red ? "Claimed ✓" : "Claim This Gift";
});
document.getElementById("bonus-btn").addEventListener("click", () => { openModal({ id: "bonus", ...CONFIG.bonus }); burst(window.innerWidth / 2, window.innerHeight * 0.4, 64); });

// Envelope
const env = document.getElementById("env"), envBtn = document.getElementById("env-btn");
const toggleEnv = () => {
  const o = env.classList.toggle("open");
  envBtn.textContent = o ? "Fold Back" : "Open Envelope";
  if (o) { const r = env.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 100, 32); }
};
document.getElementById("seal-btn").addEventListener("click", toggleEnv);
envBtn.addEventListener("click", toggleEnv);

// Polaroids
function renderMemories() {
  const wrap = document.getElementById("polaroids"); wrap.innerHTML = "";
  CONFIG.memories.forEach(m => {
    const div = document.createElement("div"); div.className = "polaroid";
    const img = state.photos[m.id] || m.img;
    div.innerHTML = `<button class="p-frame ${m.cls}" type="button">${img ? `<img src="${img}" alt="Memory">` : "＋ Add photo"}</button><input type="text" value="${(state.captions[m.id] ?? m.caption).replace(/"/g, "&quot;")}">`;
    div.querySelector("button").addEventListener("click", () => { uploadId = m.id; document.getElementById("photo-input").click(); });
    div.querySelector("input").addEventListener("change", e => { state.captions[m.id] = e.target.value; save(); });
    wrap.appendChild(div);
  });
}
document.getElementById("photo-input").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f || !uploadId) return;
  const r = new FileReader();
  r.onload = () => { state.photos[uploadId] = r.result; save(); renderMemories(); };
  r.readAsDataURL(f); e.target.value = "";
});

// Snow Globe & Wishes
const gCtx = document.getElementById("globe-canvas").getContext("2d");
const gFlakes = Array.from({ length: 48 }, () => ({ x: 40 + Math.random() * 170, y: 30 + Math.random() * 170, vx: 0, vy: 0.4 + Math.random() * 0.6 }));
let swirl = 0;
(function drawGlobe() {
  gCtx.clearRect(0, 0, 250, 250);
  gCtx.fillStyle = "#173429"; gCtx.fillRect(0, 0, 250, 250);
  gCtx.fillStyle = "#f4dfb0"; gCtx.beginPath(); gCtx.arc(184, 62, 14, 0, Math.PI * 2); gCtx.fill();
  gCtx.fillStyle = "#173429"; gCtx.beginPath(); gCtx.arc(190, 58, 12, 0, Math.PI * 2); gCtx.fill();
  gCtx.fillStyle = "#f3f6f2"; gCtx.beginPath(); gCtx.ellipse(125, 224, 130, 48, 0, Math.PI, 0); gCtx.fill();
  gCtx.fillStyle = "#6e2929"; gCtx.fillRect(96, 158, 58, 38);
  gCtx.fillStyle = "#48161a"; gCtx.beginPath(); gCtx.moveTo(86, 160); gCtx.lineTo(125, 130); gCtx.lineTo(164, 160); gCtx.fill();
  gCtx.fillStyle = "#ffd986"; gCtx.fillRect(106, 168, 12, 12); gCtx.fillRect(132, 168, 12, 12);
  swirl *= 0.98;
  gFlakes.forEach(f => {
    if (swirl > 0.2) { f.vx += (Math.random() - 0.5) * swirl; f.vy -= 0.1 * swirl; }
    f.vx *= 0.96; f.vy = f.vy * 0.96 + 0.03; f.x += f.vx; f.y += f.vy;
    if (f.y > 205) { f.y = 24; f.x = 60 + Math.random() * 130; }
    gCtx.fillStyle = "#fff"; gCtx.beginPath(); gCtx.arc(f.x, f.y, 1.9, 0, Math.PI * 2); gCtx.fill();
  });
  requestAnimationFrame(drawGlobe);
})();
const shake = () => {
  swirl = 1.6;
  const el = document.getElementById("globe");
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
};
document.getElementById("shake-btn").addEventListener("click", shake);
document.getElementById("globe").addEventListener("click", shake);
function renderWishes() {
  document.getElementById("wish-list").innerHTML = state.wishes.map(w => `<li>✦ ${w.replace(/</g, "&lt;")}</li>`).join("");
}
document.getElementById("wish-form").addEventListener("submit", e => {
  e.preventDefault();
  const inp = document.getElementById("wish-input");
  if (!inp.value.trim()) return;
  state.wishes.unshift(inp.value.trim());
  inp.value = ""; save(); renderWishes(); shake();
});

renderGifts();
renderMemories();
renderWishes();
