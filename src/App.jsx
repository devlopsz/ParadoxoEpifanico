import { useEffect, useLayoutEffect, useRef, useState } from "react";
    
import GradualBlur from "./GradualBlur";

import ColorBends from "./ColorBends";

import Carousel from "./Carousel";

/**
 * ✅ COLE O I18N AQUI (logo abaixo)
 * 
 * Ex:
 * const I18N = { ...seu objeto gigante... };
 */
const I18N = {
  "Idioma": { en: "Language", ja: "言語" },
  "Abrir menu": { en: "Open menu", ja: "メニューを開く" },
  "Menu": { en: "Menu", ja: "メニュー" },
  "Fechar menu": { en: "Close menu", ja: "メニューを閉じる" },
  "Fechar": { en: "Close", ja: "閉じる" },

  "PARADOXO EPIFÂNICO": { en: "EPIPHANIC PARADOX", ja: "エピファニック・パラドックス" },
  "Paradoxo Epifânico (Isologo)": { en: "Epiphanic Paradox (Isologo)", ja: "エピファニック・パラドックス（ロゴ）" },
  "ENTRAR NA COMUNIDADE": { en: "JOIN THE COMMUNITY", ja: "コミュニティに参加" },

  "MENU": { en: "MENU", ja: "メニュー" },
  "INÍCIO": { en: "HOME", ja: "ホーム" },
  "UNIVERSO": { en: "UNIVERSE", ja: "世界観" },
  "EXPERIÊNCIAS": { en: "EXPERIENCE", ja: "体験" },
  "DOWNLOADS": { en: "DOWNLOADS", ja: "ダウンロード" },
  "COMUNIDADE": { en: "COMMUNITY", ja: "コミュニティ" },
  "CONTATO": { en: "CONTACT", ja: "連絡先" },

  "INDIE • HORROR / SCI-FI / APOCALYPSE": { en: "INDIE • HORROR / SCI-FI / APOCALYPSE", ja: "インディー • ホラー / SF / アポカリプス" },

  "Os nebulosos véus que se entrelaçam entre constelações parecem costurar o infinito, mas ocultam abismos que transcendem a compreensão humana. E o curioso olha e pensa: sou tão insignificante a ponto de não compreender tamanha imensidão?": {
    en: "The nebulous veils woven between constellations seem to stitch the infinite—yet they hide abysses that transcend human understanding. And the curious one looks and thinks: am I so insignificant that I cannot grasp such immensity?",
    ja: "星座のあいだに絡み合う朧なヴェールは、無限を縫い合わせているように見える。だがそこには、人間の理解を超える深淵が隠れている。好奇の目は空を見上げ、こう思う――自分はあまりにも些細で、この途方もない広がりを理解できないのか？"
  },

  "Paradoxo Epifânico é um RPG totalmente indie, narrativo de ficção apocalíptica, com traços de horror, sci-fi e realismo.": {
    en: "Epiphanic Paradox is a fully indie narrative tabletop RPG set in an apocalyptic fiction world, with horror, sci-fi, and realism at its core.",
    ja: "『エピファニック・パラドックス』は、完全インディーの物語重視RPG。終末SFの世界観に、ホラーとリアリズムを織り込んだ作品です。"
  },

  "Traços": { en: "Traits", ja: "特徴" },
  "TRAÇOS": { en: "TRAITS", ja: "特徴" },

  "SURVIVAL HORROR / PSYCHOLOGICAL / BRUTAL / PUZZLES": {
    en: "SURVIVAL HORROR / PSYCHOLOGICAL / BRUTAL / PUZZLES",
    ja: "サバイバルホラー / 心理 / ブルータル / パズル"
  },

  "DESCOBRIR O UNIVERSO": { en: "DISCOVER THE UNIVERSE", ja: "世界観を見る" },
  "VER A COMUNIDADE": { en: "VIEW THE COMMUNITY", ja: "コミュニティを見る" },

  "PROTO • VISUAL": { en: "PROTO • VISUAL", ja: "プロト • ビジュアル" },
  "EQUIPE D": { en: "TEAM D", ja: "チームD" },
  "Placeholder de imagem": { en: "Image placeholder", ja: "画像プレースホルダー" },
  "SCROLL": { en: "SCROLL", ja: "スクロール" },

  "Conheça Nosso Universo": { en: "Discover Our Universe", ja: "この世界観について" },

  "Em 2026, uma colisão misteriosa no Ártico trouxe o fim da civilização e o surgimento dos Kiev, monstruosidades grotescas que caçam o que restou da humanidade. Sob céus cinzentos, o mundo fragmentou-se em territórios brutais regidos pela lei do mais forte e por um sistema de Ranking de combate. A última esperança reside na Organização Resiliência, que reúne um grupo de elite para uma missão suicida: localizar a nave invasora, desvendar a biologia das criaturas e impedir a extinção total da raça humana antes que o silêncio eterno prevaleça.": {
    en: "In 2026, a mysterious collision in the Arctic brought the end of civilization—and the rise of the Kiev: grotesque monstrosities that hunt what remains of humanity. Under gray skies, the world splintered into brutal territories ruled by the law of the strongest and a combat ranking system. The last hope lies within the Resilience Organization, which assembles an elite team for a suicide mission: locate the invader ship, unravel the creatures’ biology, and stop humanity’s total extinction before eternal silence takes over.",
    ja: "2026年、北極で起きた謎の衝突が文明の終焉を招き、そして「キエフ」が出現した。残された人類を狩る、醜悪な怪物たちだ。灰色の空の下、世界は弱肉強食と戦闘ランキングに支配された残酷な領域へと分断された。最後の希望は〈レジリエンス組織〉にある。彼らは精鋭を集め、ほぼ自殺任務へ送り出す――侵略者の船を特定し、怪物の生体を解明し、永遠の静寂が世界を覆う前に人類の完全絶滅を阻止するために。"
  },

  "EM BREVE": { en: "COMING SOON", ja: "近日公開" },

  "Estamos produzindo um livro com uma história única e exclusiva desse universo, e mais pra frente, uma HQ, ilustrando a história das sessões do RPG. Sua contribuição viabiliza a produção e o lançamento desse material.": {
    en: "We’re producing a book with a unique, exclusive story set in this universe—and later, a comic that illustrates the story of the RPG sessions. Your support makes the production and release of this material possible.",
    ja: "この世界観だけの特別な物語を収録した書籍を制作中です。さらに将来的には、RPGセッションの物語を描くコミックも予定しています。あなたの支援が、この制作とリリースを実現します。"
  },

  "QUERO APOIAR O PROJETO": { en: "I WANT TO SUPPORT THE PROJECT", ja: "プロジェクトを支援する" },
  "Nome do Livro": { en: "Book Title", ja: "書籍タイトル" },
  "Descrição breve do livro.": { en: "Short description of the book.", ja: "本の簡単な説明。" },

  "Experiência Completa": { en: "Full Experience", ja: "完全な体験" },

  "Você pode consumir nossa história assistindo ou lendo, jogar sua história com o nosso sistema, e assim viver na nossa comunidade. Estamos sempre lançando atualizações e conteúdos, como se fosse um sinal interceptado.": {
    en: "You can experience our story by watching or reading, play your own story with our system, and live it all inside our community. We’re always releasing updates and content—as if they were intercepted signals.",
    ja: "物語は観ることも読めることもでき、システムを使ってあなた自身の物語を遊び、そしてコミュニティの中で生きられます。更新やコンテンツは常に追加され――まるで盗聴された信号のように届く。"
  },

  "PATCH NOTES": { en: "PATCH NOTES", ja: "書籍" },
  "JOGO": { en: "GAME", ja: "ゲーム" },
  "SESSÕES": { en: "SESSIONS", ja: "セッション" },

  "QUERO ENTRAR": { en: "I WANT IN", ja: "参加する" },
  "GERAR INTERFERÊNCIA": { en: "GENERATE INTERFERENCE", ja: "干渉を発生させる" },

  "Download de Materiais": { en: "Download Materials", ja: "資料ダウンロード" },

  "Agilize suas sessões de RPG com o nosso aplicativo oficial de rolagem de dados. Desenvolvido especificamente para as mecânicas do sistema Paradoxo Epifânico, esse aplicativo garante cálculos automatizados, rápidos e precisos.": {
    en: "Speed up your RPG sessions with our official dice-rolling app. Built specifically for Epiphanic Paradox mechanics, it delivers automated, fast, and accurate calculations.",
    ja: "公式ダイスアプリでRPGセッションを加速。『エピファニック・パラドックス』のメカニクス向けに設計され、自動計算で素早く正確に処理します。"
  },

  "O sistema conta com uma interface super simples, com:": {
    en: "The system comes with a super simple interface, featuring:",
    ja: "シンプルなUIで、以下を搭載："
  },

  "Rolagem em tempo real": { en: "Real-time rolling", ja: "リアルタイムロール" },
  "Slot para perícia e nome": { en: "Skill & name slot", ja: "技能名・名前スロット" },
  "Variedade de dados": { en: "Dice variety", ja: "多彩なダイス" },
  "Histórico das rolagens": { en: "Roll history", ja: "ロール履歴" },
  "Soma automática": { en: "Auto-sum", ja: "自動加算" },
  "Sucessos e falhas": { en: "Successes & failures", ja: "成功・失敗判定" },

  "APP OFICIAL": { en: "OFFICIAL APP", ja: "公式アプリ" },
  "Baixar agora": { en: "Download now", ja: "今すぐダウンロード" },
  "Escolha a sua plataforma:": { en: "Choose your platform:", ja: "プラットフォームを選択：" },
  "DOWNLOAD • WINDOWS": { en: "DOWNLOAD • WINDOWS", ja: "ダウンロード • Windows" },
  "DOWNLOAD • ANDROID": { en: "DOWNLOAD • ANDROID", ja: "ダウンロード • Android" },
  "Versão mais recente disponível:": { en: "Latest version available:", ja: "最新バージョン：" },

  "Onde tudo vive?": { en: "Where does everything live?", ja: "すべてが集まる場所は？" },

  "Aqui é onde o projeto respira: anúncios, bastidores, conteúdos, playtests e gente criando e discutindo teorias de toda a lore.": {
    en: "This is where the project breathes: announcements, behind-the-scenes, content, playtests, and people creating and debating theories across the entire lore.",
    ja: "ここがプロジェクトの呼吸する場所。お知らせ、裏側、コンテンツ、プレイテスト、そして設定全体の考察を作り語る人たちが集まる。"
  },

  "FOCO TOTAL NESSES": { en: "FOCUS ON THESE", ja: "まずはここ" },
  "DISCORD": { en: "DISCORD", ja: "Discord" },
  "INSTAGRAM": { en: "INSTAGRAM", ja: "Instagram" },

  "Se você tá chegando agora: entra, siga todas as intruções e pronto! Você já se torna parte de tudo isso.": {
    en: "If you’re arriving now: join in, follow the instructions, and you’re set. You instantly become part of all of this.",
    ja: "今来たばかりなら、入って案内に従うだけ。それでOK。すぐにこの全部の一員になれます。"
  },

  "Social": { en: "Social", ja: "ソーシャル" },

  "Servidor • Mesas • Anúncios • Teorias": { en: "Server • Tables • Announcements • Theories", ja: "サーバー • 卓 • お知らせ • 考察" },
  "Reels • Artes • Lore": { en: "Reels • Art • Lore", ja: "リール • アート • 設定" },
  "Notas rápidas • Feedback • Anúncios": { en: "Quick notes • Feedback • Announcements", ja: "短文 • フィードバック • お知らせ" },
  "Lives • Sessões • Extras": { en: "Livestreams • Sessions • Extras", ja: "配信 • セッション • おまけ" },
  "Episódios • Trailers • Shorts • Extras": { en: "Episodes • Trailers • Shorts • Extras", ja: "エピソード • 予告 • ショート • おまけ" },

  "Copiar convite": { en: "Copy invite", ja: "招待リンクをコピー" },
  "Discord link no clipboard": { en: "Discord link to clipboard", ja: "Discordリンクをコピー" },

  "Entre em Contato": { en: "Get in Touch", ja: "連絡する" },

  "Parcerias, arte, instrumentais, música, mesa, divulgação, convite de evento, spin-off manda direto.": {
    en: "Partnerships, art, instrumentals, music, tables, promotion, event invites, spin-offs—send it straight over.",
    ja: "提携、アート、インスト、音楽、卓、宣伝、イベント招待、スピンオフ――気軽に連絡してください。"
  },

  "ENVIAR E-MAIL": { en: "SEND EMAIL", ja: "メールを送る" },
  "COPIAR E-MAIL": { en: "COPY EMAIL", ja: "メールをコピー" },
  "Nome:": { en: "Name:", ja: "名前：" },
  "Contato:": { en: "Contact:", ja: "連絡先：" },

  "FIM • ???": { en: "END • ???", ja: "終わり • ???" },

  "Você chegou! Isso não é “Fim”. É o momento em que tudo começa. Divirta-se!": {
    en: "You made it! This isn’t the “End”. It’s the moment everything begins. Have fun!",
    ja: "到達したね。これは「終わり」じゃない。すべてが始まる瞬間だ。楽しんで。"
  },

  "VOLTA PRO TOPO": { en: "BACK TO TOP", ja: "トップへ戻る" },

  "MODEL • Concept Art": { en: "MODEL • Concept Art", ja: "モデル • コンセプトアート" },

  "Copiado para a área de transferência. Compartilhe!": { en: "Copied to clipboard. Share it!", ja: "クリップボードにコピーしました。共有できます！" },
  "Não consegui copiar???": { en: "I couldn't copy it???", ja: "コピーできなかった…？？？" },
  "Copiado para a área de transferência.": { en: "Copied to clipboard.", ja: "クリップボードにコピーしました。" 

  },

"Comunidade": { en: "Community", ja: "コミュニティ" },
"Discord": { en: "Discord", ja: "Discord" },
"Instagram": { en: "Instagram", ja: "Instagram" },
"X (Twitter)": { en: "X (Twitter)", ja: "X（Twitter）" },
"Twitch": { en: "Twitch", ja: "Twitch" },
"YouTube": { en: "YouTube", ja: "YouTube" },
};

 // <-- SUBSTITUA POR: const I18N = { ... };

