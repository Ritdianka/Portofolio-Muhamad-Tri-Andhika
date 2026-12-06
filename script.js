/* =========================================================
   TYPING EFFECT (rotating taglines)
========================================================= */
const typingEl = document.getElementById("typing");

const phrases = [
  "Initializing Security Terminal...",
  "Ethical Hacker in progress...",
  "Securing networks, one packet at a time..."
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop(){
  const current = phrases[phraseIndex];

  if(!deleting){
    typingEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if(charIndex === current.length){
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if(charIndex === 0){
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, deleting ? 40 : 70);
}

typeLoop();

/* =========================================================
   MATRIX BACKGROUND EFFECT
========================================================= */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 16;

let columns;
let drops;

function setupMatrix(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  columns = Math.floor(canvas.width / fontSize);
  drops = new Array(columns).fill(1);
}

function drawMatrix(){
  ctx.fillStyle = "rgba(0,0,0,.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff8c";
  ctx.font = fontSize + "px monospace";

  for(let i = 0; i < drops.length; i++){
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if(drops[i] * fontSize > canvas.height && Math.random() > 0.975){
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setupMatrix();
setInterval(drawMatrix, 35);

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(setupMatrix, 200);
});

/* =========================================================
   MOBILE NAV TOGGLE
========================================================= */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* =========================================================
   ACTIVE NAV LINK ON SCROLL
========================================================= */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      navItems.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if(activeLink) activeLink.classList.add("active");
    }
  });
}, { rootMargin: "-45% 0px -45% 0px" });

sections.forEach(sec => navObserver.observe(sec));

/* =========================================================
   SCROLL REVEAL ANIMATION
========================================================= */
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if(entry.isIntersecting){
      setTimeout(() => entry.target.classList.add("in-view"), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* =========================================================
   COPY EMAIL TO CLIPBOARD
========================================================= */
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try{
      await navigator.clipboard.writeText(value);
      const original = btn.textContent;
      btn.textContent = "copied!";
      setTimeout(() => (btn.textContent = original), 1500);
    }catch(err){
      console.error("Gagal menyalin:", err);
    }
  });
});

/* =========================================================
   EXTRA — HELPERS
========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = ms => new Promise(r => setTimeout(r, reduced ? 0 : ms));
const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

function scramble(el, finalText, duration = 700){
  if(reduced){ el.textContent = finalText; return Promise.resolve(); }
  return new Promise(resolve => {
    const start = performance.now();
    (function frame(now){
      const p = Math.min((now - start) / duration, 1);
      const fixed = Math.floor(p * finalText.length);
      el.textContent = finalText.split("").map((ch, i) =>
        i < fixed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      ).join("");
      p < 1 ? requestAnimationFrame(frame) : resolve();
    })(start);
  });
}

/* =========================================================
   EXTRA — BOOT SEQUENCE (sekali per sesi)
========================================================= */
(async function boot(){
  const el = $("#boot");
  const seen = (() => { try { return sessionStorage.getItem("booted"); } catch(e){ return true; } })();
  if(seen || reduced){ el.classList.add("done"); return; }

  const lines = [
    "[ OK ] loading kernel modules",
    "[ OK ] mounting /portfolio",
    "[ OK ] starting secure shell",
    "[ OK ] welcome, guest"
  ];
  const out = $("#bootText");
  for(const line of lines){
    out.textContent += line + "\n";
    await sleep(260);
  }
  try { sessionStorage.setItem("booted", "1"); } catch(e){}
  el.classList.add("done");
})();

/* =========================================================
   EXTRA — SCROLL PROGRESS, CURSOR GLOW, CARD SPOTLIGHT
========================================================= */
const progressBar = $("#progress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = (scrollY / max * 100) + "%";
}, { passive: true });

const glow = $("#glow");
document.addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

  const card = e.target.closest && e.target.closest(".card");
  if(card){
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  }
});

/* =========================================================
   EXTRA — HEADING DECRYPT, SKILL BARS, COUNT-UP
========================================================= */
$$(".bar span").forEach(bar => {
  bar.dataset.w = bar.style.width;
  bar.style.width = "0";
  bar.style.transition = "width 1.2s cubic-bezier(.2,.8,.2,1)";
});

const fxObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const el = entry.target;
    fxObserver.unobserve(el);

    if(el.matches("h2")) scramble(el, el.dataset.text, 800);

    if(el.matches(".bar")){
      const s = $("span", el);
      s.style.width = s.dataset.w;
    }

    if(el.matches(".about-stats span")){
      const target = parseInt(el.dataset.text, 10);
      const suffix = el.dataset.text.replace(/^\d+/, "");
      const t0 = performance.now();
      (function tick(now){
        const p = reduced ? 1 : Math.min((now - t0) / 1200, 1);
        el.textContent = Math.round(target * p) + (p === 1 ? suffix : "");
        if(p < 1) requestAnimationFrame(tick);
      })(t0);
    }
  });
}, { threshold: 0.6 });

