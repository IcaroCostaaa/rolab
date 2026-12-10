const STORE_URL = "";
const CONTACT_EMAIL = "";

const CREATOR_URL = "https://www.roblox.com/users/80916331/profile";

const COPY = {
  pt: {
    htmlLang: "pt-BR",
    ogImage: "assets/img/pt/letreiro-portugues.jpg",
    skipLink: "Ir para o conteúdo",
    storeSoon: "Em breve na Chrome Web Store",
    storeInstall: "Instalar no Chrome",
    emailSoon: "e-mail em breve",
    navHome: "Início",
    navPrivacy: "Privacidade",
    navSupport: "Suporte",
    footerDisclaimer:
      "Esta extensão não é afiliada, patrocinada nem endossada pela Roblox Corporation. Roblox é marca da Roblox Corporation.",
    footerCopyBefore: "© 2026 ",
    footerCopyAfter: ". Todos os direitos reservados.",
    heroNoteBefore: "Grátis para Google Chrome, feito por ",
    heroNoteAfter: ".",
    pages: {
      index: {
        title: "RoLab, ferramentas para Roblox",
        description:
          "Vista vários acessórios de uma vez, descubra quanto vale qualquer conta e deixe o Roblox do seu jeito. Tudo grátis."
      },
      privacidade: {
        title: "Política de privacidade do RoLab",
        description:
          "Saiba o que a extensão RoLab usa, onde os dados ficam guardados e como tudo permanece no seu navegador."
      },
      suporte: {
        title: "Suporte do RoLab",
        description:
          "Como relatar um problema, perguntas frequentes e contato da extensão RoLab para Chrome."
      },
      notfound: {
        title: "Página não encontrada, RoLab",
        description: "O endereço que você abriu não existe neste site."
      }
    },
    home: {
      heroTitle: "Ferramentas para Roblox",
      heroLead:
        "Vista vários acessórios de uma vez, descubra quanto vale qualquer conta e deixe o Roblox do seu jeito. Tudo grátis.",
      f1Title: "Multi-Equipar",
      f1Text:
        "Vista vários acessórios do mesmo tipo clicando nos itens da lista, salve combos e veja o preço atual de cada item e o valor do avatar inteiro, com pacotes como Korblox e Headless.",
      f2Title: "Roda de emotes nova",
      f2Text:
        "Arraste os emotes para qualquer espaço, troque de lugar e desfaça.",
      f3Title: "Valor da conta",
      f3Text:
        "A soma em Robux dos itens, limiteds (pela média de revenda) e pacotes de qualquer perfil, com a opção de ignorar itens com preço inflado.",
      f4Title: "Central RoLab",
      f4Text:
        "Um botão no topo do Roblox que abre todas as configurações, com busca, prévias e Desfazer.",
      moreTitle: "Outras funções",
      moreLead:
        "Pequenos recursos extras espalhados pelo site do Roblox, todos opcionais.",
      more1: "Ver em mim, o seu avatar usando um item em 3D antes de comprar.",
      more2: "Prévia de animações e emotes na velocidade certa.",
      more3: "Entrar num servidor aleatório e copiar o link de um servidor.",
      more4: "Painel do criador nos jogos que você administra.",
      more5:
        "Fileira com todos os amigos no Início e nos perfis, com favoritos primeiro.",
      more6: "Menu de ações na página de Amizades.",
      more7: "ID de pessoas e itens com botão de copiar.",
      more8: "Esconder o saldo de Robux.",
      more9: "Bloquear anúncios, opcional.",
      more10: "18 idiomas, inclusive árabe.",
      privacyTitle: "Tudo fica no seu navegador",
      privacyText:
        "O RoLab funciona apenas nas páginas de roblox.com, sem servidor próprio e sem enviar dados a terceiros. Suas configurações e combos ficam guardados só no seu navegador.",
      privacyLink: "Ler política de privacidade"
    },
    privacy: {
      title: "Política de privacidade do RoLab",
      updated: "Atualizada em dezembro de 2026",
      intro:
        "O RoLab funciona apenas nas páginas de roblox.com, dentro do seu navegador.",
      s1Title: "O que é usado.",
      s1Text:
        "O seu número de usuário do Roblox, os itens do seu avatar, os seus emotes, a sua lista de amigos e quem está online, os amigos de um perfil que você visita e quem deles está online, o seu saldo de Robux, o inventário público de um perfil quando você pede o Valor da conta e, nos jogos que você administra, as vendas desses jogos. Tudo é lido das páginas e das APIs do próprio Roblox, com a sessão que você já tem aberta.",
      s2Title: "Para quê.",
      s2Text:
        "Mostrar preços e o valor do avatar, vestir itens e combos, salvar a roda de emotes, entrar num servidor quando você pede, esconder o seu saldo, mostrar a fileira de amigos e o valor de uma conta, e mostrar os números dos seus jogos.",
      s3Title: "Onde fica.",
      s3Text:
        "As configurações, os combos e o último saldo conhecido ficam guardados só no seu navegador, no armazenamento da extensão. As escolhas de saldo escondido ou à mostra, de bloquear anúncios e dos links do topo escondidos também ficam no armazenamento do site roblox.com no seu navegador.",
      s4Title: "Com quem é compartilhado.",
      s4Text:
        "Com ninguém. A extensão não tem servidor e não envia dados a terceiros. Os únicos pedidos de rede vão para o Roblox (roblox.com, rbxcdn.com). Ela não lê nem guarda senhas ou cookies.",
      s5Title: "Como apagar.",
      s5Text:
        "Remova a extensão do navegador e os dados dela são apagados junto.",
      s6Title: "Contato.",
      s6Prefix: "Pelo e-mail "
    },
    support: {
      title: "Suporte do RoLab",
      lead: "Precisa de ajuda com alguma função ou encontrou um erro no Roblox?",
      reportTitle: "Como relatar um problema",
      reportText:
        "Diga o que estava fazendo, em qual página do Roblox, e mande um print se puder.",
      faqTitle: "Perguntas frequentes",
      q1: "Uma função sumiu depois de uma atualização do Roblox.",
      a1: "O Roblox muda o site às vezes. Atualize a extensão e avise pelo e-mail.",
      q2: "Como desligo uma função?",
      a2: "Clique no botão RoLab no topo do Roblox e desligue na central.",
      q3: "A extensão veste ou compra coisas sozinha?",
      a3: "Não. Nada é vestido, salvo ou comprado sem você clicar.",
      q4: "Meus dados vão para algum lugar?",
      a4Before: "Não. Veja a ",
      a4Link: "política de privacidade",
      a4After: ".",
      contactTitle: "Contato",
      contactPrefix: "Fale pelo e-mail "
    },
    notfound: {
      title: "Página não encontrada",
      text: "O endereço que você abriu não existe neste site.",
      back: "Voltar ao início"
    }
  },
  en: {
    htmlLang: "en",
    ogImage: "assets/img/en/letreiro-ingles.jpg",
    skipLink: "Skip to content",
    storeSoon: "Coming soon on the Chrome Web Store",
    storeInstall: "Install on Chrome",
    emailSoon: "email coming soon",
    navHome: "Home",
    navPrivacy: "Privacy",
    navSupport: "Support",
    footerDisclaimer:
      "This extension is not affiliated with, sponsored by or endorsed by Roblox Corporation. Roblox is a trademark of Roblox Corporation.",
    footerCopyBefore: "© 2026 ",
    footerCopyAfter: ". All rights reserved.",
    heroNoteBefore: "Free for Google Chrome, made by ",
    heroNoteAfter: ".",
    pages: {
      index: {
        title: "RoLab, tools for Roblox",
        description:
          "Wear multiple accessories at once, see what any account is worth and make Roblox feel like yours. All free."
      },
      privacidade: {
        title: "RoLab Privacy Policy",
        description:
          "Learn what the RoLab extension uses, where data is stored and how everything stays in your browser."
      },
      suporte: {
        title: "RoLab Support",
        description:
          "How to report an issue, frequently asked questions and contact details for the RoLab Chrome extension."
      },
      notfound: {
        title: "Page not found, RoLab",
        description: "The address you opened does not exist on this site."
      }
    },
    home: {
      heroTitle: "Tools for Roblox",
      heroLead:
        "Wear multiple accessories at once, see what any account is worth and make Roblox feel like yours. All free.",
      f1Title: "Multi-Equip",
      f1Text:
        "Wear several accessories of the same type by clicking items in the list, save combos and see the current price of each item and the value of the full avatar, including bundles like Korblox and Headless.",
      f2Title: "New emote wheel",
      f2Text:
        "Drag emotes into any slot, swap places and undo changes.",
      f3Title: "Account value",
      f3Text:
        "The total in Robux of items, limiteds (by average resale price) and bundles on any profile, with the option to ignore items with inflated prices.",
      f4Title: "RoLab Center",
      f4Text:
        "A button at the top of Roblox that opens all settings, with search, previews and Undo.",
      moreTitle: "More tools",
      moreLead:
        "Small extra features across the Roblox site, all optional.",
      more1: "Try on me, your avatar wearing an item in 3D before buying.",
      more2: "Animation and emote previews at the right speed.",
      more3: "Join a random server and copy a server link.",
      more4: "Creator dashboard on the games you manage.",
      more5:
        "A row with all friends on Home and profiles, with favorites first.",
      more6: "Action menu on the Friends page.",
      more7: "User and item IDs with a copy button.",
      more8: "Hide your Robux balance.",
      more9: "Block ads, optional.",
      more10: "18 languages, including Arabic.",
      privacyTitle: "Everything stays in your browser",
      privacyText:
        "RoLab works only on roblox.com pages, with no server of its own and without sending data to third parties. Your settings and combos stay stored only in your browser.",
      privacyLink: "Read privacy policy"
    },
    privacy: {
      title: "RoLab Privacy Policy",
      updated: "Updated in December 2026",
      intro:
        "RoLab works only on roblox.com pages, inside your browser.",
      s1Title: "What is used.",
      s1Text:
        "Your Roblox user number, your avatar items, your emotes, your friends list and who is online, the friends of a profile you visit and who among them is online, your Robux balance, the public inventory of a profile when you request Account value and, on the games you manage, the sales of those games. Everything is read from Roblox pages and APIs, using the session you already have open.",
      s2Title: "What it is for.",
      s2Text:
        "Showing prices and avatar value, equipping items and combos, saving the emote wheel, joining a server when you ask, hiding your balance, showing the friends row and the value of an account, and showing numbers for your games.",
      s3Title: "Where it stays.",
      s3Text:
        "Settings, combos and your last known balance are kept only in your browser, inside extension storage. Choices for hiding or showing your balance, blocking ads and hiding top bar links also stay in roblox.com site storage inside your browser.",
      s4Title: "Who it is shared with.",
      s4Text:
        "No one. The extension has no server and does not send data to third parties. The only network requests go to Roblox (roblox.com, rbxcdn.com). It does not read or store passwords or cookies.",
      s5Title: "How to delete it.",
      s5Text:
        "Remove the extension from your browser and its data is deleted along with it.",
      s6Title: "Contact.",
      s6Prefix: "By email at "
    },
    support: {
      title: "RoLab Support",
      lead: "Need help with a feature or spotted an issue on Roblox?",
      reportTitle: "How to report a problem",
      reportText:
        "Say what you were doing, on which Roblox page, and send a screenshot if you can.",
      faqTitle: "Frequently asked questions",
      q1: "A feature disappeared after a Roblox update.",
      a1: "Roblox changes the site sometimes. Update the extension and let us know by email.",
      q2: "How do I turn off a feature?",
      a2: "Click the RoLab button at the top of Roblox and turn it off in the center.",
      q3: "Does the extension equip or buy things on its own?",
      a3: "No. Nothing is equipped, saved or bought without you clicking.",
      q4: "Does my data go anywhere?",
      a4Before: "No. See the ",
      a4Link: "privacy policy",
      a4After: ".",
      contactTitle: "Contact",
      contactPrefix: "Reach out by email at "
    },
    notfound: {
      title: "Page not found",
      text: "The address you opened does not exist on this site.",
      back: "Back to home"
    }
  }
};

