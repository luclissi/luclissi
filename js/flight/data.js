// Projects shown along the flight, in order. Personal products first, then client work.
// `emblem` picks the 3D model built in emblems.js; `color` tints the island, card and rail.

export const PROJECTS = [
  {
    id: "pertin", kind: "personal", emblem: "pin", color: "#ff6a1a", url: "https://pertin.app.br", urlLabel: "pertin.app.br",
    title: { en: "Pertin", pt: "Pertin" },
    desc: {
      en: "Live map of street vendors, food trucks and street markets open near you right now, with an alert when a favorite opens. Free, no account, nothing to download. Born in Indaiatuba-SP.",
      pt: "Mapa ao vivo de vendedores ambulantes, food trucks e feiras abertos perto de você agora, com aviso quando um favorito abre o ponto. Grátis, sem criar conta e sem baixar nada. Nasceu em Indaiatuba-SP."
    },
    tags: ["React", "Vite", "MapLibre", "Supabase", "Capacitor"]
  },
  {
    id: "hipercombo", kind: "personal", emblem: "arcade", color: "#ff3cd2", url: "https://hipercombo.com.br", urlLabel: "hipercombo.com.br",
    title: { en: "Hipercombo", pt: "Hipercombo" },
    desc: {
      en: "Neon arcade with about 40 free browser games — arcade, puzzle, word and board games, daily challenges, rankings and real-time 1v1 duels. No signup, no install. The studio also ships its own mobile games.",
      pt: "Arcade neon com cerca de 40 jogos grátis no navegador — arcade, puzzle, palavras e tabuleiro, desafios diários, ranking e duelos 1v1 em tempo real. Sem cadastro, sem instalar. O estúdio também lança jogos mobile próprios."
    },
    tags: ["Next.js", "Three.js", "Colyseus", "Supabase", "Redis"]
  },
  {
    id: "signature", kind: "client", emblem: "signature", color: "#4fd1c5",
    title: { en: "Digital Signature Platform", pt: "Plataforma de Assinatura Digital" },
    desc: {
      en: "Batch digital-certificate document signing and electronic signature workflows with email and WhatsApp messaging.",
      pt: "Assinatura em lote de documentos com certificado digital e fluxos de assinatura eletrônica com envio por e-mail e WhatsApp."
    },
    tags: ["Next.js", "PostgreSQL", "Python", "AWS"]
  },
  {
    id: "news", kind: "client", emblem: "news", color: "#ffd166",
    title: { en: "News Portal — Web & Mobile", pt: "Portal de Notícias — Web e Mobile" },
    desc: {
      en: "Web and mobile news portal with magazines, videos and other multimedia content, built with Flutter for cross-platform delivery and a PayloadCMS backend on PostgreSQL.",
      pt: "Portal de notícias web e mobile com revistas, vídeos e outros conteúdos multimídia, construído com Flutter para entrega multiplataforma e um backend em PayloadCMS sobre PostgreSQL."
    },
    tags: ["Flutter", "PayloadCMS", "PostgreSQL"]
  },
  {
    id: "promo", kind: "client", emblem: "gift", color: "#ff5d73",
    title: { en: "Promotions Game Engine", pt: "Motor de Jogos para Promoções" },
    desc: {
      en: "Web platform with playable games that lets companies run promotional campaigns.",
      pt: "Plataforma web com jogos jogáveis que permite empresas realizarem campanhas promocionais."
    },
    tags: ["Next.js", "ReactJS", "PostgreSQL", "Vercel"]
  },
  {
    id: "messaging", kind: "client", emblem: "chat", color: "#5ee38a",
    title: { en: "Messaging Platform", pt: "Plataforma de Mensageria" },
    desc: {
      en: "Messaging solution on AWS services, including a workflow engine running inside a Kubernetes cluster.",
      pt: "Solução de mensageria sobre serviços AWS, incluindo um motor de workflow rodando em um cluster Kubernetes."
    },
    tags: ["Python", "Node.js", "Golang", "NestJS", "MongoDB", "Kubernetes"]
  },
  {
    id: "iotline", kind: "client", emblem: "conveyor", color: "#7b9cff",
    title: { en: "IoT — Production Line Monitoring", pt: "IoT — Monitoramento de Linha de Produção" },
    desc: {
      en: "MVP capable of monitoring a cable production line in real time, connecting embedded devices to a cloud dashboard.",
      pt: "MVP capaz de monitorar uma linha de produção de cabos em tempo real, conectando dispositivos embarcados a um painel na nuvem."
    },
    tags: ["C / C++", "AWS", "Next.js", "NestJS", "RethinkDB"]
  },
  {
    id: "packer", kind: "client", emblem: "packer", color: "#e0a96d",
    title: { en: "IoT — Packer Monitoring", pt: "IoT — Monitoramento de Empacotadora" },
    desc: {
      en: "MVP to track and monitor the usage of an industrial packer, from firmware to web interface.",
      pt: "MVP para rastrear e monitorar o uso de uma empacotadora industrial, do firmware à interface web."
    },
    tags: ["C / C++", "AWS", "ReactJS", "Docker"]
  },
  {
    id: "indoor", kind: "client", emblem: "beacon", color: "#f25f5c",
    title: { en: "Indoor Positioning System", pt: "Sistema de Posicionamento Indoor" },
    desc: {
      en: "IoT + machine learning solution to identify employees inside risk areas of a company, using ESP32 devices and a serverless AWS backend.",
      pt: "Solução de IoT e machine learning para identificar funcionários dentro de áreas de risco de uma empresa, usando dispositivos ESP32 e um backend serverless na AWS."
    },
    tags: ["ESP32", "Node.js", "AWS Lambda", "DynamoDB", "Step Functions"]
  },
  {
    id: "bus", kind: "client", emblem: "bus", color: "#48cae4",
    title: { en: "Vehicle Camera Monitoring", pt: "Monitoramento de Câmeras Veiculares" },
    desc: {
      en: "Support and new features for a platform that tracks and manages video from cameras installed on buses.",
      pt: "Suporte e novas funcionalidades para uma plataforma que rastreia e gerencia vídeos de câmeras instaladas em ônibus."
    },
    tags: ["AngularJS", "C#", "Node.js", "MongoDB", "Docker"]
  }
];