$$("section h2").forEach(h => { h.dataset.text = h.textContent; fxObserver.observe(h); });
$$(".bar").forEach(b => fxObserver.observe(b));
$$(".about-stats span").forEach(s => { s.dataset.text = s.textContent; fxObserver.observe(s); });

/* =========================================================
   EXTRA — 3D TILT (kartu sertifikat + viewer)
========================================================= */
function tilt(area, target, max = 14){
  area.addEventListener("mousemove", e => {
    if(reduced) return;
    const r = area.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    target.style.setProperty("--ry", ((x - 0.5) * 2 * max) + "deg");
    target.style.setProperty("--rx", ((0.5 - y) * 2 * max) + "deg");
    const glare = $(".glare", area) || $(".glare", area.parentElement);
    if(glare){
      glare.style.setProperty("--gx", (x * 100) + "%");
      glare.style.setProperty("--gy", (y * 100) + "%");
    }
  });
  area.addEventListener("mouseleave", () => {
    target.style.setProperty("--rx", "0deg");
    target.style.setProperty("--ry", "0deg");
  });
}

const certCards = $$(".cert-card");
const certs = certCards.map(card => ({
  key: card.dataset.key,
  title: $("h3", card).textContent,
  img: $("img", card).src,
  pdf: $(".card-links a", card).getAttribute("href"),
  card
}));

certCards.forEach(card => {
  const thumb = $(".cert-thumb", card);
  thumb.insertAdjacentHTML("beforeend", '<div class="glare"></div>');
  tilt(thumb, thumb, 12);
  thumb.addEventListener("click", () => openCert(certs.find(c => c.card === card)));
});

/* =========================================================
   EXTRA — CERT MODAL
========================================================= */
const modal = $("#certModal");
const stage = $("#stage");
tilt(stage, $("#modalImg"), 16);

