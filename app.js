const COPY = {
  it: {
    nav_about: "Chi sono",
    nav_projects: "Progetti",
    nav_exp: "Percorso",
    nav_skills: "Stack",
    kicker: "Torino, Italia · Cybersecurity M.Sc. (UniTo)",
    headline: "Studente di Cybersecurity, sistemi Linux e sviluppo software.",
    bio: "Mi sono laureato in Informatica all'Università di Torino (103/110) con una tesi sperimentale sulla difesa di rete su Raspberry Pi e oggi frequento la magistrale in Cybersecurity. Mi piace costruire strumenti pratici in Python e C, configurare il mio ambiente Arch Linux e gestire il mio homelab. Fuori dallo schermo gioco a pallavolo in Serie B.",
    cv_it: "Scarica CV (IT)",
    cv_en: "CV (EN)",
    sec_about: "Chi sono",
    about_p1: "Sono nato il <strong>10 settembre 2004</strong> e cresciuto nella periferia di Torino. L'informatica mi ha preso fin da piccolo, ma il vero punto di svolta è stato a <strong>15 anni</strong>, quando ho assemblato il mio primo PC: da lì, tra prove, errori e ore di sperimentazione, ho capito che non mi bastava usare gli strumenti — volevo capire come funzionassero davvero sotto il cofano. Oggi frequento la magistrale in Cybersecurity a UniTo e mi interessa l'ambito a 360 gradi, dalle reti alla sicurezza dei sistemi Linux fino allo sviluppo software.",
    about_p2: "Accanto al codice mi appassiona molto tutto ciò che è tangibile: hardware, schede, cavi e prototipi. Oltre a gestire il mio homelab su Raspberry Pi 5 e aver già sperimentato con <strong>Arduino</strong>, sto iniziando a esplorare più seriamente il mondo del making con <strong>ESP32, sensori e servomotori</strong> — mi piace costruire cose pratiche che risolvono problemi reali, sullo schermo o sulla scrivania.",
    about_p3: "Fuori dal terminale la mia altra grande costante è la pallavolo: gioco da <strong>10 anni</strong> nel ruolo di <strong>centrale</strong>, oggi in Serie B nazionale, con quattro allenamenti a settimana più la partita. Incastrare questo ritmo con una triennale chiusa nei tempi (103/110) e ora con la magistrale mi ha abituato a organizzarmi bene, lavorare in squadra e tenere alta l'asticella anche nei periodi più pieni.",
    sec_projects: "Progetti",
    meta_thesis: "Tesi & Tirocinio · 2025–2026",
    p_nips: "Sviluppato durante il tirocinio presso il Dipartimento di Informatica di UniTo. È un NIPS leggero in Python pensato per girare su hardware edge (Raspberry Pi) e bloccare in tempo reale attacchi DoS volumetrici e HTTPS Flood (L3/L4). Ho estratto feature dai flussi di rete reali e addestrato un classificatore Random Forest ottenendo il <strong>99,60% di accuratezza</strong> con inferenza nell'ordine dei millisecondi.",
    p_jarvis: "Un assistente personale modulare per Arch Linux e Hyprland. La sfida principale è stata la pipeline audio: ho configurato PipeWire con cancellazione dell'eco WebRTC (AEC3) per eliminare un DC offset hardware del microfono e permettere l'interruzione vocale (barge-in), abbinato a openWakeWord e Silero VAD locali in ONNX. L'esecuzione è a tre livelli: comandi deterministici istantanei in locale, function calling su Groq con rotazione automatica sui limiti di quota, e delega ad agenti dedicati per lavori di codice. Include Google Calendar/Gmail OAuth2 multi-account con conferma locale dell'invio, ricerca cached in 0,2s su 700+ PDF universitari e avvio automatico via <code>udev</code> quando il laptop è collegato alla dock.",
    cap_jarvis: "Interfaccia HUD in Quickshell (QML) sul monitor verticale — clicca per ingrandire.",
    p_lab: "Infrastruttura personale 24/7 su Raspberry Pi 5 raggiungibile via Tailscale, con console di telemetria web zero-dipendenze in Python 3 stdlib (~15 MB di RAM) e singolo HTML/SVG. Monitora <code>/proc</code>, <code>/sys</code>, Pi-hole v6, Syncthing TLS e <strong>Navidrome</strong> (streaming musicale self-hosted OpenSubsonic per desktop e iOS). Include alert automatici via <code>systemd</code> timer e un <strong>bot Discord asincrono</strong> (<code>discord.py</code>) con whitelist rigorosa su User ID (principio del privilegio minimo, nessuna shell arbitraria) per controllare da remoto Pi-hole, log <code>journalctl</code>, rescan Syncthing e automazione della libreria media.",
    cap_lab: "Console live servita direttamente dal Raspberry Pi 5 — clicca per ingrandire.",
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
    e_vb: "Pallavolo — Serie B Nazionale (Centrale)",
    e_vb_d: "10 anni di attività agonistica, 4 allenamenti a settimana più partita, portati avanti in parallelo all'università.",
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
    nav_about: "About",
    nav_projects: "Projects",
    nav_exp: "Experience",
    nav_skills: "Stack",
    kicker: "Turin, Italy · Cybersecurity M.Sc. (UniTo)",
    headline: "Cybersecurity M.Sc. student, Linux systems & software developer.",
    bio: "I graduated in Computer Science at the University of Turin (103/110) with an experimental thesis on edge network defense on Raspberry Pi, and I'm currently pursuing an M.Sc. in Cybersecurity. I enjoy building practical tools in Python and C, tuning Arch Linux, and running my own homelab. Outside tech, I play national Serie B volleyball.",
    cv_it: "CV (IT)",
    cv_en: "Download CV (EN)",
    sec_about: "About",
    about_p1: "I was born on <strong>September 10, 2004</strong>, and grew up on the outskirts of Turin. Computers caught my attention early on, and the real turning point came at <strong>15</strong> when I built my first PC: tinkering through trial and error taught me that using a tool wasn't enough — I wanted to understand how it actually works under the hood. Today I'm pursuing my M.Sc. in Cybersecurity at UniTo, drawn to the field as a whole — from networking and Linux internals to defensive engineering and software development.",
    about_p2: "Alongside software, I'm strongly drawn to the physical side of tech: hardware, boards, wiring, and hands-on prototyping. Beyond running my Raspberry Pi 5 homelab and experimenting with <strong>Arduino</strong>, I'm diving deeper into making with <strong>ESP32, sensors, and servos</strong> — I like building practical things that solve real problems, whether on screen or on a desk.",
    about_p3: "Away from the terminal, volleyball has been my constant for the past <strong>10 years</strong>. I play <strong>middle blocker</strong> in the Italian national Serie B league, training four times a week plus weekend matches. Balancing that schedule with finishing my B.Sc. on time (103/110) and now my M.Sc. has shaped how I manage time, work in a team, and stay consistent under pressure.",
    sec_projects: "Projects",
    meta_thesis: "Thesis & Internship · 2025–2026",
    p_nips: "Developed during my internship at the Department of Computer Science (UniTo). It is a lightweight Python NIPS designed for edge Raspberry Pi hardware to detect and mitigate volumetric DoS and HTTPS Flood attacks (L3/L4) in real time. Using flow features from real traffic and a Random Forest classifier, it reaches <strong>99.60% accuracy</strong> with millisecond-level inference.",
    p_jarvis: "A modular personal assistant for Arch Linux and Hyprland. The hardest part was the audio pipeline: I configured PipeWire WebRTC echo cancellation (AEC3) to remove a hardware mic DC offset and support live barge-in, paired with local ONNX openWakeWord and Silero VAD. Execution runs across three tiers: instant local playbooks, Groq function calling with automatic model failover, and escalation to coding agents. It integrates multi-account Google Calendar/Gmail OAuth2 with local zero-API send confirmation, 0.2s cached full-text search over 700+ university PDFs, and automatic <code>udev</code> dock startup/shutdown.",
    cap_jarvis: "Quickshell (QML) HUD on my vertical monitor — click to enlarge.",
    p_lab: "24/7 personal infrastructure on Raspberry Pi 5 reachable over Tailscale, featuring a zero-dependency Python 3 stdlib web telemetry console (~15 MB RAM, self-contained HTML/SVG). Monitors <code>/proc</code>, <code>/sys</code>, Pi-hole v6, Syncthing TLS, and <strong>Navidrome</strong> (self-hosted OpenSubsonic music streaming for desktop &amp; iOS). Includes <code>systemd</code> timer alerting and an <strong>async Discord bot</strong> (<code>discord.py</code>) enforcing strict User ID whitelisting and least-privilege slash commands (no arbitrary shell) to control Pi-hole, inspect <code>journalctl</code> logs, trigger Syncthing rescans, and automate media library indexing.",
    cap_lab: "Live telemetry console served directly from the Raspberry Pi 5 — click to enlarge.",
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
    e_vb: "Volleyball — National Serie B (Middle Blocker)",
    e_vb_d: "10 years of competitive play, 4 trainings per week plus weekend matches, balanced alongside university.",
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