export const I18N = {
  en: {
    loading: "preparing the flight…",
    fallbackTitle: "This flight needs WebGL",
    fallbackText: "Your browser couldn't start the 3D scene. The same projects are waiting in the other versions:",
    viewModern: "Modern", viewRetro: "Retro",
    introKicker: "Lucca Ecclissi · Software Developer",
    introTitle1: "A flight through the", introTitle2: "projects I helped build",
    introSub: "Personal products and client work, island by island.",
    hint: "scroll or press ↓ to fly",
    kindPersonal: "Personal project · live", kindClient: "Client work · Lumminy",
    visit: "Visit",
    railStart: "Take-off", railEnd: "Contact",
    outroKicker: "End of the flight — for now",
    outroTitle: "Let's build the next island together?",
    outroLinkedin: "Connect on LinkedIn ↗", outroGithub: "Follow on GitHub ↗",
    flyAgain: "↺ Fly again",
    nextStop: "Next stop",
    eggGolden: "✨ Achievement unlocked: golden bird",
    eggNormal: "🐦 Back to the usual feathers"
  },
  pt: {
    loading: "preparando o voo…",
    fallbackTitle: "Este voo precisa de WebGL",
    fallbackText: "Seu navegador não conseguiu iniciar a cena 3D. Os mesmos projetos estão nas outras versões:",
    viewModern: "Moderno", viewRetro: "Retrô",
    introKicker: "Lucca Ecclissi · Desenvolvedor de Software",
    introTitle1: "Um voo pelos", introTitle2: "projetos que ajudei a construir",
    introSub: "Produtos pessoais e trabalho para clientes, ilha por ilha.",
    hint: "role ou aperte ↓ para voar",
    kindPersonal: "Projeto pessoal · no ar", kindClient: "Cliente · Lumminy",
    visit: "Visitar",
    railStart: "Decolagem", railEnd: "Contato",
    outroKicker: "Fim do voo — por enquanto",
    outroTitle: "Vamos construir a próxima ilha juntos?",
    outroLinkedin: "Conectar no LinkedIn ↗", outroGithub: "Seguir no GitHub ↗",
    flyAgain: "↺ Voar de novo",
    nextStop: "Próxima parada",
    eggGolden: "✨ Conquista desbloqueada: pássaro dourado",
    eggNormal: "🐦 De volta às penas de sempre"
  }
};