function openCert(c){
  $("#modalImg").src = c.img;
  $("#modalImg").alt = c.title;
  $("#modalTitle").textContent = c.title;
  $("#modalPdf").href = c.pdf;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeCert(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

$("#modalClose").addEventListener("click", closeCert);
modal.addEventListener("click", e => { if(e.target === modal) closeCert(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeCert(); });

/* =========================================================
   EXTRA — INTERACTIVE TERMINAL
========================================================= */
const termIn = $("#termIn");
const termOut = $("#termOut");
const termBody = $("#termBody");
const cmdHistory = [];
let histPos = 0;
let busy = false;

function tprint(text = "", cls = ""){
  const d = document.createElement("div");
  d.textContent = text;
  if(cls) d.className = cls;
  termOut.appendChild(d);
  termBody.scrollTop = termBody.scrollHeight;
  return d;
}

function lev(a, b){
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for(let j = 1; j <= b.length; j++) m[0][j] = j;
  for(let i = 1; i <= a.length; i++)
    for(let j = 1; j <= b.length; j++)
      m[i][j] = Math.min(m[i-1][j] + 1, m[i][j-1] + 1, m[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return m[a.length][b.length];
}

function findCert(arg){
  if(!arg) return null;
  const n = parseInt(arg, 10);
  if(n >= 1 && n <= certs.length) return certs[n - 1];
  return certs.find(c => c.key.includes(arg) || arg.includes(c.key)) || null;
}

async function hackSequence(){
  tprint("[*] Menghubungkan ke ./certificates ...", "t-dim");
  await sleep(500);
  tprint("[*] Bypassing firewall ...", "t-dim");
  const bar = tprint("");
  for(let i = 0; i <= 20; i++){
    bar.textContent = "[" + "#".repeat(i) + ".".repeat(20 - i) + "] " + (i * 5) + "%";
    await sleep(70);
  }
  tprint("[*] Decrypting files ...", "t-dim");
  const dec = tprint("", "t-amber");
  await scramble(dec, certs.map(c => "cert_" + c.key + ".jpg").join("  "), 900);
  tprint("[+] ACCESS GRANTED", "t-green");
  await sleep(300);
}

function flash(text){
  const f = $("#flash");
  $("#flashText").textContent = text;
  f.classList.remove("show");
  void f.offsetWidth;
  f.classList.add("show");
}

async function goCerts(target){
  await hackSequence();
  flash("ACCESS GRANTED");
  await sleep(800);
  certCards[0].scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  await sleep(900);
  if(target){
    openCert(target);
  } else {
    for(const c of certs){ c.card.classList.add("pulse"); await sleep(250); }
    setTimeout(() => certs.forEach(c => c.card.classList.remove("pulse")), 1300);
  }
}

const commands = {
  help(){
    [
      "Perintah yang tersedia:",
      "  sertif [1-3|nama]  lihat sertifikat (animasi hacker)",
      "  about              tentang saya",
      "  skills             daftar skill",
      "  projects           daftar proyek",
      "  contact            kontak",
      "  whoami / ls / clear"
    ].forEach(l => tprint(l, "t-dim"));
  },
  async sertif(arg){
    const target = findCert(arg);
    if(arg && !target) return tprint("sertif: '" + arg + "' tidak ditemukan. Coba: " + certs.map(c => c.key).join(", "), "t-red");
    await goCerts(target);
  },
  about(){
    tprint("Siswa SMK Negeri 69 Jakarta jurusan SIJA.");
    tprint("Fokus: Ethical Hacking, Pentest, Network Security, Digital Forensics.", "t-dim");
  },
  skills(){
    $$("#skills .cards .card").forEach(c => {
      const w = parseInt($(".bar span", c).dataset.w, 10);
      const n = Math.round(w / 5);
      tprint($("h3", c).textContent.padEnd(14) + "[" + "#".repeat(n) + ".".repeat(20 - n) + "] " + w + "%", "t-green");
    });
  },
  projects(){
    $$(".project-card").forEach(c => tprint("• " + $("h3", c).textContent + "  (" + $(".tag", c).textContent.toLowerCase() + ")"));
  },
  contact(){
    $$(".contact-row").forEach(r => tprint(r.children[0].textContent.padEnd(11) + r.children[1].textContent, "t-dim"));
  },
  whoami(){ tprint("guest — pengunjung portofolio", "t-dim"); },
  ls(){ tprint("about.md  experience.log  skills/  projects/  certificates/", "t-dim"); },
  clear(){ termOut.innerHTML = ""; }
};

const aliases = {
  sertifikat: "sertif", cert: "sertif", certs: "sertif", certificates: "sertif",
  achievements: "sertif", "?": "help", cls: "clear"
};

async function run(raw){
  const [word = "", ...rest] = raw.trim().toLowerCase().split(/\s+/);
  if(!word) return;
  let name = aliases[word] || word;

  if(name === "sudo") return tprint("Nice try. Permission denied.", "t-red");

  if(!commands[name]){
    const best = Object.keys(commands)
      .map(c => [c, lev(word, c)])
      .sort((a, b) => a[1] - b[1])[0];
    if(best && best[1] <= 2 && word.length >= 3){
      tprint("Maksud kamu '" + best[0] + "'?", "t-amber");
      name = best[0];
    } else {
      return tprint("command not found: " + word + " — ketik 'help'", "t-red");
    }
  }
  await commands[name](rest[0]);
}

async function submit(value){
  if(busy) return;
  tprint("guest@security:~$ " + value, "t-green");
  if(value.trim()){ cmdHistory.push(value); histPos = cmdHistory.length; }
  busy = true;
  termIn.disabled = true;
  try { await run(value); } finally {
    busy = false;
    termIn.disabled = false;
    termBody.scrollTop = termBody.scrollHeight;
  }
}

termIn.addEventListener("keydown", e => {
  if(e.key === "Enter"){
    const v = termIn.value;
    termIn.value = "";
    submit(v);
  } else if(e.key === "ArrowUp"){
    e.preventDefault();
    if(histPos > 0) termIn.value = cmdHistory[--histPos];
  } else if(e.key === "ArrowDown"){
    e.preventDefault();
    termIn.value = histPos < cmdHistory.length - 1 ? cmdHistory[++histPos] : (histPos = cmdHistory.length, "");
  } else if(e.key === "Tab"){
    e.preventDefault();
    const w = termIn.value.trim().toLowerCase();
    const m = Object.keys(commands).find(c => w && c.startsWith(w));
    if(m) termIn.value = m;
  }
});

termBody.addEventListener("click", () => {
  if(!getSelection().toString()) termIn.focus({ preventScroll: true });
});

$$("[data-cmd]").forEach(b => b.addEventListener("click", () => {
  termIn.value = "";
  submit(b.dataset.cmd);
}));

tprint("Selamat datang di terminal portofolio.", "t-green");
tprint("Ketik 'help' atau klik tombol di bawah. Coba ketik: sertif", "t-dim");