const DL_ITEMS = [
  { 
    id: 1, 
    title: "Rolagem de Dados", 
    description: "Role os dados com base no sistema PE.",
    icon: "dice"
  },
  { 
    id: 2, 
    title: "Automatização", 
    description: "Cálculo automático para manter o ritmo da mesa, leitura integrada para tipos de sucessos e falhas.",
    icon: "bolt"
  },
  { 
    id: 3, 
    title: "Prateleira de Dados", 
    description: "Variedade, com dados D2 até o D100, para atender qualquer situação.",
    icon: "stack"
  },
  { 
    id: 4, 
    title: "Histórico", 
    description: "Rastreie sua última jogada, com informações do personagem, origem, cálculo e resultado.",
    icon: "clock"
  },
  { 
    id: 5, 
    title: "Fichas", 
    description: "Tenha acesso à sua Ficha enquanto joga, facilitando a consulta de valores e alterações.",
    icon: "user"
  },
];


export default function App() {

  const dlCarouselRef = useRef(null);
const [dlCarouselW, setDlCarouselW] = useState(420);

useLayoutEffect(() => {
  const el = dlCarouselRef.current;
  if (!el) return;

  const ro = new ResizeObserver(() => {
    const w = el.clientWidth || 0;
    // ajusta um "respiro" pro padding/borda do seu layout
    const next = Math.max(280, Math.floor(w));
    setDlCarouselW(next);
  });

  ro.observe(el);
  return () => ro.disconnect();
}, []);
 
  useEffect(() => {
    // React StrictMode roda useEffect 2x em dev. Aqui tem cleanup completo pra não duplicar eventos.
    const cleanups = [];
    const rafIds = [];
    const intervals = [];
    const timeouts = [];
    const observers = [];

    const on = (el, ev, fn, opts) => {
      if (!el) return;
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn, opts));
    };

    const setI = (fn, ms) => {
      const id = setInterval(fn, ms);
      intervals.push(id);
      return id;
    };

    const setT = (fn, ms) => {
      const id = setTimeout(fn, ms);
      timeouts.push(id);
      return id;
    };

    // =========================
    // CLOCK (BR time)
    // =========================
    const clockEl = document.getElementById("clock");
    function tick() {
      if (!clockEl) return;
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      clockEl.textContent = `${hh}:${mm} • BR`;
    }
    tick();
    setI(tick, 1000 * 20);

    // =========================
    // SCROLL PROGRESS
    // =========================
    const progress = document.getElementById("progress");
    function onScroll() {
      if (!progress) return;
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const p = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
      progress.style.width = (p * 100).toFixed(2) + "%";
    }
    on(window, "scroll", onScroll, { passive: true });
    onScroll();

    // =========================
    // REVEAL ON VIEW
    // =========================
    const revealEls = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => io.observe(el));
    observers.push(io);

    // =========================
    // MENU OVERLAY
    // =========================
    const overlay = document.getElementById("overlay");
    const openMenu = document.getElementById("openMenu");
    const closeMenu = document.getElementById("closeMenu");

    function showMenu() {
      if (!overlay) return;
      overlay.classList.add("show");
      overlay.setAttribute("aria-hidden", "false");
    }
    function hideMenu() {
      if (!overlay) return;
      overlay.classList.remove("show");
      overlay.setAttribute("aria-hidden", "true");
    }

    on(openMenu, "click", showMenu);
    on(closeMenu, "click", hideMenu);

    on(overlay, "click", (e) => {
      if (e.target === overlay) hideMenu();
    });

    document.querySelectorAll("[data-close]").forEach((a) => {
      on(a, "click", hideMenu);
    });

    on(window, "keydown", (e) => {
      if (e.key === "Escape") hideMenu();
    });

    // Smooth anchor scroll
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      on(a, "click", (e) => {
        const id = a.getAttribute("href");
        if (!id || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // =========================
    // TILT EFFECT
    // =========================
    function attachTilt(el) {
      if (!el) return () => {};
      let rect = null;
      const max = 9;

      function move(ev) {
        rect = rect || el.getBoundingClientRect();
        const x = (ev.clientX - rect.left) / rect.width;
        const y = (ev.clientY - rect.top) / rect.height;
        const rx = (y - 0.5) * -2 * max;
        const ry = (x - 0.5) * 2 * max;
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-1px)`;
      }
      function leave() {
        rect = null;
        el.style.transform = `rotateX(0deg) rotateY(0deg) translateY(0px)`;
      }

      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);

      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    }

    const tiltCard = document.getElementById("tiltCard");
    const tiltClean1 = attachTilt(tiltCard);
    cleanups.push(tiltClean1);

    document.querySelectorAll("[data-tilt]").forEach((el) => {
      const c = attachTilt(el);
      cleanups.push(c);
    });

    // =========================
    // TOAST
    // =========================
    let toastEl = null;
    let toastTimer = null;

    function flashToast(text) {
      if (!toastEl) {
        toastEl = document.createElement("div");
        toastEl.style.position = "fixed";
        toastEl.style.left = "18px";
        toastEl.style.bottom = "18px";
        toastEl.style.zIndex = "120";
        toastEl.style.padding = "12px 14px";
        toastEl.style.borderRadius = "14px";
        toastEl.style.border = "1px solid rgba(255,255,255,.18)";
        toastEl.style.background = "rgba(10,8,18,.72)";
        toastEl.style.backdropFilter = "blur(10px)";
        toastEl.style.boxShadow = "0 18px 60px rgba(0,0,0,.45)";
        toastEl.style.fontFamily = "var(--mono)";
        toastEl.style.fontSize = "12px";
        toastEl.style.letterSpacing = ".12em";
        toastEl.style.textTransform = "uppercase";
        toastEl.style.opacity = "0";
        toastEl.style.transform = "translateY(8px)";
        toastEl.style.transition = "opacity .22s ease, transform .22s ease";
        document.body.appendChild(toastEl);

        cleanups.push(() => {
          if (toastEl && toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
          toastEl = null;
        });
      }

      toastEl.textContent = text;
      toastEl.style.opacity = "1";
      toastEl.style.transform = "translateY(0px)";

      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        if (!toastEl) return;
        toastEl.style.opacity = "0";
        toastEl.style.transform = "translateY(8px)";
      }, 1400);
    }

    // =========================
    // I18N (DOM translator igual ao teu)
    // =========================
    let currentLang = localStorage.getItem("pe_lang") || "pt-BR";

    function normalize(s) {
      return (s || "").replace(/\s+/g, " ").trim();
    }

    function t(ptText) {
      if (!I18N || typeof I18N !== "object") return ptText;
      if (currentLang === "pt-BR") return ptText;

      const key = normalize(ptText);
      const entry = I18N[key];
      if (!entry) return ptText;

      if (currentLang === "en") return entry.en || ptText;
      if (currentLang === "ja") return entry.ja || ptText;
      return ptText;
    }

    const textNodes = [];
    function collectTextNodes(root) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
          const trimmed = normalize(node.nodeValue);
          if (!trimmed) return NodeFilter.FILTER_REJECT;
          if (
            node.parentElement &&
            (node.parentElement.closest("script") || node.parentElement.closest("style"))
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let n;
      while ((n = walker.nextNode())) {
        textNodes.push({ node: n, original: n.nodeValue });
      }
    }

    const attrTargets = [];
    const ATTRS = ["title", "aria-label", "alt"];
    function collectAttrs() {
      const all = document.querySelectorAll("*");
      all.forEach((el) => {
        ATTRS.forEach((attr) => {
          if (el.hasAttribute(attr)) {
            attrTargets.push({ el, attr, original: el.getAttribute(attr) || "" });
          }
        });
      });

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        attrTargets.push({
          el: metaDesc,
          attr: "content",
          original: metaDesc.getAttribute("content") || "",
        });
      }

      attrTargets.push({ el: document, attr: "__doc_title__", original: document.title || "" });
    }

    function applyLang(lang) {
      currentLang = lang;
      localStorage.setItem("pe_lang", lang);
      document.documentElement.setAttribute("lang", lang);

      for (const item of textNodes) {
        const original = item.original;
        const trimmed = normalize(original);
        const translatedFull = t(trimmed);

        let out = original;

        if (translatedFull !== trimmed) {
          const lead = original.match(/^\s*/)?.[0] || "";
          const trail = original.match(/\s*$/)?.[0] || "";
          out = lead + translatedFull + trail;
        } else {
          if (lang !== "pt-BR" && I18N) {
            for (const k of Object.keys(I18N)) {
              if (out.includes(k)) {
                out = out.split(k).join(t(k));
              }
            }
          }
        }
        item.node.nodeValue = out;
      }

      for (const a of attrTargets) {
        if (a.attr === "__doc_title__") {
          document.title = t(a.original);
          continue;
        }
        const val = a.original || "";
        const trimmed = normalize(val);
        const translatedFull = t(trimmed);

        let out = val;
        if (translatedFull !== trimmed) {
          out = translatedFull;
        } else if (lang !== "pt-BR" && I18N) {
          for (const k of Object.keys(I18N)) {
            if (out.includes(k)) {
              out = out.split(k).join(t(k));
            }
          }
        }
        a.el.setAttribute(a.attr, out);
      }

      // label via CSS var (se existir no seu CSS)
      document.documentElement.style.setProperty("--modelLabel", `"${t("MODEL • Concept Art")}"`);

      // garante data-text do glitch
      document.querySelectorAll(".glitch").forEach((el) => {
        const visible = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (visible) el.setAttribute("data-text", visible);
      });

      // ajustes pro japonês (igual o teu)
      const upperEls = document.querySelectorAll(
        ".pill,.btn,.drawerLink,.tag,.kicker,.li,.name,.langMenu button"
      );
      if (lang === "ja") {
        upperEls.forEach((el) => {
          el.style.textTransform = "none";
          el.style.letterSpacing = ".06em";
        });
      } else {
        upperEls.forEach((el) => {
          el.style.textTransform = "";
          el.style.letterSpacing = "";
        });
      }
    }

    collectTextNodes(document.body);
    collectAttrs();

    // =========================
    // LANGUAGE DROPDOWN
    // =========================
    const langBtn = document.getElementById("langBtn");
    const langMenu = document.getElementById("langMenu");

    function openLang() {
      if (!langMenu) return;
      langMenu.classList.add("show");
      langMenu.setAttribute("aria-hidden", "false");
    }
    function closeLang() {
      if (!langMenu) return;
      langMenu.classList.remove("show");
      langMenu.setAttribute("aria-hidden", "true");
    }

    on(langBtn, "click", (e) => {
      e.stopPropagation();
      if (!langMenu) return;
      if (langMenu.classList.contains("show")) closeLang();
      else openLang();
    });

    on(langMenu, "click", (e) => {
      const btn = e.target.closest("button[data-lang]");
      if (!btn) return;
      applyLang(btn.getAttribute("data-lang"));
      closeLang();
    });

    on(window, "click", (e) => {
      if (!langMenu || !langBtn) return;
      if (!langMenu.contains(e.target) && e.target !== langBtn) closeLang();
    });

    on(window, "keydown", (e) => {
      if (e.key === "Escape") closeLang();
    });

    // =========================
    // "INTERFERÊNCIA"
    // =========================
    const pingBtn = document.getElementById("pingBtn");
    on(pingBtn, "click", () => {
      document.body.style.transition = "filter .15s ease";
      document.body.style.filter = "contrast(1.15) saturate(1.05)";
      setT(() => {
        document.body.style.filter = "";
      }, 180);

      const n = 10;
      let i = 0;
      const tmr = setI(() => {
        i++;
        const dx = (Math.random() - 0.5) * 6;
        const dy = (Math.random() - 0.5) * 6;
        document.body.style.transform = `translate(${dx}px, ${dy}px)`;
        if (i >= n) {
          clearInterval(tmr);
          document.body.style.transform = "";
        }
      }, 24);
    });

    // =========================
    // COPY HELPERS
    // =========================
    const invite = "https://discord.gg/ncnqwUVxrm";
    const copyInviteBtn = document.getElementById("copyInvite");
    on(copyInviteBtn, "click", async () => {
      try {
        await navigator.clipboard.writeText(invite);
        flashToast(t("Copiado para a área de transferência. Compartilhe!"));
      } catch (e) {
        flashToast(t("Não consegui copiar???"));
      }
    });

    const copyEmailBtn = document.getElementById("copyEmail");
    on(copyEmailBtn, "click", async () => {
      const email = "lopszcontato@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        flashToast(t("Copiado para a área de transferência."));
      } catch (e) {
        flashToast(t("Não consegui copiar???"));
      }
    });

    // =========================
    // CURSOR ORB (smooth + shrink near clickable)
    // =========================
    (function () {
      const orb = document.getElementById("cursorOrb");
      if (!orb) return;

      let mx = window.innerWidth / 2;
      let my = window.innerHeight / 2;
      let x = mx,
        y = my;

      let scale = 1;
      let targetScale = 1;

      const easePos = 0.16;
      const easeScale = 0.22;

      const clickableSelector = `
        a[href],
        button,
        [role="button"],
        input,
        select,
        textarea,
        summary,
        [onclick],
        .pill,
        .btn,
        .dlBtnBig,
        .link,
        .drawerLink,
        .hamburger,
        .closeX
      `;

      function visible(el) {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }

      function distanceToNearest(px, py) {
        const els = document.querySelectorAll(clickableSelector);
        let min = Infinity;

        els.forEach((el) => {
          if (!visible(el)) return;
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dx = px - cx;
          const dy = py - cy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < min) min = d;
        });

        return min;
      }

      const mm = (e) => {
        mx = e.clientX;
        my = e.clientY;
        orb.style.opacity = "1";
      };
      const ml = () => {
        orb.style.opacity = "0";
      };

      window.addEventListener("mousemove", mm, { passive: true });
      window.addEventListener("mouseleave", ml);

      cleanups.push(() => window.removeEventListener("mousemove", mm));
      cleanups.push(() => window.removeEventListener("mouseleave", ml));

      function loop() {
        x += (mx - x) * easePos;
        y += (my - y) * easePos;

        const d = distanceToNearest(mx, my);

        const influenceRadius = 120;
        const tt = Math.max(0, Math.min(1, 1 - d / influenceRadius));

        targetScale = 1 - tt * 0.55;
        scale += (targetScale - scale) * easeScale;

        orb.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale.toFixed(
          3
        )})`;

        const id = requestAnimationFrame(loop);
        rafIds.push(id);
      }

      loop();
    })();

    // =========================
    // APPLY SAVED LANG ON LOAD
    // =========================
    applyLang(currentLang);

    return () => {
      cleanups.forEach((fn) => {
        try {
          fn();
        } catch {}
      });
      intervals.forEach((id) => clearInterval(id));
      timeouts.forEach((id) => clearTimeout(id));
      rafIds.forEach((id) => cancelAnimationFrame(id));
      observers.forEach((o) => {
        try {
          o.disconnect();
        } catch {}
      });
    };
  }, []);

  return (
    <>
      <div className="noise" />

      {/* Cursor custom */}
      <div id="cursorOrb" aria-hidden="true" />

      {/* HUD */}
      <header className="hud">
        <div className="left">
          <div className="tag">
            <span>PARADOXO EPIFÂNICO</span>
            <span className="small" id="clock">
              --:-- • BR
            </span>
          </div>
        </div>

        <div className="center">
          <img
            className="centerLogo"
            src="img/isologo.png"
            alt="Paradoxo Epifânico (Isologo)"
          />
        </div>

        <div className="right">
          <a className="pill" href="#comunidade">
            ENTRAR NA COMUNIDADE
          </a>

          <div className="menuBtn">
            {/* Botão Idioma (globo minimalista) */}
            <button
              className="iconBtn"
              id="langBtn"
              type="button"
              aria-label="Idioma"
              title="Idioma"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M3 12h18"></path>
                <path d="M12 3a14 14 0 0 1 0 18"></path>
                <path d="M12 3a14 14 0 0 0 0 18"></path>
              </svg>
            </button>

            <div className="hamburger" id="openMenu" aria-label="Abrir menu" title="Menu">
              <span />
            </div>
          </div>

          {/* Dropdown de Idioma */}
          <div className="langMenu" id="langMenu" aria-hidden="true">
            <button type="button" data-lang="pt-BR">
              Português (Brasil)
            </button>
            <button type="button" data-lang="en">
              English
            </button>
            <button type="button" data-lang="ja">
              日本語
            </button>
          </div>
        </div>
      </header>

      <div className="progressWrap" aria-hidden="true">
        <div className="progress" id="progress" />
      </div>

      {/* MENU OVERLAY */}
      <div className="overlay" id="overlay" aria-hidden="true">
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawerHead">
            <span>MENU</span>
            <div className="closeX" id="closeMenu" aria-label="Fechar menu" title="Fechar">
              <i />
            </div>
          </div>
          <div className="drawerList">
            <a className="drawerLink" href="#inicio" data-close="">
              <span>INÍCIO</span>
              <span>↘</span>
            </a>
            <a className="drawerLink" href="#universo" data-close="">
              <span>UNIVERSO</span>
              <span>↘</span>
            </a>
            <a className="drawerLink" href="#experiencias" data-close="">
              <span>EXPERIÊNCIAS</span>
              <span>↘</span>
            </a>
            <a className="drawerLink" href="#downloads" data-close="">
              <span>DOWNLOADS</span>
              <span>↘</span>
            </a>
            <a className="drawerLink" href="#comunidade" data-close="">
              <span>COMUNIDADE</span>
              <span>↘</span>
            </a>
            <a className="drawerLink" href="#contato" data-close="">
              <span>CONTATO</span>
              <span>↘</span>
            </a>
          </div>
        </div>
      </div>

      <main>
      
{/* HERO */}
<section className="section heroFx heroIntroMode" id="inicio">
  {/* FUNDO ANIMADO */}
  <div className="heroFxBg" aria-hidden="true">
    <ColorBends
      colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
      rotation={0}
      speed={0.2}
      scale={1}
      frequency={1}
      warpStrength={1}
      mouseInfluence={2}
      parallax={0.5}
      noise={0.2}
      transparent
      autoRotate={0}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
    />
    <div className="heroFxFade" />
  </div>

  {/* CONTEÚDO CENTRALIZADO */}
  <div className="heroIntroWrap">
    <div className="heroPillNew">Forje o seu Destino</div>

    <h1 className="heroTitleNew">Paradoxo Epifânico</h1>
    
    <p className="heroDescNew">
  Um RPG indie narrativo de horror psicológico e ficção apocalíptica
</p>


    <div className="heroButtonsNew">
      <a className="heroBtnNew heroBtnPrimaryNew" href="#universo">
        Entre no Universo
      </a>

      <a className="heroBtnNew heroBtnGlassNew" href="#comunidade">
        Comunidade
      </a>
    </div>

    <div className="heroScrollNew" aria-hidden="true">
      <span className="heroScrollLabel">SCROLL</span>
      <span className="heroScrollBox">
        <span className="heroScrollChev" />
      </span>
    </div>
  </div>
</section>


        {/* UNIVERSO / HISTÓRIA */}
        <section className="section" id="universo">
          <div className="container twoCol">
            <div className="panel reveal">
              <div className="panelInner">
                <h2 className="h2">Conheça Nosso Universo</h2>
                <p className="p">
                  Em 2026, uma colisão misteriosa no Ártico trouxe o fim da civilização e o surgimento dos
                  Kiev, monstruosidades grotescas que caçam o que restou da humanidade. Sob céus cinzentos,
                  o mundo fragmentou-se em territórios brutais regidos pela lei do mais forte e por um
                  sistema de Ranking de combate. A última esperança reside na Organização Resiliência, que
                  reúne um grupo de elite para uma missão suicida: localizar a nave invasora, desvendar a
                  biologia das criaturas e impedir a extinção total da raça humana antes que o silêncio
                  eterno prevaleça.
                </p>

                <div className="sep" />

                <div
                  className="panel"
                  style={{
                    boxShadow: "none",
                    borderRadius: 16,
                    background: "rgba(10,8,18,.45)",
                    border: "1px solid rgba(255,255,255,.14)",
                  }}
                >
                  <div className="panelInner" style={{ padding: 14 }}>
                    <div className="kicker" style={{ marginBottom: 6 }}>
                      <span className="dot" />
                      <span>EM BREVE</span>
                    </div>
                    <p className="p" style={{ margin: 0 }}>
                      Estamos produzindo um livro com uma história única e exclusiva desse universo, e mais
                      pra frente, uma HQ, ilustrando a história das sessões do RPG. Sua contribuição
                      viabiliza a produção e o lançamento desse material.
                    </p>
                  </div>
                </div>

                <div className="ctaRow" style={{ marginTop: 14 }}>
                  <a
                    className="btn primary"
                    href="https://www.catarse.me/pt/users/2290701"
                    target="_blank"
                    rel="noopener"
                  >
                    QUERO APOIAR O PROJETO <span className="arrow" />
                  </a>
                </div>
              </div>
            </div>

            <div className="panel figureCard reveal" id="tiltCard">
              <div className="figureTop">
                <span>PROTO • VISUAL</span>
                <span className="mini">EQUIPE D</span>
              </div>
              <div className="figureStage">
                <div className="dummy3d" id="dummy3d" aria-label="Placeholder de imagem" />
              </div>
              <div className="figureBottom">
                <span>25.04.26</span>
                <span className="mini">OP-A1</span>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIÊNCIAS */}
        <section className="section" id="experiencias">
          <div className="container">
            <div className="panel reveal">
              <div className="panelInner">
                <h2 className="h2">Experiência Completa</h2>
                <p className="p">
                  Você pode consumir nossa história assistindo ou lendo, jogar sua história com o nosso
                  sistema, e assim viver na nossa comunidade. Estamos sempre lançando atualizações e
                  conteúdos, como se fosse um sinal interceptado.
                </p>

                <div className="sep" />

                <div className="cards">
                  <div className="card" data-tilt="">
                    <div className="cardHead">
                      <span>PATCH NOTES</span>
                      <span className="badge">X / Lore</span>
                    </div>
                    <div className="bar">
                      <i />
                    </div>
                    <div className="cardBody">
                      Capítulos curtos, relatórios, opiniões e teorias. Você pode ficar por dentro de cada
                      atualização sobre o livro, de sua produção até a venda oficial.
                    </div>
                  </div>

                  <div className="card" data-tilt="">
                    <div className="cardHead">
                      <span>JOGO</span>
                      <span className="badge">Instagram / Sistemas</span>
                    </div>
                    <div className="bar">
                      <i />
                    </div>
                    <div className="cardBody">
                      Novas mecânicas que favorecem o estilo de jogo do RPG, histórias, personagens são
                      postados frequentemente.
                    </div>
                  </div>

                  <div className="card" data-tilt="">
                    <div className="cardHead">
                      <span>SESSÕES</span>
                      <span className="badge">Youtube / Episódios</span>
                    </div>
                    <div className="bar">
                      <i />
                    </div>
                    <div className="cardBody">
                      Acompanhe nossas sessões e fique por dentro de cada detalhe da história sendo formada
                      em cada episódio.
                    </div>
                  </div>

                  <div className="card" data-tilt="">
                    <div className="cardHead">
                      <span>COMUNIDADE</span>
                      <span className="badge">Discord / Conteúdo</span>
                    </div>
                    <div className="bar">
                      <i />
                    </div>
                    <div className="cardBody">
                      Jogadores veteranos e iniciantes no mesmo lugar. Troca de documentos. fichas, lore,
                      teorias e mesas. Tudo em um só lugar!
                    </div>
                  </div>
                </div>

                <div className="ctaRow" style={{ marginTop: 14 }}>
                  <a className="btn primary" href="#comunidade">
                    QUERO ENTRAR <span className="arrow" />
                  </a>
                  <button className="btn" id="pingBtn" type="button">
                    GERAR INTERFERÊNCIA <span className="arrow" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DOWNLOADS */}
        <section className="section" id="downloads">
          <div className="container dlGrid">
            <div className="panel reveal">
              <div className="panelInner">
                <h2 className="h2">Download de Materiais</h2>
                <p className="p">
                  Agilize suas sessões de RPG com o nosso aplicativo oficial de rolagem de dados.
                  Desenvolvido especificamente para as mecânicas do sistema Paradoxo Epifânico, esse
                  aplicativo garante cálculos automatizados, rápidos e precisos.
                </p>

                <div className="sep" />

                <p className="p" style={{ marginBottom: 10 }}>
                  O sistema conta com uma interface super simples, com:
                </p>
                <div
  ref={dlCarouselRef}
  style={{ marginTop: 10, width: "100%", display: "flex", justifyContent: "flex-start" }}
