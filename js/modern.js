/* ============================================================
   LUCCA ECCLISSI — MODERN VIEW interactions
   preloader · chooser · cursor · reveal · tilt · magnetic · counters
   years-of-experience calc · PT/EN language toggle
   ============================================================ */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Years of experience (career started 2016) ---------- */
  var CAREER_START_YEAR = 2016;
  var yearsExp = new Date().getFullYear() - CAREER_START_YEAR;
  var statYears = document.getElementById("statYears");
  if (statYears) statYears.dataset.count = yearsExp;

  /* ---------- i18n dictionary ---------- */
  var I18N = {
    en: {
      preloaderLabel: "loading experience",
      chooserHint: "choose your experience",
      chooserModernDesc: "motion · minimal · dark",
      chooserRetroDesc: "pixels · color · chaos",
      chooserNote: "you can switch anytime",
      chooserFlightDesc: "scroll · fly · explore",
      navFlightMode: "3D FLIGHT",
      projectsPersonal: "Personal projects — products of my own",
      projectsClient: "Client work — Lumminy",
      cardLive: "live", cardVisit: "Visit",
      personal1Desc: "Live map of street vendors, food trucks and street markets open near you right now, with an alert when a favorite opens. Free, no account, nothing to download. Born in Indaiatuba-SP.",
      personal2Desc: "Neon arcade with about 40 free browser games — arcade, puzzle, word and board games, daily challenges, rankings and real-time 1v1 duels. No signup, no install. The studio also ships its own mobile games.",
      faqOwnQ: "Does he have products of his own?",
      faqOwnA: "Yes — Pertin (pertin.app.br), a live map of street vendors and food trucks open nearby, and Hipercombo (hipercombo.com.br), a neon arcade with about 40 free browser games and real-time duels. Both are his own products, built with people he works with.",
      footerFlightLink: "Take the 3D flight →",
      eggToast: "🐦 A little bird escaped from the 3D flight.",
      eggToastLink: "Follow it home →",
      navAbout: "About", navStack: "Stack", navWork: "Work", navProjects: "Projects",
      navEducation: "Education", navFaq: "FAQ", navContact: "Contact",
      navRetroMode: "RETRO MODE",
      heroHello: "Hello, I'm",
      heroRole: "Software Developer — <span class=\"accent\">" + yearsExp + "+ years</span> turning problems into products",
      heroCtaWork: "See my work", heroCtaContact: "Contact me", heroScroll: "scroll",
      aboutTitle: "About me",
      aboutLead: "I am a professional who always seeks to improve my knowledge and contribute to the creation of new products and company processes.",
      aboutBody: "I have more than <strong>" + yearsExp + " years of experience</strong> developing systems using different languages, always focusing on the best way to solve the customer's problem — from digital signature platforms and cloud migrations to IoT monitoring on factory floors.",
      traitProblemSolving: "Problem-solving", traitTeamWorker: "Team worker", traitSelfTaught: "Self-taught",
      traitFastLearner: "Fast learner", traitCommunicative: "Communicative", traitEmpathetic: "Empathetic", traitResilient: "Resilient",
      statYearsLabel: "years of experience", statProjectsLabel: "projects delivered",
      statTechLabel: "technologies mastered", statLangLabel: "languages spoken",
      stackTitle: "Proficiency stacks",
      stackYears7: "7 years", stackYears6: "6 years", stackYears5: "5 years", stackYears4: "4 years",
      stackYears2: "2 years", stackYears1_5: "1.5 years", stackYears1: "1 year", stackYears6mo: "6 months",
      workTitle: "Work experience",
      job1Years: "2017 — Present",
      job1Role: "Software Developer",
      job1Company: "Lumminy Ltda. · Consultancy for small and medium-sized companies · Brazil (remote-friendly)",
      job1Desc: "Working across the full product lifecycle in a consultancy environment: designing, building and supporting production systems for clients in areas like digital signatures, news and media, corporate promotions, messaging and industrial IoT.",
      job2Role: "Trainee Developer",
      job2Company: "FIEC — Fundação Indaiatubana de Educação e Cultura · Vocational technical school · Brazil",
      job2Desc: "First professional experience, building and shipping internal tools end-to-end: a Java desktop application to control the use of tools by mechatronics students and a teacher–student communication platform with web backend and Android app.",
      projectsTitle: "Selected projects",
      projectsIntro: "Products of my own, live and running — plus real products I've helped clients design and build.",
      project1Title: "Digital Signature Platform",
      project1Desc: "Batch digital-certificate document signing and electronic signature workflows with email and WhatsApp messaging.",
      project2Title: "News Portal — Web & Mobile",
      project2Desc: "Web and mobile news portal with magazines, videos and other multimedia content, built with Flutter for cross-platform delivery and a PayloadCMS backend on PostgreSQL.",
      project3Title: "Promotions Game Engine",
      project3Desc: "Web platform with playable games that lets companies run promotional campaigns.",
      project4Title: "Messaging Platform",
      project4Desc: "Messaging solution on AWS services, including a workflow engine running inside a Kubernetes cluster.",
      project5Title: "IoT — Production Line Monitoring",
      project5Desc: "MVP capable of monitoring a cable production line in real time, connecting embedded devices to a cloud dashboard.",
      project6Title: "IoT — Packer Monitoring",
      project6Desc: "MVP to track and monitor the usage of an industrial packer, from firmware to web interface.",
      project7Title: "Indoor Positioning System",
      project7Desc: "IoT + machine learning solution to identify employees inside risk areas of a company, using ESP32 devices and a serverless AWS backend.",
      project8Title: "Vehicle Camera Monitoring",
      project8Desc: "Support and new features for a platform that tracks and manages video from cameras installed on buses.",
      educationTitle: "Education",
      eduUpcoming: "upcoming · 2026",
      edu1Course: "Artificial Intelligence & Cybersecurity Applied to Business",
      edu1Note: "Professional program focused on applying AI and cybersecurity to real business scenarios.",
      edu2Course: "MBA in Solution Architecture", edu2School: "FIAP · Brazil",
      edu3Course: "Analysis and Systems Development", edu3School: "FATEC · Brazil",
      edu4Course: "Computer Technician", edu4School: "FIEC · Brazil",
      certsTitle: "Certifications & courses",
      certEnglish: "Intermediate English",
      certsLang: "Languages: Portuguese (native) · English (intermediate — B2)",
      faqTitle: "Quick answers",
      faqWhoQ: "Who is Lucca Ecclissi?",
      faqWhoA: "A software developer with more than " + yearsExp + " years of experience creating web, cloud and IoT solutions for companies of different sizes.",
      faqTechQ: "Which technologies does he work with?",
      faqTechA: "Mainly Node.js (7 years), ReactJS and AWS (6 years each), Golang (5 years), MongoDB (4 years) and Kubernetes (2 years) — plus Java, PostgreSQL, Python, Flutter and C/C++/C#.",
      faqStudyQ: "What is he studying next?",
      faqStudyA: "From June 2026 to December 2027, the professional program in Artificial Intelligence & Cybersecurity Applied to Business at preparaportugal, in Portugal.",
      faqEnglishQ: "Can he work in English?",
      faqEnglishA: "Yes — intermediate English (B2), certified in 2019, used daily in documentation and international teams. Portuguese is his native language.",
      contactKicker: "Got a role, a project or just curiosity?",
      contactWord1: "LET'S", contactWord2: "TALK",
      contactSub: "I usually reply within one business day.",
      contactLinkedin: "Connect on LinkedIn ↗", contactGithub: "Follow on GitHub ↗",
      footerTagline: "designed & built with care.",
      footerRetroLink: "Feeling nostalgic? Try retro mode →"
    },
    pt: {
      preloaderLabel: "carregando experiência",
      chooserHint: "escolha sua experiência",
      chooserModernDesc: "movimento · minimalista · escuro",
      chooserRetroDesc: "pixels · cor · caos",
      chooserNote: "você pode trocar quando quiser",
      chooserFlightDesc: "role · voe · explore",
      navFlightMode: "VOO 3D",
      projectsPersonal: "Projetos pessoais — produtos próprios",
      projectsClient: "Trabalho para clientes — Lumminy",
      cardLive: "no ar", cardVisit: "Visitar",
      personal1Desc: "Mapa ao vivo de vendedores ambulantes, food trucks e feiras abertos perto de você agora, com aviso quando um favorito abre o ponto. Grátis, sem criar conta e sem baixar nada. Nasceu em Indaiatuba-SP.",
      personal2Desc: "Arcade neon com cerca de 40 jogos grátis no navegador — arcade, puzzle, palavras e tabuleiro, desafios diários, ranking e duelos 1v1 em tempo real. Sem cadastro, sem instalar. O estúdio também lança jogos mobile próprios.",
      faqOwnQ: "Ele tem produtos próprios?",
      faqOwnA: "Sim — o Pertin (pertin.app.br), um mapa ao vivo de ambulantes e food trucks abertos por perto, e o Hipercombo (hipercombo.com.br), um arcade neon com cerca de 40 jogos grátis no navegador e duelos em tempo real. Os dois são produtos próprios, feitos junto com pessoas com quem ele trabalha.",
      footerFlightLink: "Faça o voo em 3D →",
      eggToast: "🐦 Um passarinho fugiu do voo 3D.",
      eggToastLink: "Leve ele de volta →",
      navAbout: "Sobre", navStack: "Tecnologias", navWork: "Experiência", navProjects: "Projetos",
      navEducation: "Formação", navFaq: "Perguntas", navContact: "Contato",
      navRetroMode: "MODO RETRÔ",
      heroHello: "Olá, eu sou",
      heroRole: "Desenvolvedor de Software — <span class=\"accent\">" + yearsExp + "+ anos</span> transformando problemas em produtos",
      heroCtaWork: "Ver meu trabalho", heroCtaContact: "Fale comigo", heroScroll: "rolar",
      aboutTitle: "Sobre mim",
      aboutLead: "Sou um profissional que busca constantemente aprimorar seus conhecimentos e contribuir para a criação de novos produtos e processos empresariais.",
      aboutBody: "Tenho mais de <strong>" + yearsExp + " anos de experiência</strong> desenvolvendo sistemas em diferentes linguagens, sempre focado na melhor forma de resolver o problema do cliente — de plataformas de assinatura digital e migrações para nuvem até monitoramento de IoT em linhas de produção.",
      traitProblemSolving: "Resolução de problemas", traitTeamWorker: "Trabalho em equipe", traitSelfTaught: "Autodidata",
      traitFastLearner: "Aprendizado rápido", traitCommunicative: "Comunicativo", traitEmpathetic: "Empático", traitResilient: "Resiliente",
      statYearsLabel: "anos de experiência", statProjectsLabel: "projetos entregues",
      statTechLabel: "tecnologias dominadas", statLangLabel: "idiomas falados",
      stackTitle: "Stacks de proficiência",
      stackYears7: "7 anos", stackYears6: "6 anos", stackYears5: "5 anos", stackYears4: "4 anos",
      stackYears2: "2 anos", stackYears1_5: "1,5 anos", stackYears1: "1 ano", stackYears6mo: "6 meses",
      workTitle: "Experiência profissional",
      job1Years: "2017 — Presente",
      job1Role: "Desenvolvedor de Software",
      job1Company: "Lumminy Ltda. · Consultoria para pequenas e médias empresas · Brasil (remoto)",
      job1Desc: "Atuação em todo o ciclo de vida do produto em um ambiente de consultoria: projetando, construindo e dando suporte a sistemas em produção para clientes nas áreas de assinatura digital, notícias e mídia, promoções corporativas, mensageria e IoT industrial.",
      job2Role: "Desenvolvedor Trainee",
      job2Company: "FIEC — Fundação Indaiatubana de Educação e Cultura · Escola técnica profissionalizante · Brasil",
      job2Desc: "Primeira experiência profissional, construindo e entregando ferramentas internas de ponta a ponta: uma aplicação desktop em Java para controlar o uso de ferramentas por alunos de mecatrônica e uma plataforma de comunicação entre professores e alunos, com backend web e aplicativo Android.",
      projectsTitle: "Projetos selecionados",
      projectsIntro: "Produtos meus, no ar e funcionando — e produtos reais que ajudei clientes a projetar e construir.",
      project1Title: "Plataforma de Assinatura Digital",
      project1Desc: "Assinatura em lote de documentos com certificado digital e fluxos de assinatura eletrônica com envio por e-mail e WhatsApp.",
      project2Title: "Portal de Notícias — Web e Mobile",
      project2Desc: "Portal de notícias web e mobile com revistas, vídeos e outros conteúdos multimídia, construído com Flutter para entrega multiplataforma e um backend em PayloadCMS sobre PostgreSQL.",
      project3Title: "Motor de Jogos para Promoções",
      project3Desc: "Plataforma web com jogos jogáveis que permite empresas realizarem campanhas promocionais.",
      project4Title: "Plataforma de Mensageria",
      project4Desc: "Solução de mensageria sobre serviços AWS, incluindo um motor de workflow rodando em um cluster Kubernetes.",
      project5Title: "IoT — Monitoramento de Linha de Produção",
      project5Desc: "MVP capaz de monitorar uma linha de produção de cabos em tempo real, conectando dispositivos embarcados a um painel na nuvem.",
      project6Title: "IoT — Monitoramento de Empacotadora",
      project6Desc: "MVP para rastrear e monitorar o uso de uma empacotadora industrial, do firmware à interface web.",
      project7Title: "Sistema de Posicionamento Indoor",
      project7Desc: "Solução de IoT e machine learning para identificar funcionários dentro de áreas de risco de uma empresa, usando dispositivos ESP32 e um backend serverless na AWS.",
      project8Title: "Monitoramento de Câmeras Veiculares",
      project8Desc: "Suporte e novas funcionalidades para uma plataforma que rastreia e gerencia vídeos de câmeras instaladas em ônibus.",
      educationTitle: "Formação",
      eduUpcoming: "em breve · 2026",
      edu1Course: "Inteligência Artificial e Cibersegurança Aplicada aos Negócios",
      edu1Note: "Programa profissionalizante focado em aplicar IA e cibersegurança a cenários reais de negócio.",
      edu2Course: "MBA em Arquitetura de Soluções", edu2School: "FIAP · Brasil",
      edu3Course: "Análise e Desenvolvimento de Sistemas", edu3School: "FATEC · Brasil",
      edu4Course: "Técnico em Informática", edu4School: "FIEC · Brasil",
      certsTitle: "Certificações e cursos",
      certEnglish: "Inglês Intermediário",
      certsLang: "Idiomas: Português (nativo) · Inglês (intermediário — B2)",
      faqTitle: "Respostas rápidas",
      faqWhoQ: "Quem é Lucca Ecclissi?",
      faqWhoA: "Um desenvolvedor de software com mais de " + yearsExp + " anos de experiência criando soluções web, cloud e IoT para empresas de diferentes portes.",
      faqTechQ: "Com quais tecnologias ele trabalha?",
      faqTechA: "Principalmente Node.js (7 anos), ReactJS e AWS (6 anos cada), Golang (5 anos), MongoDB (4 anos) e Kubernetes (2 anos) — além de Java, PostgreSQL, Python, Flutter e C/C++/C#.",
      faqStudyQ: "O que ele vai estudar em seguida?",
      faqStudyA: "De junho de 2026 a dezembro de 2027, o programa profissionalizante em Inteligência Artificial e Cibersegurança Aplicada aos Negócios na preparaportugal, em Portugal.",
      faqEnglishQ: "Ele consegue trabalhar em inglês?",
      faqEnglishA: "Sim — inglês intermediário (B2), certificado em 2019, usado diariamente em documentação e em equipes internacionais. Português é seu idioma nativo.",
      contactKicker: "Tem uma vaga, um projeto ou só curiosidade?",
      contactWord1: "VAMOS", contactWord2: "CONVERSAR",
      contactSub: "Costumo responder em até um dia útil.",
      contactLinkedin: "Conectar no LinkedIn ↗", contactGithub: "Seguir no GitHub ↗",
      footerTagline: "projetado e construído com carinho.",
      footerRetroLink: "Com saudade? Experimente o modo retrô →"
    }
  };

  /* ---------- Split text into animated chars (re-runnable) ---------- */
  function applySplit(el) {
    var text = el.textContent;
    el.setAttribute("aria-label", text);
    el.textContent = "";
    text.split("").forEach(function (c, i) {
      var s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--i", i);
      s.textContent = c === " " ? " " : c;
      s.setAttribute("aria-hidden", "true");
      el.appendChild(s);
    });
  }

  /* ---------- Language ---------- */
  var langToggle = document.getElementById("langToggle");

  function applyLanguage(lang) {
    var dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = dict[el.dataset.i18n];
      if (val == null) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll("[data-split]").forEach(applySplit);
    if (langToggle) langToggle.textContent = lang === "en" ? "PT" : "EN";
    localStorage.setItem("le-lang", lang);
  }

  var savedLang = localStorage.getItem("le-lang");
  var initialLang = savedLang || (navigator.language && navigator.language.slice(0, 2) === "pt" ? "pt" : "en");
  applyLanguage(initialLang);

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var current = document.documentElement.lang === "pt" ? "pt" : "en";
      applyLanguage(current === "en" ? "pt" : "en");
    });
  }

  /* ---------- Preloader ---------- */
  var preloader = document.getElementById("preloader");
  var preCount = document.getElementById("preCount");
  var chooser = document.getElementById("viewChooser");
  // Skip the chooser when the visitor already came from another view of this site
  var cameFromSite = document.referrer.indexOf(location.origin) === 0;
  var firstVisit = !localStorage.getItem("le-view-seen") && !cameFromSite;

  function finishLoading() {
    preloader.classList.add("done");
    if (firstVisit && chooser) {
      chooser.hidden = false;
      chooser.setAttribute("aria-hidden", "false");
    }
  }

  if (prefersReduced) {
    preCount.textContent = "100";
    finishLoading();
  } else {
    var n = 0;
    var tick = setInterval(function () {
      n += Math.floor(Math.random() * 14) + 6;
      if (n >= 100) { n = 100; clearInterval(tick); setTimeout(finishLoading, 250); }
      preCount.textContent = n;
    }, 55);
  }

  /* ---------- View chooser ---------- */
  if (chooser) {
    var chooseModern = document.getElementById("chooseModern");
    var chooseRetro = document.getElementById("chooseRetro");
    chooseModern.addEventListener("click", function () {
      localStorage.setItem("le-view-seen", "1");
      chooser.classList.add("leaving");
      setTimeout(function () { chooser.hidden = true; }, 520);
    });
    chooseRetro.addEventListener("click", function () {
      localStorage.setItem("le-view-seen", "1");
    });
    var chooseFlight = document.getElementById("chooseFlight");
    if (chooseFlight) chooseFlight.addEventListener("click", function () {
      localStorage.setItem("le-view-seen", "1");
    });
  }

  /* ---------- Custom cursor ---------- */
  var cursor = document.getElementById("cursor");
  var dot = document.getElementById("cursorDot");
  if (cursor && matchMedia("(hover:hover) and (pointer:fine)").matches && !prefersReduced) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    document.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; dot.style.transform = "translate(" + (tx - 2.5) + "px," + (ty - 2.5) + "px)"; });
    (function loop() {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      cursor.style.transform = "translate(" + (cx - 18) + "px," + (cy - 18) + "px)";
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll("a, button, summary, .card, .skill").forEach(function (el) {
      el.addEventListener("mouseenter", function () { cursor.classList.add("grow"); });
      el.addEventListener("mouseleave", function () { cursor.classList.remove("grow"); });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".reveal, .skill").forEach(function (el) { io.observe(el); });

  /* ---------- Animated counters ---------- */
  var counterIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      counterIO.unobserve(en.target);
      var el = en.target, target = +el.dataset.count, cur = 0;
      var step = Math.max(1, Math.ceil(target / 40));
      var t = setInterval(function () {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(t); }
        el.textContent = cur;
      }, 34);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(function (el) { counterIO.observe(el); });

  /* ---------- 3D tilt + spotlight on cards ---------- */
  if (!prefersReduced && matchMedia("(hover:hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        el.style.transform = "perspective(700px) rotateY(" + ((x - 0.5) * 8) + "deg) rotateX(" + ((0.5 - y) * 8) + "deg) translateY(-4px)";
        el.style.setProperty("--mx", (x * 100) + "%");
        el.style.setProperty("--my", (y * 100) + "%");
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (!prefersReduced && matchMedia("(hover:hover)").matches) {
    document.querySelectorAll("[data-magnetic]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = "translate(" + x * 0.22 + "px," + y * 0.32 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- Nav: shrink + hide on scroll down ---------- */
  var nav = document.getElementById("nav");
  var lastY = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    nav.classList.toggle("hidden", y > 500 && y > lastY);
    lastY = y;
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("navBurger");
  var links = document.querySelector(".nav__links");
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Easter egg: Konami code (or 5 quick taps on the logo) frees a bird ---------- */
  var konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  var kIdx = 0, eggOn = false;
  document.addEventListener("keydown", function (e) {
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kIdx = key === konami[kIdx] ? kIdx + 1 : (key === konami[0] ? 1 : 0);
    if (kIdx === konami.length) { kIdx = 0; releaseBird(); }
  });
  var logo = document.querySelector(".nav__logo"), taps = [];
  if (logo) logo.addEventListener("click", function () {
    var now = Date.now();
    taps = taps.filter(function (t) { return now - t < 2000; });
    taps.push(now);
    if (taps.length >= 5) { taps = []; releaseBird(); }
  });

  function releaseBird() {
    var dict = I18N[document.documentElement.lang === "pt" ? "pt" : "en"];
    var toast = document.createElement("div");
    toast.className = "egg-toast";
    toast.setAttribute("role", "status");
    toast.innerHTML = "<span></span> <a href=\"flight.html\"></a>";
    toast.querySelector("span").textContent = dict.eggToast;
    toast.querySelector("a").textContent = dict.eggToastLink;
    document.body.appendChild(toast);
    requestAnimationFrame(function () { toast.classList.add("on"); });
    setTimeout(function () { toast.classList.remove("on"); setTimeout(function () { toast.remove(); }, 500); }, 7000);
    if (eggOn) return;
    eggOn = true;

    var bird = document.createElement("div");
    bird.className = "egg-bird";
    bird.setAttribute("aria-hidden", "true");
    bird.innerHTML = '<svg viewBox="0 0 64 32" width="58" height="29"><path d="M2 18 Q16 2 32 16 Q48 2 62 18 Q48 10 32 22 Q16 10 2 18Z" fill="currentColor"/></svg>';
    document.body.appendChild(bird);
    var bx = innerWidth / 2, by = innerHeight + 40, tx = innerWidth / 2, ty = innerHeight / 2, wander = 0;
    document.addEventListener("pointermove", function (e) { tx = e.clientX + 26; ty = e.clientY - 26; wander = 0; });
    document.addEventListener("pointerdown", function (e) { tx = e.clientX; ty = e.clientY - 30; wander = 0; });
    (function fly() {
      wander += 1 / 60;
      var ox = wander > 3 ? Math.sin(wander * 1.3) * 60 : 0, oy = wander > 3 ? Math.cos(wander * 2.1) * 30 : 0;
      var dx = tx + ox - bx, dy = ty + oy - by;
      bx += dx * (prefersReduced ? 1 : 0.06);
      by += dy * (prefersReduced ? 1 : 0.06);
      var tilt = Math.max(-35, Math.min(35, dx * 0.25));
      bird.style.transform = "translate(" + (bx - 29) + "px," + (by - 14) + "px) rotate(" + tilt + "deg)";
      requestAnimationFrame(fly);
    })();
  }

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