function getValue(obj, path) {
  return path.split(".").reduce(function (acc, key) {
    return acc && acc[key] !== undefined ? acc[key] : null;
  }, obj);
}

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem("rolab_lang");
    if (saved === "pt" || saved === "en") {
      return saved;
    }
  } catch (e) {
    // Ignore storage errors when blocked by browser privacy settings.
  }
  const browserLang = (navigator.language || "pt").toLowerCase();
  return browserLang.startsWith("pt") ? "pt" : "en";
}

function saveLanguage(lang) {
  try {
    window.localStorage.setItem("rolab_lang", lang);
  } catch (e) {
    // Ignore storage errors when blocked by browser privacy settings.
  }
}

function updateStoreLinks(langData) {
  const cleanUrl = STORE_URL.trim();
  const hasUrl = cleanUrl.length > 0;
  const links = document.querySelectorAll("[data-store-link]");

  links.forEach(function (link) {
    link.textContent = hasUrl ? langData.storeInstall : langData.storeSoon;
    if (hasUrl) {
      link.setAttribute("href", cleanUrl);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      link.removeAttribute("aria-disabled");
      link.classList.remove("is-soon");
    } else {
      link.setAttribute("href", "#");
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-soon");
    }
  });
}

function updateContactEmails(langData) {
  const cleanEmail = CONTACT_EMAIL.trim();
  const holders = document.querySelectorAll("[data-contact-email]");

  holders.forEach(function (holder) {
    holder.textContent = "";
    if (cleanEmail.length > 0) {
      const a = document.createElement("a");
      a.setAttribute("href", "mailto:" + cleanEmail);
      a.textContent = cleanEmail;
      holder.appendChild(a);
    } else {
      holder.textContent = "(" + langData.emailSoon + ")";
    }
  });
}