>
  <Carousel
    items={DL_ITEMS}
    baseWidth={dlCarouselW}
    autoplay
    autoplayDelay={2000}
    pauseOnHover
    loop
  />
</div>


              </div>
            </div>

            <div className="panel reveal">
              <div className="panelInner">
                <div className="kicker">
                  <span className="dot" />
                  <span>SISTEMA OFICIAL</span>
                </div>

                <h2 className="h2" style={{ marginTop: 10 }}>
                  Baixar agora
                </h2>
                <p className="p">Escolha a sua plataforma:</p>

                <div className="sep" />

                {/* Badges estilo “store” */}
<div className="dlBadges" role="list" aria-label="Downloads">
  <a
    className="dlBadge"
    role="listitem"
    href="COLOQUE_AQUI_O_LINK_DO_WINDOWS"
    target="_blank"
    rel="noopener"
    aria-label="Download for Windows"
    title="Download for Windows"
  >
    <span className="dlBadgeIcon" aria-hidden="true">
      {/* Windows */}
      <svg viewBox="0 0 24 24">
        <path d="M3.005 12 3 6.408l6.8-.923v6.517H3.005ZM11 5.32 19.997 4v8H11V5.32ZM20.067 13l-.069 8-9.065-1.275L11 13h9.067ZM9.8 19.58l-6.795-.931V13H9.8v6.58Z" />
      </svg>
    </span>
    <span className="dlBadgeText">
      <span className="dlBadgeTop">Download for</span>
      <span className="dlBadgeBottom">Windows</span>
    </span>
  </a>

  <a
    className="dlBadge"
    role="listitem"
    href="COLOQUE_AQUI_O_LINK_DO_ANDROID"
    target="_blank"
    rel="noopener"
    aria-label="Get it on Android"
    title="Get it on Android"
  >
    <span className="dlBadgeIcon" aria-hidden="true">
      {/* Android */}
      <svg viewBox="0 0 512 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="M120.606,169h270.788v220.663c0,13.109-10.628,23.737-23.721,23.737h-27.123v67.203
  c0,17.066-13.612,30.897-30.415,30.897c-16.846,0-30.438-13.831-30.438-30.897v-67.203h-47.371v67.203
  c0,17.066-13.639,30.897-30.441,30.897c-16.799,0-30.437-13.831-30.437-30.897v-67.203h-27.099
  c-13.096,0-23.744-10.628-23.744-23.737V169z M67.541,167.199c-16.974,0-30.723,13.963-30.723,31.2v121.937
  c0,17.217,13.749,31.204,30.723,31.204c16.977,0,30.723-13.987,30.723-31.204V198.399
  C98.264,181.162,84.518,167.199,67.541,167.199z M391.395,146.764H120.606c3.342-38.578,28.367-71.776,64.392-90.998
  l-25.746-37.804c-3.472-5.098-2.162-12.054,2.946-15.525c5.102-3.471,12.044-2.151,15.533,2.943l28.061,41.232
  c15.558-5.38,32.446-8.469,50.208-8.469c17.783,0,34.672,3.089,50.229,8.476L334.29,5.395
  c3.446-5.108,10.41-6.428,15.512-2.957c5.108,3.471,6.418,10.427,2.946,15.525l-25.725,37.804
  C363.047,74.977,388.055,108.175,391.395,146.764z M213.865,94.345c0-8.273-6.699-14.983-14.969-14.983
  c-8.291,0-14.99,6.71-14.99,14.983c0,8.269,6.721,14.976,14.99,14.976
  S213.865,102.614,213.865,94.345z M329.992,94.345c0-8.273-6.722-14.983-14.99-14.983
  c-8.291,0-14.97,6.71-14.97,14.983c0,8.269,6.679,14.976,14.97,14.976
  C323.271,109.321,329.992,102.614,329.992,94.345z M444.48,167.156
  c-16.956,0-30.744,13.984-30.744,31.222v121.98c0,17.238,13.788,31.226,30.744,31.226
  c16.978,0,30.701-13.987,30.701-31.226v-121.98
  C475.182,181.14,461.458,167.156,444.48,167.156z"/>
