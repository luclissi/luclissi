/* ============================================================
   LUCCA ECCLISSI — RETRO VIEW interactions
   boot sequence · typewriter · stars · sounds · konami · xp bars
   years-of-experience calc · PT/EN language toggle
   ============================================================ */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Years of experience (career started 2016) ---------- */
  var CAREER_START_YEAR = 2016;
  var yearsExp = new Date().getFullYear() - CAREER_START_YEAR;

  /* ---------- i18n dictionary ---------- */
  var I18N = {
    en: {
      navPlayer: "PLAYER", navStats: "STATS", navQuests: "QUESTS", navItems: "ITEMS",
      navSchool: "SCHOOL", navContact: "CONTACT",
      soundOff: "🔇 SND OFF", soundOn: "🔊 SND ON",
      switchModern: "◀ MODERN",
      switchFlight: "✈ 3D",
      footerFlightLink: "TAKE THE 3D FLIGHT →",
      indieQuest: "INDIE QUEST · CO-OP MODE",
      guildIndieName: "PERSONAL PROJECTS — MY OWN PRODUCTS",
      guildIndieMeta: "SIDE PROJECTS ★ ONLINE NOW ★ BRAZIL",
      online: "● ONLINE",
      questPertinDesc: "Live map of street vendors, food trucks and street markets open near you right now — get an alert when a favorite opens. Free, no account, nothing to download.",
      questHiperDesc: "Neon arcade with ~40 free browser games, daily challenges, rankings and real-time 1v1 duels. No signup, no install. Plus the studio's own mobile games.",
      questVisit: "▶ VISIT PERTIN.APP.BR",
      questPlay: "▶ PLAY AT HIPERCOMBO.COM.BR",
      bootStart: "▶ PRESS START",
      insertCoin: "— INSERT COIN TO HIRE —",
      titleSub: "★ SOFTWARE DEVELOPER ★",
      xpBadge: yearsExp + "+ YRS XP",
      ctaQuestLog: "▶ START QUEST LOG", ctaContact: "✉ CONTACT ME",
      konamiHint: "↑↑↓↓←→←→BA — try it ;)",
      labelName: "NAME:", labelClass: "CLASS:", classDev: "SOFTWARE DEVELOPER",
      playerBio: "I am a professional who always seeks to improve my knowledge and contribute to the creation of new products and company processes. More than " + yearsExp + " years of experience developing systems using different languages, always focusing on the best way to solve the customer's problem.",
      perk1: "PROBLEM-SOLVER", perk2: "TEAM WORKER", perk3: "SELF-TAUGHT", perk4: "FAST LEARNER",
      perk5: "COMMUNICATIVE", perk6: "EMPATHETIC", perk7: "RESILIENT",
      statsTitle: "SKILL STATS",
      xp7: "7 YRS", xp6: "6 YRS", xp5: "5 YRS", xp4: "4 YRS", xp2: "2 YRS", xp1_5: "1.5 YRS", xp1: "1 YR", xp6mo: "6 MO",
      questLogTitle: "QUEST LOG",
      mainQuest: "MAIN QUEST",
      guild1Name: "SOFTWARE DEVELOPER @ LUMMINY LTDA.",
      guild1Meta: "2017 — PRESENT ★ CONSULTANCY FOR SMALL AND MEDIUM-SIZED COMPANIES ★ BRAZIL",
      cleared: "✔ CLEARED",
      quest1Title: "DIGITAL SIGNATURE PLATFORM",
      quest1Desc: "Batch digital-certificate signing + electronic signature workflows with email & WhatsApp messaging.",
      quest2Title: "NEWS PORTAL — WEB & MOBILE",
      quest2Desc: "Web + mobile news portal with magazines, videos and other content. Built with Flutter and a PayloadCMS backend on Postgres.",
      quest3Title: "PROMOTIONS GAME ENGINE",
      quest3Desc: "Web platform with playable games so companies can run promo campaigns.",
      quest4Title: "MESSAGING PLATFORM",
      quest4Desc: "Messaging solution on AWS with a workflow engine inside a Kubernetes cluster.",
      quest5Title: "IOT — PRODUCTION LINE MONITOR",
      quest5Desc: "MVP monitoring a cable production line in real time, from embedded firmware to cloud dashboard.",
      quest6Title: "IOT — PACKER MONITOR",
      quest6Desc: "MVP to track and monitor the usage of an industrial packer.",
      quest7Title: "INDOOR POSITIONING SYSTEM",
      quest7Desc: "IoT + machine learning to detect employees inside risk areas, with ESP32 devices and a serverless AWS backend.",
      quest8Title: "VEHICLE CAMERA MONITORING",
      quest8Desc: "Support and new features for a platform that tracks and manages video from cameras installed on buses.",
      sideQuest: "SIDE QUEST · ORIGIN STORY",
      guild2Name: "TRAINEE @ FIEC",
      guild2Meta: "2015 — 2016 ★ FUNDAÇÃO INDAIATUBANA DE EDUCAÇÃO E CULTURA ★ VOCATIONAL SCHOOL ★ BRAZIL",
      quest9Desc: "Java desktop app to control the use of tools by mechatronics students, talking to a MySQL database.",
      quest10Desc: "Platform connecting teachers and students — JSF backend and Android app.",
      inventoryTitle: "INVENTORY",
      itemEnglish: "INTERMEDIATE ENGLISH (B2)",
      inventoryLangs: "LANGUAGES UNLOCKED: PORTUGUESE (NATIVE) ★ ENGLISH (B2)",
      schoolTitle: "TRAINING GROUNDS",
      newGamePlus: "NEW GAME+ · LOADING…",
      school1Course: "ARTIFICIAL INTELLIGENCE & CYBERSECURITY APPLIED TO BUSINESS",
      school2Course: "MBA IN SOLUTION ARCHITECTURE", school2Where: "FIAP ★ BRAZIL",
      school3Course: "ANALYSIS AND SYSTEMS DEVELOPMENT", school3Where: "FATEC ★ BRAZIL",
      school4Course: "COMPUTER TECHNICIAN", school4Where: "FIEC ★ BRAZIL",
      gameOver: "GAME OVER?",
      notGameOver: "NO! THIS IS JUST THE BEGINNING…",
      recruiterDetected: "RECRUITER DETECTED. CHOOSE YOUR WEAPON TO CONTINUE:",
      btnLinkedin: "▶ 1P — LINKEDIN", btnGithub: "▶ 2P — GITHUB",
      credits: "CREDITS: ∞",
      hiScore: "HI-SCORE: " + yearsExp + "+ YEARS",
      lvlBadge: "LVL " + yearsExp + "+",
      footerTagline: "MADE WITH ❤ AND PIXELS",
      footerModernLink: "TOO MUCH NEON? SWITCH TO MODERN →",
      bootLines: [
        "LUCCA-BIOS v6.1 — DEVELOPER EDITION",
        "CHECKING MEMORY........ 640K OK (MORE THAN ENOUGH)",
        "LOADING NODEJS.EXE..... OK [7 YRS]",
        "LOADING GOLANG.SYS..... OK [5 YRS]",
        "LOADING REACT.DLL...... OK [6 YRS]",
        "MOUNTING AWS://CLOUD... OK",
        "COFFEE LEVELS.......... CRITICAL... REFILLED ✔",
        "",
        "PORTFOLIO READY."
      ],
      typewriterPhrases: [
        yearsExp + "+ years turning coffee into production code…",
        "NodeJS · Golang · React · AWS · Kubernetes…",
        "From IoT factory floors to cloud platforms…",
        "Now loading: AI & Cybersecurity (2026)…",
        "Ready for the next quest. Are you?"
      ]
    },
    pt: {
      navPlayer: "JOGADOR", navStats: "ATRIBUTOS", navQuests: "MISSÕES", navItems: "ITENS",
      navSchool: "ESCOLA", navContact: "CONTATO",
      soundOff: "🔇 SOM OFF", soundOn: "🔊 SOM ON",
      switchModern: "◀ MODERNO",
      switchFlight: "✈ 3D",
      footerFlightLink: "FAÇA O VOO EM 3D →",
      indieQuest: "MISSÃO INDIE · MODO CO-OP",
      guildIndieName: "PROJETOS PESSOAIS — PRODUTOS PRÓPRIOS",
      guildIndieMeta: "PROJETOS PARALELOS ★ NO AR AGORA ★ BRASIL",
      online: "● ONLINE",
      questPertinDesc: "Mapa ao vivo de vendedores ambulantes, food trucks e feiras abertos perto de você agora — receba um aviso quando um favorito abrir. Grátis, sem conta, sem baixar nada.",
      questHiperDesc: "Arcade neon com ~40 jogos grátis no navegador, desafios diários, ranking e duelos 1v1 em tempo real. Sem cadastro, sem instalar. E ainda os jogos mobile do estúdio.",
      questVisit: "▶ VISITAR PERTIN.APP.BR",
      questPlay: "▶ JOGAR EM HIPERCOMBO.COM.BR",
      bootStart: "▶ PRESSIONE START",
      insertCoin: "— INSIRA A FICHA PARA CONTRATAR —",
      titleSub: "★ DESENVOLVEDOR DE SOFTWARE ★",
      xpBadge: yearsExp + "+ ANOS XP",
      ctaQuestLog: "▶ INICIAR LOG DE MISSÕES", ctaContact: "✉ FALE COMIGO",
      konamiHint: "↑↑↓↓←→←→BA — tente ;)",
      labelName: "NOME:", labelClass: "CLASSE:", classDev: "DESENVOLVEDOR DE SOFTWARE",
      playerBio: "Sou um profissional que busca constantemente aprimorar seus conhecimentos e contribuir para a criação de novos produtos e processos empresariais. Mais de " + yearsExp + " anos de experiência desenvolvendo sistemas em diferentes linguagens, sempre focado na melhor forma de resolver o problema do cliente.",
      perk1: "RESOLVEDOR DE PROBLEMAS", perk2: "TRABALHO EM EQUIPE", perk3: "AUTODIDATA", perk4: "APRENDIZADO RÁPIDO",
      perk5: "COMUNICATIVO", perk6: "EMPÁTICO", perk7: "RESILIENTE",
      statsTitle: "ATRIBUTOS DE HABILIDADE",
      xp7: "7 ANOS", xp6: "6 ANOS", xp5: "5 ANOS", xp4: "4 ANOS", xp2: "2 ANOS", xp1_5: "1,5 ANOS", xp1: "1 ANO", xp6mo: "6 MESES",
      questLogTitle: "LOG DE MISSÕES",
      mainQuest: "MISSÃO PRINCIPAL",
      guild1Name: "DESENVOLVEDOR DE SOFTWARE @ LUMMINY LTDA.",
      guild1Meta: "2017 — PRESENTE ★ CONSULTORIA PARA PEQUENAS E MÉDIAS EMPRESAS ★ BRASIL",
      cleared: "✔ CONCLUÍDA",
      quest1Title: "PLATAFORMA DE ASSINATURA DIGITAL",
      quest1Desc: "Assinatura em lote com certificado digital + fluxos de assinatura eletrônica com envio por e-mail e WhatsApp.",
      quest2Title: "PORTAL DE NOTÍCIAS — WEB E MOBILE",
      quest2Desc: "Portal de notícias web + mobile com revistas, vídeos e outros conteúdos. Construído com Flutter e um backend em PayloadCMS sobre Postgres.",
      quest3Title: "MOTOR DE JOGOS PARA PROMOÇÕES",
      quest3Desc: "Plataforma web com jogos jogáveis para empresas rodarem campanhas promocionais.",
      quest4Title: "PLATAFORMA DE MENSAGERIA",
      quest4Desc: "Solução de mensageria na AWS com um motor de workflow dentro de um cluster Kubernetes.",
      quest5Title: "IOT — MONITOR DE LINHA DE PRODUÇÃO",
      quest5Desc: "MVP monitorando uma linha de produção de cabos em tempo real, do firmware embarcado ao painel na nuvem.",
      quest6Title: "IOT — MONITOR DE EMPACOTADORA",
      quest6Desc: "MVP para rastrear e monitorar o uso de uma empacotadora industrial.",
      quest7Title: "SISTEMA DE POSICIONAMENTO INDOOR",
      quest7Desc: "IoT + machine learning para detectar funcionários em áreas de risco, com dispositivos ESP32 e um backend serverless na AWS.",
      quest8Title: "MONITORAMENTO DE CÂMERAS VEICULARES",
      quest8Desc: "Suporte e novas funcionalidades para uma plataforma que rastreia e gerencia vídeos de câmeras instaladas em ônibus.",
      sideQuest: "MISSÃO SECUNDÁRIA · HISTÓRIA DE ORIGEM",
      guild2Name: "ESTAGIÁRIO @ FIEC",
      guild2Meta: "2015 — 2016 ★ FUNDAÇÃO INDAIATUBANA DE EDUCAÇÃO E CULTURA ★ ESCOLA TÉCNICA ★ BRASIL",
      quest9Desc: "Aplicação desktop em Java para controlar o uso de ferramentas por alunos de mecatrônica, conectada a um banco MySQL.",
      quest10Desc: "Plataforma conectando professores e alunos — backend em JSF e aplicativo Android.",
      inventoryTitle: "INVENTÁRIO",
      itemEnglish: "INGLÊS INTERMEDIÁRIO (B2)",
      inventoryLangs: "IDIOMAS DESBLOQUEADOS: PORTUGUÊS (NATIVO) ★ INGLÊS (B2)",
      schoolTitle: "CAMPO DE TREINAMENTO",
      newGamePlus: "NEW GAME+ · CARREGANDO…",
      school1Course: "INTELIGÊNCIA ARTIFICIAL E CIBERSEGURANÇA APLICADA A NEGÓCIOS",
      school2Course: "MBA EM ARQUITETURA DE SOLUÇÕES", school2Where: "FIAP ★ BRASIL",
      school3Course: "ANÁLISE E DESENVOLVIMENTO DE SISTEMAS", school3Where: "FATEC ★ BRASIL",
      school4Course: "TÉCNICO EM INFORMÁTICA", school4Where: "FIEC ★ BRASIL",
      gameOver: "FIM DE JOGO?",
      notGameOver: "NÃO! ISSO É SÓ O COMEÇO…",
      recruiterDetected: "RECRUTADOR DETECTADO. ESCOLHA SUA ARMA PARA CONTINUAR:",
      btnLinkedin: "▶ 1P — LINKEDIN", btnGithub: "▶ 2P — GITHUB",
      credits: "CRÉDITOS: ∞",
      hiScore: "HI-SCORE: " + yearsExp + "+ ANOS",
      lvlBadge: "LVL " + yearsExp + "+",
      footerTagline: "FEITO COM ❤ E PIXELS",
      footerModernLink: "MUITO NEON? MUDE PARA O MODERNO →",
      bootLines: [
        "LUCCA-BIOS v6.1 — EDIÇÃO DESENVOLVEDOR",
        "VERIFICANDO MEMÓRIA..... 640K OK (MAIS QUE SUFICIENTE)",
        "CARREGANDO NODEJS.EXE... OK [7 ANOS]",
        "CARREGANDO GOLANG.SYS... OK [5 ANOS]",
        "CARREGANDO REACT.DLL.... OK [6 ANOS]",
        "MONTANDO AWS://CLOUD.... OK",
        "NÍVEL DE CAFÉ........... CRÍTICO... REABASTECIDO ✔",
        "",
        "PORTFÓLIO PRONTO."
      ],
      typewriterPhrases: [
        yearsExp + "+ anos transformando café em código em produção…",
        "NodeJS · Golang · React · AWS · Kubernetes…",
        "De chãos de fábrica com IoT a plataformas na nuvem…",
        "Carregando agora: IA e Cibersegurança (2026)…",
        "Pronto para a próxima missão. E você?"
      ]
    }
  };

  var currentLang = "en";
  var langToggle = document.getElementById("langToggleRetro");

  function applyLanguage(lang) {
    var dict = I18N[lang] || I18N.en;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = dict[el.dataset.i18n];
      if (val == null) return;
      el.textContent = val;
    });
    if (langToggle) langToggle.textContent = lang === "en" ? "PT" : "EN";
    if (soundToggle) soundToggle.textContent = soundOn ? dict.soundOn : dict.soundOff;
    phrases = dict.typewriterPhrases;
    pi = 0; ci = 0; deleting = false;
    localStorage.setItem("le-lang", lang);
  }

  /* ---------- 8-bit sounds (WebAudio, off by default) ---------- */
  var soundOn = false;
  var audioCtx = null;
  function beep(freq, dur, type) {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = type || "square";
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.045, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      o.connect(g).connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + dur);
    } catch (e) { /* audio unavailable */ }
  }
  var soundToggle = document.getElementById("soundToggle");
  soundToggle.addEventListener("click", function () {
    soundOn = !soundOn;
    soundToggle.textContent = soundOn ? I18N[currentLang].soundOn : I18N[currentLang].soundOff;
    soundToggle.setAttribute("aria-pressed", soundOn);
    if (soundOn) { beep(660, 0.08); setTimeout(function () { beep(880, 0.1); }, 90); }
  });

  document.querySelectorAll("a, button, .quest, .item").forEach(function (el) {
    el.addEventListener("mouseenter", function () { beep(520, 0.045); });
  });
  document.querySelectorAll(".pixel-btn").forEach(function (el) {
    el.addEventListener("click", function () { beep(784, 0.09); });
  });

  /* ---------- Language init + toggle wiring ---------- */
  var savedLang = localStorage.getItem("le-lang");
  var initialLang = savedLang || (navigator.language && navigator.language.slice(0, 2) === "pt" ? "pt" : "en");
  var phrases, pi = 0, ci = 0, deleting = false;
  applyLanguage(initialLang);

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLanguage(currentLang === "en" ? "pt" : "en");
    });
  }

  /* ---------- Boot screen ---------- */
  var boot = document.getElementById("boot");
  var bootText = document.getElementById("bootText");
  var bootStart = document.getElementById("bootStart");
  var booted = sessionStorage.getItem("le-booted");

  function skipBoot() {
    boot.classList.add("off");
    setTimeout(function () { boot.remove(); }, 450);
    sessionStorage.setItem("le-booted", "1");
    beep(523, 0.07); setTimeout(function () { beep(784, 0.09); }, 80); setTimeout(function () { beep(1046, 0.14); }, 170);
  }

  if (booted || prefersReduced) {
    boot.remove();
  } else {
    var bootLines = I18N[currentLang].bootLines;
    var li = 0, buf = "";
    (function typeLine() {
      if (li >= bootLines.length) { bootStart.hidden = false; return; }
      buf += bootLines[li] + "\n";
      bootText.textContent = buf;
      li++;
      setTimeout(typeLine, 170);
    })();
    bootStart.addEventListener("click", skipBoot);
    boot.addEventListener("click", function (e) { if (e.target === boot) skipBoot(); });
    document.addEventListener("keydown", function onKey(e) {
      if (!boot.isConnected) { document.removeEventListener("keydown", onKey); return; }
      if (e.key === "Enter" || e.key === " ") skipBoot();
    });
  }

  /* ---------- Starfield ---------- */
  var stars = document.getElementById("stars");
  if (stars && !prefersReduced) {
    for (var i = 0; i < 60; i++) {
      var s = document.createElement("i");
      s.className = "star";
      var size = Math.random() < 0.75 ? 2 : 4;
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.animationDelay = (Math.random() * 2.4) + "s";
      stars.appendChild(s);
    }
  }

  /* ---------- Typewriter ---------- */
  var tw = document.getElementById("typewriter");
  if (tw) {
    if (prefersReduced) {
      tw.textContent = phrases[0];
    } else {
      (function typeLoop() {
        var cur = phrases[pi];
        tw.textContent = cur.slice(0, ci);
        if (!deleting) {
          if (ci++ < cur.length) { setTimeout(typeLoop, 46); }
          else { deleting = true; setTimeout(typeLoop, 1900); }
        } else {
          if (ci-- > 0) { setTimeout(typeLoop, 22); }
          else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(typeLoop, 350); }
        }
      })();
    }
  }

  /* ---------- XP bars fill on scroll ---------- */
  var xpIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en, idx) {
      if (en.isIntersecting) {
        setTimeout(function () {
          en.target.classList.add("filled");
          beep(440 + Math.random() * 300, 0.05);
        }, idx * 90);
        xpIO.unobserve(en.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".xp").forEach(function (el) { xpIO.observe(el); });

  /* ---------- Konami code easter egg ---------- */
  var konami = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  var kIdx = 0;
  document.addEventListener("keydown", function (e) {
    kIdx = (e.key === konami[kIdx]) ? kIdx + 1 : (e.key === konami[0] ? 1 : 0);
    if (kIdx === konami.length) { kIdx = 0; unleashPixels(); }
  });

  function unleashPixels() {
    var wasOn = soundOn; soundOn = true;
    [523, 659, 784, 1046, 1318].forEach(function (f, i) { setTimeout(function () { beep(f, 0.12); }, i * 110); });
    setTimeout(function () { soundOn = wasOn; }, 800);
    document.body.classList.add("rainbow-mode");
    setTimeout(function () { document.body.classList.remove("rainbow-mode"); }, 6000);
    var glyphs = ["★", "◆", "●", "▲", "♥", "▮", "✚"];
    var colors = ["#ff4fd8", "#00f0ff", "#ffe93c", "#4ffa7b", "#9b5cff", "#ff8a3c"];
    for (var i = 0; i < 90; i++) {
      (function (i) {
        setTimeout(function () {
          var d = document.createElement("span");
          d.className = "pixel-drop";
          d.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
          d.style.left = Math.random() * 100 + "vw";
          d.style.color = colors[Math.floor(Math.random() * colors.length)];
          d.style.animationDuration = (1.6 + Math.random() * 2.2) + "s";
          document.body.appendChild(d);
          setTimeout(function () { d.remove(); }, 4200);
        }, i * 45);
      })(i);
    }
  }

  /* ---------- Footer year ---------- */
  document.getElementById("yearRetro").textContent = new Date().getFullYear();
})();