function renderCreatorLine(selector, beforeText, afterText) {
  const el = document.querySelector(selector);
  if (!el) return;

  el.textContent = "";
  el.appendChild(document.createTextNode(beforeText));

  const creator = document.createElement("a");
  creator.setAttribute("href", CREATOR_URL);
  creator.setAttribute("target", "_blank");
  creator.setAttribute("rel", "noopener noreferrer");
  creator.textContent = "icarox1";
  el.appendChild(creator);

  el.appendChild(document.createTextNode(afterText));
}

function updateSupportPrivacyAnswer(langData) {
  const el = document.querySelector("[data-faq-privacy]");
  if (!el) return;

  el.textContent = "";
  el.appendChild(document.createTextNode(langData.support.a4Before));

  const link = document.createElement("a");
  link.setAttribute("href", "privacidade.html");
  link.textContent = langData.support.a4Link;
  el.appendChild(link);

  el.appendChild(document.createTextNode(langData.support.a4After));
}

function applyLanguage(lang) {
  const langKey = lang === "en" ? "en" : "pt";
  const langData = COPY[langKey];
  const pageKey = document.body.getAttribute("data-page") || "index";
  const pageMeta = langData.pages[pageKey] || langData.pages.index;

  document.documentElement.setAttribute("lang", langData.htmlLang);
  document.title = pageMeta.title;

  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", pageMeta.description);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", pageMeta.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", pageMeta.description);

  const ogImg = document.querySelector('meta[property="og:image"]');
  if (ogImg) ogImg.setAttribute("content", langData.ogImage);

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    const val = getValue(langData, key);
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-img-pt][data-img-en]").forEach(function (img) {
    const src = img.getAttribute(langKey === "en" ? "data-img-en" : "data-img-pt");
    const alt = img.getAttribute(langKey === "en" ? "data-alt-en" : "data-alt-pt");
    if (src) img.setAttribute("src", src);
    if (alt) img.setAttribute("alt", alt);
  });

  document.querySelectorAll("[data-alt-pt][data-alt-en]:not([data-img-pt])").forEach(function (img) {
    const alt = img.getAttribute(langKey === "en" ? "data-alt-en" : "data-alt-pt");
    if (alt) img.setAttribute("alt", alt);
  });

  document.querySelectorAll("[data-aria-pt][data-aria-en]").forEach(function (el) {
    const label = el.getAttribute(langKey === "en" ? "data-aria-en" : "data-aria-pt");
    if (label) el.setAttribute("aria-label", label);
  });

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    const isActive = btn.getAttribute("data-lang") === langKey;
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  updateStoreLinks(langData);
  updateContactEmails(langData);
  renderCreatorLine("[data-hero-note]", langData.heroNoteBefore, langData.heroNoteAfter);
  renderCreatorLine("[data-footer-copyright]", langData.footerCopyBefore, langData.footerCopyAfter);
  updateSupportPrivacyAnswer(langData);
}

document.addEventListener("DOMContentLoaded", function () {
  const initialLang = getInitialLanguage();
  applyLanguage(initialLang);

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chosen = btn.getAttribute("data-lang");
      if (chosen === "pt" || chosen === "en") {
        saveLanguage(chosen);
        applyLanguage(chosen);
      }
    });
  });

  document.querySelectorAll("[data-store-link]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (STORE_URL.trim().length === 0) {
        event.preventDefault();
      }
    });
  });
});