</svg>
    </span>
    <span className="dlBadgeText">
      <span className="dlBadgeTop">Get it on</span>
      <span className="dlBadgeBottom">Android</span>
    </span>
  </a>

  <a
    className="dlBadge"
    role="listitem"
    href="COLOQUE_AQUI_O_LINK_DO_MACOS"
    target="_blank"
    rel="noopener"
    aria-label="Download for macOS"
    title="Download for macOS"
  >
    <span className="dlBadgeIcon" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="M31,0H1A1,1,0,0,0,0,1V31a1,1,0,0,0,1,1H31a1,1,0,0,0,1-1V1A1,1,0,0,0,31,0ZM2,2H14.36C11.89,7.34,11,15.52,11,15.9a1,1,0,0,0,.25.77A1,1,0,0,0,12,17h4.89a29.9,29.9,0,0,0,.25,7c-.37,0-.75.05-1.14.05A14.07,14.07,0,0,1,5.78,19.38a1,1,0,0,0-1.4-.16,1,1,0,0,0-.16,1.41A15.87,15.87,0,0,0,16,26c.53,0,1.05,0,1.55-.08A18.35,18.35,0,0,0,19.07,30H2ZM30,30H21.39a15.57,15.57,0,0,1-1.86-4.42,15.91,15.91,0,0,0,8.25-4.95,1,1,0,1,0-1.56-1.25,14.13,14.13,0,0,1-7.09,4.24A27.91,27.91,0,0,1,19,16.15,1,1,0,0,0,18,15H13.13c.34-2.59,1.36-9.12,3.46-13H30Z"/>
  <path d="M8,13a1,1,0,0,0,1-1V9A1,1,0,0,0,7,9v3A1,1,0,0,0,8,13Z"/>
  <path d="M24,13a1,1,0,0,0,1-1V9a1,1,0,0,0-2,0v3A1,1,0,0,0,24,13Z"/>
