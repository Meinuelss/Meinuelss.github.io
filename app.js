const TRANSLATIONS = {
  en: {
    nav_projects: "Projects",
    nav_journey: "Journey",
    nav_skills: "Skills",
    nav_contact: "Contact",
    nav_cv: "CV PDF",
    hero_eyebrow: "CYBERSECURITY M.SC. · LINUX & SYSTEMS ENGINEER",
    hero_lead: "Computer Science graduate (<strong>103/110</strong>) and <strong>Cybersecurity M.Sc.</strong> student at the University of Turin. I build network defense tools, custom Linux environments, self-hosted Raspberry Pi infrastructure, and low-latency AI desktop systems.",
    cta_cv_en: "↓ Download CV (EN)",
    cta_cv_it: "↓ Download CV (IT)",
    stat_bsc: "B.Sc. CS · UniTo",
    stat_nips: "Edge-NIPS Accuracy",
    stat_sport: "National Volleyball",
    stat_city: "Turin, IT",
    stat_loc: "University of Turin",
    proj_kicker: "01 // FEATURED ENGINEERING WORK",
    proj_title: "Projects & Deep Dives",
    proj_desc: "Real systems built, deployed, and used daily across Linux workstations, edge Raspberry Pi hardware, and network security labs.",
    cap_jarvis: "Quickshell QML Arc Reactor HUD on vertical monitor · click to zoom",
    p_jarvis_intro: "A modular, low-latency personal assistant for Arch Linux + Hyprland featuring real-time WebRTC echo cancellation, local ONNX wake-word & VAD, 3-tier hybrid execution, and a responsive QML HUD.",
    p_jarvis_b1: "<strong>Audio Engineering:</strong> Solved a +6136 hardware DC offset with PipeWire WebRTC AEC3 high-pass filtering and built live barge-in interruption while speaking.",
    p_jarvis_b2: "<strong>3-Tier Hybrid Brain:</strong> ~10ms local deterministic playbook, Groq native function calling with 60s failover rotation across 3 models, and deep agent escalation for coding/Notion MCP.",
    p_jarvis_b3: "<strong>Real Integrations:</strong> Multi-account Gmail & Google Calendar OAuth2 (0-API local send confirmation), 0.2s cached full-text search across 700+ university PDFs, parallel morning briefing, and <code>udev</code> USB-dock lifecycle automation.",
    cap_homelab: "Live SVG Telemetry Dashboard running on Raspberry Pi 5 · click to zoom",
    p_lab_intro: "A zero-dependency real-time web dashboard and proactive health monitor built entirely with Python 3 stdlib (~15 MB RAM, <0.2% CPU) and a self-contained SVG interface accessible globally via Tailscale.",
    p_lab_b1: "<strong>Zero-Bloat Telemetry:</strong> Direct <code>/proc</code>, <code>/sys</code>, and <code>vcgencmd</code> sampling in a 2s background collector thread serving live radial gauges and 2-minute CPU/RAM sparklines.",
    p_lab_b2: "<strong>Pi-hole v6 & Syncthing Control:</strong> 24h DNS query charts, Tailscale client hostname resolution, 1-click Pi-hole pause/resume, and Syncthing TLS REST sync monitoring.",
    p_lab_b3: "<strong>Proactive Alerting:</strong> <code>systemd</code> 10-minute timer firing rich Discord Webhook embeds on thermal/disk/service anomalies with 6-hour anti-spam cooldown and automatic recovery alerts.",
    p_nips_desc: "Curricular internship & Bachelor's thesis at the Department of Computer Science (UniTo). Designed a lightweight Python NIPS running on edge Raspberry Pi hardware to detect and block volumetric DoS and HTTPS Flood attacks (L3/L4) in real time.",
    p_nips_metric: "99.60% Classification Accuracy",
    p_nips_sub: "Random Forest trained on real network flows · millisecond edge inference",
    p_dot_desc: "End-to-end ThinkPad T14 Gen 2a workstation setup on Arch Linux + Hyprland Lua: custom 4-section graphical Quickshell sidebar, 15+ live-reloading <code>fzf</code> CLI utilities, AirDrop-style Taildrop sharing, and low-level hardware fixes (AMD MST sleep hook & PipeWire F4 mic-LED sync).",
    uni_title: "Selected University Coursework",
    uni_os_t: "Multi-Process POSIX Simulation",
    uni_os_d: "Concurrent Linux process architecture using POSIX semaphores, shared memory segments, and safe IPC synchronization.",
    uni_java_t: "Modular Java Applications",
    uni_java_d: "Clean object-oriented architecture applying classic Design Patterns and decoupled inter-module messaging.",
    uni_alg_t: "Algorithms & Data Structures",
    uni_alg_d: "Low-level C implementations of graph algorithms, hash tables, balanced trees, and dynamic programming.",
    j_kicker: "02 // BACKGROUND",
    j_title: "Education, Experience & Sports",
    j_msc_t: "M.Sc. in Cybersecurity",
    j_msc_d: "Graduate studies focused on Network Architecture, Confidential Computing, Identity & Access Management, and Distributed Systems Security.",
    j_int_t: "Curricular Internship — Edge-NIPS Network Security",
    j_int_s: "Department of Computer Science, University of Turin",
    j_int_d: "Built a real-time L3/L4 intrusion prevention prototype on Raspberry Pi combining packet flow feature extraction with Random Forest classification (99.60% accuracy).",
    j_bsc_t: "B.Sc. in Computer Science — 103 / 110",
    j_bsc_d: "Graduated on schedule with experimental thesis on Edge-NIPS while competing nationally in Serie B volleyball.",
    j_vb_t: "Semi-Professional Volleyball Athlete — Serie B",
    j_vb_s: "Pallavolo Sant'Anna · Italian National Serie B League",
    j_vb_d: "Competing at national level alongside a full CS/Cybersecurity degree — forged high discipline, resilience under pressure, and team coordination.",
    sk_kicker: "03 // STACK",
    sk_title: "Technical Skills",
    sk_lang: "Languages",
    sk_sec: "Security & Networking",
    sk_sys: "Linux & Infrastructure",
    sk_ai: "AI, Audio & Edge",
    ct_kicker: "04 // GET IN TOUCH",
    ct_title: "Let's Connect",
    ct_desc: "Open to cybersecurity internships, junior Linux/systems engineering roles, and interesting technical collaborations.",
    ct_dl: "Download PDF (EN) ↓"
  },
  it: {
    nav_projects: "Progetti",
    nav_journey: "Percorso",
    nav_skills: "Competenze",
    nav_contact: "Contatti",
    nav_cv: "CV PDF",
    hero_eyebrow: "CYBERSECURITY M.SC. · LINUX & SYSTEMS ENGINEER",
    hero_lead: "Laureato in Informatica (<strong>103/110</strong>) e studente magistrale in <strong>Cybersecurity</strong> all'Università di Torino. Progetto sistemi di difesa di rete, ambienti Linux custom, infrastrutture self-hosted su Raspberry Pi e assistenti AI a bassa latenza.",
    cta_cv_en: "↓ Scarica CV (EN)",
    cta_cv_it: "↓ Scarica CV (IT)",
    stat_bsc: "Laurea Informatica · UniTo",
    stat_nips: "Accuratezza Edge-NIPS",
    stat_sport: "Pallavolo Nazionale",
    stat_city: "Torino, IT",
    stat_loc: "Università di Torino",
    proj_kicker: "01 // PROGETTI IN EVIDENZA",
    proj_title: "Progetti & Approfondimenti",
    proj_desc: "Sistemi reali progettati, deployati e usati quotidianamente tra workstation Arch Linux, hardware edge Raspberry Pi e sicurezza di rete.",
    cap_jarvis: "HUD Quickshell QML Arc Reactor su monitor verticale · clicca per ingrandire",
    p_jarvis_intro: "Assistente personale modulare a bassa latenza per Arch Linux + Hyprland con cancellazione eco WebRTC real-time, wake-word e VAD locali in ONNX, esecuzione ibrida a 3 livelli e HUD QML responsive.",
    p_jarvis_b1: "<strong>Audio Engineering:</strong> Risolto un DC offset hardware (+6136) tramite filtro passa-alto PipeWire WebRTC AEC3 e implementata l'interruzione vocale (barge-in) mentre parla.",
    p_jarvis_b2: "<strong>Cervello Ibrido a 3 Livelli:</strong> Playbook deterministico locale (~10ms), Groq Function Calling con rotazione/failover automatico su 3 modelli e delega ad agenti avanzati per coding e Notion MCP.",
    p_jarvis_b3: "<strong>Integrazioni Reali:</strong> Gmail & Google Calendar OAuth2 multi-account (conferma invio locale 0-API), ricerca cached in 0,2s su 700+ PDF universitari, briefing mattutino parallelo e automazione dock via <code>udev</code> + <code>systemd</code>.",
    cap_homelab: "Dashboard telemetrica SVG live su Raspberry Pi 5 · clicca per ingrandire",
    p_lab_intro: "Dashboard web real-time zero-dipendenze e monitor proattivo costruiti interamente in Python 3 stdlib (~15 MB RAM, <0.2% CPU) con interfaccia SVG auto-contenuta accessibile ovunque via Tailscale.",
    p_lab_b1: "<strong>Telemetria Zero-Bloat:</strong> Raccolta diretta da <code>/proc</code>, <code>/sys</code> e <code>vcgencmd</code> in un thread ogni 2s con gauge radiali live e sparkline CPU/RAM.",
    p_lab_b2: "<strong>Controllo Pi-hole v6 & Syncthing:</strong> Grafici DNS 24h, risoluzione nomi host Tailscale, pausa/attiva Pi-hole con 1 click e monitoraggio sync TLS di Syncthing.",
    p_lab_b3: "<strong>Alert Proattivi:</strong> Timer <code>systemd</code> ogni 10 minuti che invia embed su Discord Webhook in caso di anomalie termiche, disco o servizi, con cooldown 6h e notifiche automatiche di ripristino.",
    p_nips_desc: "Tirocinio curriculare e Tesi di Laurea Triennale presso il Dipartimento di Informatica (UniTo). Progettato un NIPS lightweight in Python su Raspberry Pi per rilevare e bloccare in tempo reale attacchi DoS volumetrici e HTTPS Flood (L3/L4).",
    p_nips_metric: "99,60% di Accuratezza",
    p_nips_sub: "Random Forest addestrato su flussi reali · inferenza in millisecondi su edge",
    p_dot_desc: "Setup completo workstation ThinkPad T14 Gen 2a su Arch Linux + Hyprland Lua: sidebar grafica Quickshell a 4 sezioni, suite di 15+ CLI con live-reload <code>fzf</code>, condivisione stile AirDrop via Taildrop e fix hardware/driver (hook AMD MST + LED microfono F4 via PipeWire).",
    uni_title: "Progetti Universitari Selezionati",
    uni_os_t: "Simulazione Multi-Processo POSIX",
    uni_os_d: "Architettura concorrente in C su Linux con semafori POSIX, memoria condivisa e sincronizzazione IPC.",
    uni_java_t: "Applicazioni Modulari in Java",
    uni_java_d: "Progettazione OOP pulita con applicazione sistematica di Design Pattern e comunicazione disaccoppiata tra moduli.",
    uni_alg_t: "Algoritmi e Strutture Dati",
    uni_alg_d: "Implementazioni in C a basso livello di algoritmi su grafi, hash table, alberi bilanciati e programmazione dinamica.",
    j_kicker: "02 // PERCORSO",
    j_title: "Istruzione, Esperienza & Sport",
    j_msc_t: "Laurea Magistrale in Cybersecurity",
    j_msc_d: "Percorso magistrale focalizzato su Architettura delle Reti, Confidential Computing, Identity & Access Management e sicurezza dei sistemi distribuiti.",
    j_int_t: "Tirocinio Curriculare — Edge-NIPS Network Security",
    j_int_s: "Dipartimento di Informatica, Università degli Studi di Torino",
    j_int_d: "Sviluppato un prototipo NIPS L3/L4 su Raspberry Pi combinando estrazione feature di traffico di rete e classificazione Random Forest (99,60% accuratezza).",
    j_bsc_t: "Laurea Triennale in Informatica — 103 / 110",
    j_bsc_d: "Laurea conseguita nei tempi previsti con tesi sperimentale su Edge-NIPS, conciliata con l'attività agonistica nazionale in Serie B.",
    j_vb_t: "Atleta Semi-Professionista di Pallavolo — Serie B",
    j_vb_s: "Pallavolo Sant'Anna · Campionato Nazionale Serie B",
    j_vb_d: "Attività sportiva ad alto livello portata avanti in parallelo agli studi universitari: disciplina, gestione della pressione e lavoro di squadra.",
    sk_kicker: "03 // STACK",
    sk_title: "Competenze Tecniche",
    sk_lang: "Linguaggi",
    sk_sec: "Sicurezza & Reti",
    sk_sys: "Linux & Infrastruttura",
    sk_ai: "AI, Audio & Edge",
    ct_kicker: "04 // CONTATTI",
    ct_title: "Mettiamoci in Contatto",
    ct_desc: "Aperto a tirocini in ambito cybersecurity, ruoli junior Linux/systems engineering e collaborazioni tecniche stimolanti.",
    ct_dl: "Scarica PDF (IT) ↓"
  }
};

function setLang(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-it").classList.toggle("active", lang === "it");
  const cvHref = lang === "it" ? "assets/CV_Manuel_Serrano_IT.pdf" : "assets/CV_Manuel_Serrano_EN.pdf";
  document.getElementById("navCvBtn").href = cvHref;
  const contactCv = document.querySelector("#contact a[href$='.pdf']");
  if (contactCv) contactCv.href = cvHref;
  try { localStorage.setItem("portfolio_lang", lang); } catch (_) {}
}

function openLightbox(src, alt) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-cap").textContent = alt || "";
  lb.classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

(() => {
  let initial = "en";
  try {
    const saved = localStorage.getItem("portfolio_lang");
    if (saved === "it" || saved === "en") initial = saved;
    else if ((navigator.language || "").toLowerCase().startsWith("it")) initial = "it";
  } catch (_) {}
  setLang(initial);
})();
