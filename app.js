const COPY = {
  it: {
    nav_projects: "Progetti",
    nav_exp: "Percorso",
    nav_skills: "Stack",
    kicker: "Torino, Italia · Cybersecurity M.Sc. (UniTo)",
    headline: "Studente di Cybersecurity, sistemi Linux e sviluppo software.",
    bio: "Mi sono laureato in Informatica all'Università di Torino (103/110) con una tesi sperimentale sulla difesa di rete su Raspberry Pi e oggi frequento la magistrale in Cybersecurity. Mi piace costruire strumenti pratici in Python e C, smanettare su Arch Linux e gestire il mio homelab. Fuori dallo schermo gioco a pallavolo in Serie B.",
    cv_it: "Scarica CV (IT)",
    cv_en: "CV (EN)",
    sec_projects: "Progetti",
    meta_thesis: "Tesi & Tirocinio · 2025–2026",
    p_nips: "Sviluppato durante il tirocinio presso il Dipartimento di Informatica di UniTo. È un NIPS leggero in Python pensato per girare su hardware edge (Raspberry Pi) e bloccare in tempo reale attacchi DoS volumetrici e HTTPS Flood (L3/L4). Ho estratto feature dai flussi di rete reali e addestrato un classificatore Random Forest ottenendo il <strong>99,60% di accuratezza</strong> con inferenza nell'ordine dei millisecondi.",
    p_jarvis: "Un assistente personale modulare per Arch Linux e Hyprland. La sfida principale è stata la pipeline audio: ho configurato PipeWire con cancellazione dell'eco WebRTC (AEC3) per eliminare un DC offset hardware del microfono e permettere l'interruzione vocale (barge-in), abbinato a openWakeWord e Silero VAD locali in ONNX. L'esecuzione è a tre livelli: comandi deterministici istantanei in locale, function calling su Groq con rotazione automatica sui limiti di quota, e delega ad agenti dedicati per lavori di codice. Include Google Calendar/Gmail OAuth2 multi-account con conferma locale dell'invio, ricerca cached in 0,2s su 700+ PDF universitari e avvio automatico via <code>udev</code> quando il laptop è collegato alla dock.",
    cap_jarvis: "Interfaccia HUD in Quickshell (QML) sul monitor verticale — clicca per ingrandire.",
    p_lab: "Dashboard di telemetria web che gira 24/7 sul mio Raspberry Pi 5 senza Docker né librerie esterne: solo Python 3 stdlib (~15 MB di RAM) e un singolo file HTML/SVG accessibile via Tailscale. Leggendo direttamente <code>/proc</code>, <code>/sys</code>, l'API v6 di Pi-hole e l'API REST TLS di Syncthing mostra in tempo reale risorse, grafici DNS 24h (con pausa/riattivazione rapida del filtro) e stato backup. Un timer <code>systemd</code> esegue controlli ogni 10 minuti e invia avvisi su Discord in caso di temperature alte, disco pieno o servizi fermi.",
    cap_lab: "Dashboard live servita direttamente dal Raspberry Pi 5 — clicca per ingrandire.",
    p_dot: "Configurazione completa della mia workstation ThinkPad su Arch Linux + Hyprland (Lua). Include una sidebar grafica in Quickshell QML per controllare rete, profili energetici, monitor, homelab e calendario, una suite di oltre 15 utility CLI con live-reload in <code>fzf</code>, ricezione file stile AirDrop da iPhone via Tailscale Taildrop e diversi fix a basso livello (sincronizzazione LED microfono via <code>pactl subscribe</code> e hook pre-sospensione per DisplayPort MST su AMD).",
    uni_head: "Altri progetti universitari",
    uni_1: '<a href="https://github.com/Meinuelss/Sistemi-Operativi-Progetto" target="_blank" rel="noopener">Simulazione Multi-Processo in C ↗</a> (Sistemi Operativi, 2025) — concorrenza POSIX su Linux, semafori, memoria condivisa e IPC.',
    uni_2: '<a href="https://github.com/Meinuelss/Sviluppo_Applicazioni_Software" target="_blank" rel="noopener">Applicazioni Modulari in Java ↗</a> (2026) — progettazione OOP, Design Pattern e comunicazione tra moduli.',
    uni_3: '<a href="https://github.com/Meinuelss/Laboratorio_algoritmi_2024-2025" target="_blank" rel="noopener">Algoritmi e Strutture Dati in C ↗</a> (2024–2025) — grafi, hash table, alberi bilanciati e programmazione dinamica.',
    sec_exp: "Percorso",
    e_msc: "Laurea Magistrale in Cybersecurity",
    e_msc_d: "Architettura delle Reti, Confidential Computing, Identity & Access Management, sicurezza dei sistemi distribuiti.",
    e_int: "Tirocinio Curriculare — Edge-NIPS",
    e_int_p: "Dipartimento di Informatica, UniTo",
    e_int_d: "Sviluppo di un sistema di rilevamento e blocco intrusioni L3/L4 su Raspberry Pi con Random Forest (99,60% accuratezza).",
    e_bsc: "Laurea Triennale in Informatica · 103 / 110",
    e_bsc_d: "Laurea conseguita nei tempi previsti con tesi sperimentale in sicurezza di rete.",
    e_vb: "Pallavolo — Campionato Nazionale Serie B",
    e_vb_d: "Attività agonistica semi-professionistica portata avanti in parallelo all'università.",
    sec_skills: "Competenze",
    sk_l: "Linguaggi",
    sk_s: "Sicurezza & Reti",
    sk_sys: "Sistemi & Linux",
    sk_ai: "ML, AI & Edge",
    sk_lang: "Lingue",
    sk_lang_v: "Italiano (Madrelingua) · Inglese (B1 / B2)",
    ft_hi: "Contatti",
    ft_sub: "Aperto a tirocini in cybersecurity, posizioni junior in ambito Linux/sistemi e collaborazioni tecniche."
  },
  en: {
    nav_projects: "Projects",
    nav_exp: "Experience",
    nav_skills: "Stack",
    kicker: "Turin, Italy · Cybersecurity M.Sc. (UniTo)",
    headline: "Cybersecurity M.Sc. student, Linux systems & software developer.",
    bio: "I graduated in Computer Science at the University of Turin (103/110) with an experimental thesis on edge network defense on Raspberry Pi, and I'm currently pursuing an M.Sc. in Cybersecurity. I enjoy building practical tools in Python and C, tuning Arch Linux, and running my own homelab. Outside tech, I play national Serie B volleyball.",
    cv_it: "CV (IT)",
    cv_en: "Download CV (EN)",
    sec_projects: "Projects",
    meta_thesis: "Thesis & Internship · 2025–2026",
    p_nips: "Developed during my internship at the Department of Computer Science (UniTo). It is a lightweight Python NIPS designed for edge Raspberry Pi hardware to detect and mitigate volumetric DoS and HTTPS Flood attacks (L3/L4) in real time. Using flow features from real traffic and a Random Forest classifier, it reaches <strong>99.60% accuracy</strong> with millisecond-level inference.",
    p_jarvis: "A modular personal assistant for Arch Linux and Hyprland. The hardest part was the audio pipeline: I configured PipeWire WebRTC echo cancellation (AEC3) to remove a hardware mic DC offset and support live barge-in, paired with local ONNX openWakeWord and Silero VAD. Execution runs across three tiers: instant local playbooks, Groq function calling with automatic model failover, and escalation to coding agents. It integrates multi-account Google Calendar/Gmail OAuth2 with local zero-API send confirmation, 0.2s cached full-text search over 700+ university PDFs, and automatic <code>udev</code> dock startup/shutdown.",
    cap_jarvis: "Quickshell (QML) HUD on my vertical monitor — click to enlarge.",
    p_lab: "A zero-dependency web telemetry dashboard running 24/7 on my Raspberry Pi 5 using only Python 3 stdlib (~15 MB RAM) and a self-contained HTML/SVG UI reachable over Tailscale. Reading directly from <code>/proc</code>, <code>/sys</code>, Pi-hole v6 API, and Syncthing's TLS REST API, it displays live resources, 24h DNS charts with quick pause/resume controls, and sync status. A <code>systemd</code> timer checks health every 10 minutes and sends Discord alerts on thermal, disk, or service issues.",
    cap_lab: "Live dashboard served directly from the Raspberry Pi 5 — click to enlarge.",
    p_dot: "My full ThinkPad workstation setup on Arch Linux + Hyprland (Lua). Includes a custom graphical Quickshell QML sidebar for networking, power profiles, displays, homelab, and calendar, 15+ live-reloading <code>fzf</code> CLI tools, AirDrop-style iPhone sharing via Tailscale Taildrop, and low-level hardware fixes (<code>pactl subscribe</code> mic-mute LED sync and AMD DisplayPort MST pre-sleep hooks).",
    uni_head: "Other university coursework",
    uni_1: '<a href="https://github.com/Meinuelss/Sistemi-Operativi-Progetto" target="_blank" rel="noopener">Multi-Process C Simulation ↗</a> (Operating Systems, 2025) — POSIX concurrency on Linux, semaphores, shared memory, and IPC.',
    uni_2: '<a href="https://github.com/Meinuelss/Sviluppo_Applicazioni_Software" target="_blank" rel="noopener">Modular Java Applications ↗</a> (2026) — object-oriented design, Design Patterns, and inter-module communication.',
    uni_3: '<a href="https://github.com/Meinuelss/Laboratorio_algoritmi_2024-2025" target="_blank" rel="noopener">Algorithms &amp; Data Structures in C ↗</a> (2024–2025) — graphs, hash tables, balanced trees, and dynamic programming.',
    sec_exp: "Experience & Education",
    e_msc: "M.Sc. in Cybersecurity",
    e_msc_d: "Network Architecture, Confidential Computing, Identity & Access Management, and Distributed Systems Security.",
    e_int: "Curricular Internship — Edge-NIPS",
    e_int_p: "Department of Computer Science, UniTo",
    e_int_d: "Built a real-time L3/L4 intrusion prevention prototype on Raspberry Pi using Random Forest classification (99.60% accuracy).",
    e_bsc: "B.Sc. in Computer Science · 103 / 110",
    e_bsc_d: "Graduated on schedule with an experimental network security thesis.",
    e_vb: "Volleyball — Italian National Serie B",
    e_vb_d: "Semi-professional national competition balanced alongside university studies.",
    sec_skills: "Skills",
    sk_l: "Languages",
    sk_s: "Security & Networking",
    sk_sys: "Systems & Linux",
    sk_ai: "ML, AI & Edge",
    sk_lang: "Languages",
    sk_lang_v: "Italian (Native) · English (B1 / B2)",
    ft_hi: "Contact",
    ft_sub: "Open to cybersecurity internships, junior Linux/systems roles, and technical collaborations."
  }
};

let curLang = "it";

function applyLang(lang) {
  curLang = lang;
  const d = COPY[lang] || COPY.it;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (d[k]) el.innerHTML = d[k];
  });
  document.getElementById("langToggle").textContent = lang === "it" ? "EN" : "IT";
  try { localStorage.setItem("ms_lang", lang); } catch (_) {}
}

function toggleLang() {
  applyLang(curLang === "it" ? "en" : "it");
}

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  document.getElementById("themeToggle").textContent = t === "dark" ? "☀" : "☾";
  try { localStorage.setItem("ms_theme", t); } catch (_) {}
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(cur === "dark" ? "light" : "dark");
}

function openLightbox(src, alt) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-cap").textContent = alt || "";
  document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

(() => {
  try {
    const savedTheme = localStorage.getItem("ms_theme");
    if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);
    const savedLang = localStorage.getItem("ms_lang");
    if (savedLang === "it" || savedLang === "en") applyLang(savedLang);
    else applyLang((navigator.language || "").toLowerCase().startsWith("it") ? "it" : "en");
  } catch (_) {
    applyLang("it");
  }
})();