</svg>
    </span>
    <span className="dlBadgeText">
      <span className="dlBadgeTop">Download for</span>
      <span className="dlBadgeBottom">macOS</span>
    </span>
  </a>

  <a
    className="dlBadge"
    role="listitem"
    href="COLOQUE_AQUI_O_LINK_DO_LINUX"
    target="_blank"
    rel="noopener"
    aria-label="Download for Linux"
    title="Download for Linux"
  >
    <span className="dlBadgeIcon" aria-hidden="true">
  <svg viewBox="0 0 512 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <g>
    <path d="M243.542,447.214c0,0-60.014-1.512-68.732-0.883c-8.718,0.63-12.238,12.58,1.048,14.536
    c13.295,1.966,15.48,12.03,2.507,14.431c-12.981,2.394-11.575,15.951,2.796,12.151
    c16.004-4.236,18.834,3.765,11.863,8.71c-9.784,6.927-2.892,20.668,6.857,14.117
    c9.758-6.552,44.84-29.893,55.724-37.634C264.167,466.545,264.001,447.196,243.542,447.214z"/>

    <path d="M419.403,398.46c-15.069-7.53-25.425-18.834-42.372-42.385
    c-15.41-21.402-25.421-59.315-42.376-129.95
    c-14.632-60.992-46.841-113.571-46.141-131.83
    c1.886-48.962-25.473-92.151-67.797-94.16
    c-59.332-2.83-64.032,39.537-86.64,45.198
    c-22.599,5.644-53.671,28.251-53.671,39.546
    s20.04-9.094,42.376-5.652
    c10.422,1.608,21.76,6.185,32.007,14.676
    c10.422-2.568,18.424-11.645,11.313-24.093
    c-7.539-13.173,16.476-46.613,42.84-37.196
    c30.618,10.937,30.609,44.726,9.888,63.569
    c-18.772,17.06-35.256,19.944-47.32,17.357
    c15.846,26.05,17.724,69.632-8.36,139.184
    C106.009,405.073,234.16,427.27,267.531,429.428
    c7.11,0.463,9.653-4.953,6.979-13.033
    c-6.7-20.258-18.144-59.49-16.126-85.74
    c45.198,107.352,136.24,98.267,159.132,87.583
    C431.641,411.642,439.617,408.568,419.403,398.46z"/>

    <path d="M205.997,63.224c0-4.874-3.95-8.823-8.824-8.823
    c-4.883,0-8.832,3.948-8.832,8.823
    s3.948,8.823,8.832,8.823
    C202.048,72.046,205.997,68.098,205.997,63.224z"/>
  </g>
</svg>
</span>

    <span className="dlBadgeText">
      <span className="dlBadgeTop">Download for</span>
      <span className="dlBadgeBottom">Linux</span>
    </span>
  </a>
</div>
                <div className="dlMeta">
                  Versão mais recente disponível: <b style={{ color: "var(--ink)" }}>2.0.0v</b>
                  <br />
                </div>
              </div>
            </div>
          </div>
        </section>

{/* COMUNIDADE */}
<section className="section" id="comunidade">
  <div className="container">
    <div className="panel reveal communityPanel">
      <div className="panelInner">
        <h2 className="h2">Comunidade</h2>

        <p className="p">
          Aqui é onde o projeto respira: anúncios, bastidores, conteúdos, playtests e gente criando e
          discutindo teorias de toda a lore.
        </p>

        <div className="sep" />

        <div className="communityLinks" role="list">
          {/* DISCORD */}
          <a
            className="socialCard"
            data-tilt=""
            role="listitem"
            target="_blank"
            rel="noopener"
            href="https://discord.gg/ncnqwUVxrm"
          >
            <span className="icoBig icoDiscord" aria-hidden="true">
  <svg viewBox="0 0 512 512" aria-hidden="true">
  <path d="m386 137c-24-11-49.5-19-76.3-23.7c-.5 0-1 0-1.2.6c-3.3 5.9-7 13.5-9.5 19.5c-29-4.3-57.5-4.3-85.7 0c-2.6-6.2-6.3-13.7-10-19.5c-.3-.4-.7-.7-1.2-.6c-23 4.6-52.4 13-76 23.7c-.2 0-.4.2-.5.4c-49 73-62 143-55 213c0 .3.2.7.5 1c32 23.6 63 38 93.6 47.3c.5 0 1 0 1.3-.4c7.2-9.8 13.6-20.2 19.2-31.2c.3-.6 0-1.4-.7-1.6c-10-4-20-8.6-29.3-14c-.7-.4-.8-1.5 0-2c2-1.5 4-3 5.8-4.5c.3-.3.8-.3 1.2-.2c61.4 28 128 28 188 0c.4-.2.9-.1 1.2.1c1.9 1.6 3.8 3.1 5.8 4.6c.7.5.6 1.6 0 2c-9.3 5.5-19 10-29.3 14c-.7.3-1 1-.6 1.7c5.6 11 12.1 21.3 19 31c.3.4.8.6 1.3.4c30.6-9.5 61.7-23.8 93.8-47.3c.3-.2.5-.5.5-1c7.8-80.9-13.1-151-55.4-213c0-.2-.3-.4-.5-.4Zm-192 171c-19 0-34-17-34-38c0-21 15-38 34-38c19 0 34 17 34 38c0 21-15 38-34 38zm125 0c-19 0-34-17-34-38c0-21 15-38 34-38c19 0 34 17 34 38c0 21-15 38-34 38z"/>
</svg>
            </span>

            <div className="l">
              <p className="name">Discord</p>
              <p className="desc">Servidor • Mesas • Anúncios • Teorias</p>
            </div>

            <span className="go" aria-hidden="true" />
          </a>

          {/* INSTAGRAM */}
          <a
            className="socialCard"
            data-tilt=""
            role="listitem"
            target="_blank"
            rel="noopener"
            href="https://www.instagram.com/paradoxoepifanico"
          >
            <span className="icoBig icoInsta" aria-hidden="true">
  <svg viewBox="0 0 32 32" aria-hidden="true">
  <path d="M20.445 5h-8.891A6.559 6.559 0 0 0 5 11.554v8.891A6.559 6.559 0 0 0 11.554 27h8.891a6.56 6.56 0 0 0 6.554-6.555v-8.891A6.557 6.557 0 0 0 20.445 5zm4.342 15.445a4.343 4.343 0 0 1-4.342 4.342h-8.891a4.341 4.341 0 0 1-4.341-4.342v-8.891a4.34 4.34 0 0 1 4.341-4.341h8.891a4.342 4.342 0 0 1 4.341 4.341l.001 8.891z"/>
  <path d="M16 10.312c-3.138 0-5.688 2.551-5.688 5.688s2.551 5.688 5.688 5.688 5.688-2.551 5.688-5.688-2.55-5.688-5.688-5.688zm0 9.163a3.475 3.475 0 1 1-.001-6.95 3.475 3.475 0 0 1 .001 6.95zM21.7 8.991a1.363 1.363 0 1 1-1.364 1.364c0-.752.51-1.364 1.364-1.364z"/>
</svg>
        </span>

            <div className="l">
              <p className="name">Instagram</p>
              <p className="desc">Reels • Artes • Lore</p>
            </div>

            <span className="go" aria-hidden="true" />
          </a>

          {/* X */}
          <a
            className="socialCard"
            data-tilt=""
            role="listitem"
            target="_blank"
            rel="noopener"
            href="https://x.com/devlopsz"
          >
            <span className="icoBig" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M18.7 2H21l-6.9 7.9L22 22h-6.6l-5.2-6.7L4.3 22H2l7.4-8.6L2 2h6.7l4.7 6.1L18.7 2Zm-1.1 18h1.3L7.9 4H6.5l11.1 16Z" />
              </svg>
            </span>

            <div className="l">
              <p className="name">X (Twitter)</p>
              <p className="desc">Notas rápidas • Feedback • Anúncios</p>
            </div>

            <span className="go" aria-hidden="true" />
          </a>

          {/* TWITCH */}
          <a
            className="socialCard"
            data-tilt=""
            role="listitem"
            target="_blank"
            rel="noopener"
            href="https://www.twitch.tv/devlopsz"
          >
            <span className="icoBig" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 3h18v12l-5 5h-5l-2 2H7v-2H4V3Zm2 2v13h3v2.2L11.2 18H16l4-4V5H6Zm5 3h2v6h-2V8Zm5 0h2v6h-2V8Z" />
              </svg>
            </span>

            <div className="l">
              <p className="name">Twitch</p>
              <p className="desc">Lives • Sessões • Extras</p>
            </div>

            <span className="go" aria-hidden="true" />
          </a>

          {/* YOUTUBE */}
          <a
            className="socialCard"
            data-tilt=""
            role="listitem"
            target="_blank"
            rel="noopener"
            href="https://www.youtube.com/zspol"
          >
            <span className="icoBig" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5A3 3 0 0 0 2.4 7.2 31.5 31.5 0 0 0 2 12a31.5 31.5 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 22 12a31.5 31.5 0 0 0-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
              </svg>
            </span>

            <div className="l">
              <p className="name">YouTube</p>
              <p className="desc">Episódios • Trailers • Shorts • Extras</p>
            </div>

            <span className="go" aria-hidden="true" />
          </a>

          <a
  className="socialCard"
  data-tilt
  target="_blank"
  rel="noopener"
  href="COLOQUE_AQUI_SEU_LINK_DO_SPOTIFY"
>
  <span className="icoBig" aria-hidden="true">
    <svg viewBox="0 0 24 24" aria-hidden="true">
  <path fillRule="evenodd" d="M19.0983701,10.6382791 C15.230178,8.34118115 8.85003755,8.12986439 5.15729493,9.25058527 C4.56433588,9.43062856 3.93727638,9.09580812 3.75758647,8.50284907 C3.57789655,7.90953664 3.91236362,7.28283051 4.50585273,7.10261054 C8.74455585,5.81598127 15.7909802,6.06440214 20.2440037,8.70780512 C20.7774195,9.02442687 20.9525156,9.71332656 20.6362472,10.2456822 C20.3198021,10.779098 19.6305491,10.9549008 19.0983701,10.6382791 M18.971686,14.0407262 C18.7004726,14.4810283 18.1246521,14.6190203 17.6848801,14.3486903 C14.4600027,12.3664473 9.54264764,11.792217 5.72728477,12.9503953 C5.23256328,13.0998719 4.70992535,12.8208843 4.55974204,12.3270462 C4.41061884,11.8323247 4.68978312,11.3107469 5.18362118,11.1602103 C9.5419409,9.83771368 14.9600247,10.4782013 18.6638986,12.7544503 C19.1036707,13.0253103 19.242016,13.6013075 18.971686,14.0407262 M17.5034233,17.308185 C17.2876894,17.6617342 16.827245,17.7725165 16.4749326,17.5571359 C13.6571403,15.8347984 10.1101639,15.4459119 5.93312425,16.4000177 C5.53063298,16.4922479 5.12937851,16.2399399 5.03767834,15.8376253 C4.94544812,15.4351341 5.19669597,15.0338796 5.60024736,14.9420027 C10.1712973,13.8970803 14.0923186,14.3467468 17.2551791,16.2796943 C17.6078449,16.4948982 17.7189805,16.9556959 17.5034233,17.308185 M12,0 C5.37267547,0 0,5.37249879 0,11.9998233 C0,18.6278546 5.37267547,24 12,24 C18.6275012,24 24,18.6278546 24,11.9998233 C24,5.37249879 18.6275012,0 12,0"/>
</svg>
  </span>
  <div className="l">
    <p className="name">Spotify</p>
    <p className="desc">Trilhas • Ambientação • Experiência sonora</p>
  </div>
</a>
        </div>
      </div>
    </div>
  </div>
</section>


        {/* CONTATO */}
        <section className="section" id="contato">
          <div className="container contactGrid">
            <div className="panel reveal">
              <div className="panelInner">
                <h2 className="h2">Entre em Contato</h2>
                <p className="p">
                  Para parcerias, arte, instrumentais, música, mesa, divulgação, convite de evento, spin-off. Só falar comigo!
                </p>

                <div className="ctaRow">
                  <a className="btn primary" href="mailto:lopszcontato@gmail.com">
                    ENVIAR E-MAIL <span className="arrow" />
                  </a>
                  <button className="btn" id="copyEmail" type="button">
                    COPIAR E-MAIL <span className="arrow" />
                  </button>
                </div>

                <div className="sep" />

                <div className="monoBlock">
                  <div>
                    <b>Nome:</b> Caio Alexandre
                  </div>
                  <div>
                    <b>Contato:</b> lopszcontato@gmail.com
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ minHeight: "70vh", padding: "56px 18px" }}>
          <div className="container">
            <div className="panel reveal">
              <div
                className="panelInner"
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ maxWidth: "70ch" }}>
                  <div className="kicker">
                    <span className="dot" />
                    <span>FIM • ???</span>
                  </div>
                  <p className="p" style={{ marginTop: 10 }}>
                    Você chegou! Isso não é “Fim”. É o momento em que tudo começa. Divirta-se!
                  </p>
                </div>
                <a className="btn primary" href="#inicio">
                  VOLTA PRO TOPO <span className="arrow" />
                </a>
              </div>
            </div>

            <div className="endLogoWrap">
              <img className="endLogo" src="img/logo.png" alt="Paradoxo Epifânico" />
            </div>
          </div>
        </section>
      </main>
      
<GradualBlur
  target="page"
  position="bottom"
  height="10rem"
  strength={2}
  divCount={5}
  curve="bezier"
  exponential
  opacity={1}
/>

    </>
  );
}
