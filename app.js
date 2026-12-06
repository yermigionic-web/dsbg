(function () {
  "use strict";

  const ORDER = ["index", "dossier", "guide", "beat"];
  const CUT_MS = [2600, 2400, 2800, 2500, 2700];

  const crewById = Object.fromEntries(DSBG.crews.map((crew) => [crew.id, crew]));
  const genreById = Object.fromEntries(DSBG.genres.map((genre) => [genre.id, genre]));
  const dancerById = {};
  DSBG.crews.forEach((crew) => {
    crew.dancers.forEach((dancer) => {
      dancerById[dancer.id] = dancer;
    });
  });

  const state = {
    page: "index",
    crew: DSBG.crews[0].id,
    genre: DSBG.genres[0].id,
    playingId: null,
    looping: false,
    booted: false
  };

  const audios = {};
  let timers = [];
  let lastFocus = null;
  let suppressClick = false;
  let pendingSeek = null;

  const app = document.getElementById("app");
  const trailer = document.getElementById("trailer");
  const track = document.getElementById("track");
  const pager = document.getElementById("pager");
  const modalRoot = document.getElementById("modal-root");
  const cuts = [...document.querySelectorAll(".cut")];
  const bars = [...document.querySelectorAll("#trailer-progress i")];

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function clearLater() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function onAccent(hex) {
    const n = parseInt(hex.slice(1), 16);
    const y = (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
    return y > 150 ? "#141414" : "#f5f5f5";
  }

  function setAccent(hex) {
    document.documentElement.style.setProperty("--accent", hex);
    document.documentElement.style.setProperty("--on-accent", onAccent(hex));
  }

  function accentStyle(hex) {
    return `--accent:${hex};--on-accent:${onAccent(hex)}`;
  }

  function genreColor(genre) {
    return crewById[genre.recommend[0].crewId].color;
  }

  function fmt(sec) {
    if (!Number.isFinite(sec)) return "–:––";
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  function youtubeId(value) {
    const raw = (value || "").trim();
    if (!raw || /^placeholder/i.test(raw)) return "";
    try {
      const url = new URL(raw);
      if (url.hostname.includes("youtu.be")) {
        return url.pathname.split("/").filter(Boolean)[0] || "";
      }
      if (url.searchParams.get("v")) return url.searchParams.get("v");
      const parts = url.pathname.split("/").filter(Boolean);
      const embed = parts.indexOf("embed");
      if (embed >= 0 && parts[embed + 1]) return parts[embed + 1];
      const shorts = parts.indexOf("shorts");
      if (shorts >= 0 && parts[shorts + 1]) return parts[shorts + 1];
    } catch (err) {
      /* plain id */
    }
    return /^[\w-]{6,}$/.test(raw) ? raw : "";
  }

  function profileLine(crew, genre) {
    return `[지원 크루: ${crew.name} / 주력 장르: ${genre.name}]`;
  }

  function relationCopy(genre) {
    return genre.relation === "near"
      ? "포즈·런웨이 결이 가장 가까운 크루"
      : "이 장르를 주력으로 두는 크루";
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  /* ---------- render ---------- */

  function renderIndex() {
    const dancers = DSBG.crews.reduce((n, crew) => n + crew.dancers.length, 0);
    const nations = new Set(DSBG.crews.map((crew) => crew.nation)).size;
    const names = DSBG.crews.flatMap((crew) =>
      crew.dancers.map((dancer) => ({ name: dancer.name, crew: crew.name, color: crew.color }))
    );
    const group = names.map((item) =>
      `<span><i style="--dot:${item.color}"></i>${esc(item.name)} · ${esc(item.crew)}</span>`
    ).join("");

    document.getElementById("page-index").innerHTML = `
      <div class="page-in">
        <header class="page-head">
          <p class="rundown">INDEX // SELECT A CHANNEL</p>
          <img class="hero-logo" src="./assets/logo/DSBG_main_logo.png" alt="DSBG Dance Summit Battleground" width="1610" height="596" draggable="false">
          <p class="tagline" lang="en">SHUT UP AND DANCE.</p>
          <p class="tagline-ko">글로벌 여성 스트릿 댄스 서바이벌</p>
        </header>
        <div class="stats">
          <div><strong>${pad(nations)}</strong><span>NATIONS</span></div>
          <div><strong>${pad(dancers)}</strong><span>DANCERS</span></div>
          <div><strong>01</strong><span>CROWN</span></div>
        </div>
        <div class="bento">
          <button type="button" class="program wide" data-page="dossier">
            <span class="bands">${DSBG.crews.map((crew) => `<i style="background:${crew.color}"></i>`).join("")}</span>
            <span class="no">02</span>
            <h3>CREW DOSSIER</h3>
            <p>6개 크루, 12명의 공식 스펙. 이름, 신체, 포지션, 장르, 경력.</p>
            <div class="mini-logos">${DSBG.crews.map((crew) => `<img class="logo" src="${crew.logo}" alt="">`).join("")}</div>
            <span class="go">OPEN CHANNEL</span>
          </button>
          <button type="button" class="program" data-page="guide">
            <span class="no">03</span>
            <h3>STREET DANCE 101</h3>
            <p>처음 보는 사람을 위한 9개 장르 화면 가이드.</p>
            <span class="go">OPEN CHANNEL</span>
          </button>
          <button type="button" class="program" data-page="beat">
            <span class="no">04</span>
            <h3>FIND YOUR BEAT</h3>
            <p>비트를 고르고, 크랙 첫 턴에 붙일 문장을 복사한다.</p>
            <span class="go">OPEN CHANNEL</span>
          </button>
        </div>
        <p class="rail-label">CAST // TAP A CREW</p>
        <div class="rail">
          ${DSBG.crews.map((crew) => `
            <button type="button" data-open-crew="${crew.id}" style="${accentStyle(crew.color)}">
              <img class="logo" src="${crew.logo}" alt="">
              <span>${esc(crew.name)}</span>
            </button>`).join("")}
        </div>
        <p class="hint" id="swipe-hint">SWIPE · 채널은 좌우로 밀거나 하단 덱으로 이동</p>
        <div class="ticker" aria-hidden="true">
          <div class="ticker-track">
            <div class="ticker-group">${group}</div>
            <div class="ticker-group">${group}</div>
          </div>
        </div>
      </div>`;
  }

  function dancerCard(dancer, crew, eager) {
    const core = dancer.position !== "LEADER";
    return `
      <article class="dancer" data-dancer="${dancer.id}" style="${accentStyle(crew.color)}">
        <button type="button" class="stage" data-dancer="${dancer.id}" aria-label="${esc(dancer.name)} 화보 열기">
          <img class="person" src="${dancer.hero}" alt="${esc(dancer.name)} 히어로 컷" draggable="false" decoding="async" loading="${eager ? "eager" : "lazy"}">
          <span class="stamp${core ? " core" : ""}">${esc(dancer.position)}</span>
          <span class="stage-tag">STAGE CUT</span>
        </button>
        <div class="dossier-body">
          <div class="who">
            <div>
              <h3 lang="en">${esc(dancer.name)}</h3>
              <p class="native">${esc(dancer.nativeName)}</p>
            </div>
          </div>
          <dl class="spec">
            <div><dt>AGE</dt><dd>${dancer.age}</dd></div>
            <div><dt>HEIGHT</dt><dd>${esc(dancer.height)}</dd></div>
            <div><dt>POSITION</dt><dd>${esc(dancer.position)}</dd></div>
            <div class="wide"><dt>GENRE</dt><dd>${esc(dancer.genres.join(" · "))}</dd></div>
          </dl>
          <p class="style-line"><span>STYLE</span>${esc(dancer.style)}</p>
          <ol class="career">
            ${dancer.career.map((item, index) => `<li><span>${pad(index + 1)}</span><p>${esc(item)}</p></li>`).join("")}
          </ol>
          <button type="button" class="editorial" data-dancer="${dancer.id}">[PROFILE EDITORIAL]</button>
        </div>
      </article>`;
  }

  function renderDossier() {
    document.getElementById("page-dossier").innerHTML = `
      <div class="page-in">
        <header class="page-head">
          <p class="rundown">02 // CREW DOSSIER</p>
          <h2 lang="en">CREW DOSSIER</h2>
          <p class="lede">이름, 나이, 키, 포지션, 주력 장르, 스타일, 수상과 코레오 경력. 공식 스펙만 공개한다.</p>
        </header>
        <div class="crew-tabs h-scroll" role="tablist" aria-label="크루">
          ${DSBG.crews.map((crew) => {
            const on = crew.id === state.crew;
            return `
              <button type="button" class="crew-tab${on ? " is-on" : ""}" id="tab-${crew.id}" role="tab" data-crew-tab="${crew.id}" aria-controls="panel-${crew.id}" aria-selected="${on ? "true" : "false"}" tabindex="${on ? "0" : "-1"}" aria-label="${esc(crew.name)}">
                <i class="swatch" style="--swatch:${crew.color}"></i>
                <img class="logo" src="${crew.logo}" alt="">
                <b class="tab-name">${esc(crew.name)}</b>
                <span>${esc(crew.nation)}</span>
              </button>`;
          }).join("")}
        </div>
        ${DSBG.crews.map((crew) => {
          const on = crew.id === state.crew;
          return `
            <div class="panel${on ? " is-on" : ""}" id="panel-${crew.id}" role="tabpanel" data-panel="${crew.id}" aria-labelledby="tab-${crew.id}" style="${accentStyle(crew.color)}" ${on ? "" : "inert"}>
              <div class="crew-mast">
                <img class="logo crew-logo" src="${crew.logo}" alt="${esc(crew.name)}">
                <div>
                  <p class="kicker">${esc(crew.team)} · ${esc(crew.nation)}</p>
                  <h3 lang="en">${esc(crew.name)}</h3>
                  <p class="genres">${crew.genres.map((genre) => `<span class="chip">${esc(genre)}</span>`).join("")}</p>
                </div>
              </div>
              <div class="dancers">
                ${crew.dancers.map((dancer, index) => dancerCard(dancer, crew, on && index === 0)).join("")}
              </div>
            </div>`;
        }).join("")}
      </div>`;
  }

  function screenHTML(genre) {
    const id = youtubeId(genre.youtubeId);
    if (!id) {
      return `
        <div class="standby">
          <span class="standby-rec">STANDBY</span>
          <span class="standby-play" aria-hidden="true"></span>
          <p>유튜브 링크 연결 예정</p>
          <small>${esc(genre.name)} · 16:9</small>
        </div>`;
    }
    const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`;
    return `<iframe src="${src}" title="${esc(genre.name)} 가이드 영상" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
  }

  function guideDetailHTML(genre) {
    return `
      <div class="screen">${screenHTML(genre)}</div>
      <div class="genre-copy">
        <p>${esc(genre.lines[0])}</p>
        <p>${esc(genre.lines[1])}</p>
      </div>
      <div class="watch">
        <span>감상 포인트</span>
        <p>${esc(genre.watch)}</p>
      </div>
      <p class="rel-label">${esc(relationCopy(genre))}</p>
      <div class="badge-row">
        ${genre.recommend.map((rec) => {
          const crew = crewById[rec.crewId];
          return `
            <button type="button" class="crew-badge" data-open-crew="${crew.id}" style="${accentStyle(crew.color)}">
              <img class="logo" src="${crew.logo}" alt="">
              <span><strong>${esc(crew.name)}</strong><small>${esc(rec.note)}</small></span>
            </button>`;
        }).join("")}
      </div>`;
  }

  function renderGuide() {
    const current = genreById[state.genre];
    document.getElementById("page-guide").innerHTML = `
      <div class="page-in">
        <header class="page-head">
          <p class="rundown">03 // STREET DANCE 101</p>
          <h2 lang="en">STREET DANCE 101</h2>
          <p class="lede">스트릿 댄스가 처음인 사람을 위한 9개 장르 화면. 장르를 고르면 가이드 영상이 열린다.</p>
        </header>
        <div class="guide-layout">
          <div class="genre-nav" id="genre-nav" role="tablist" aria-label="장르">
            ${DSBG.genres.map((genre) => {
              const on = genre.id === state.genre;
              return `
                <button type="button" role="tab" data-genre="${genre.id}" aria-selected="${on ? "true" : "false"}" class="${on ? "is-on" : ""}" style="${accentStyle(genreColor(genre))}">
                  <span class="g-en" lang="en">${esc(genre.name)}</span>
                  <span class="g-ko">${esc(genre.ko)}</span>
                </button>`;
            }).join("")}
          </div>
          <div id="guide-detail" style="${accentStyle(genreColor(current))}">
            ${guideDetailHTML(current)}
          </div>
        </div>
      </div>`;
  }

  const ICON_PLAY = `<svg class="ico-play" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 2.5v11l10-5.5z" fill="currentColor"/></svg>`;
  const ICON_PAUSE = `<svg class="ico-pause" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 2h3.2v12H3zM9.8 2H13v12H9.8z" fill="currentColor"/></svg>`;

  function renderBeat() {
    document.getElementById("page-beat").innerHTML = `
      <div class="page-in">
        <header class="page-head">
          <p class="rundown">04 // FIND YOUR BEAT</p>
          <h2 lang="en">FIND YOUR BEAT</h2>
          <p class="lede">한 번에 하나의 비트만 나온다. 고른 장르로 참가 문장을 만들어 크랙 첫 턴에 붙인다.</p>
        </header>
        <div class="transport">
          <span class="transport-kicker">ON AIR</span>
          <strong id="now-label" aria-live="polite">DECK IDLE</strong>
          <button type="button" id="now-toggle" data-stop hidden>[ STOP ]</button>
        </div>
        <div class="pads">
          ${DSBG.genres.map((genre, index) => `
            <article class="pad" data-pad="${genre.id}" data-play="${genre.id}" style="--pad:${genreColor(genre)}">
              <div class="pad-top">
                <span class="pad-ko">${esc(genre.ko)}</span>
                <span class="deck-id">DECK ${pad(index + 1)}</span>
              </div>
              <h3 lang="en">${esc(genre.name)}</h3>
              <div class="pad-mid">
                <button type="button" class="transport-btn" data-play="${genre.id}" aria-pressed="false" aria-label="${esc(genre.name)} 재생">
                  ${ICON_PLAY}${ICON_PAUSE}
                </button>
                <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
              </div>
              <input class="seek" type="range" min="0" max="1000" value="0" aria-label="${esc(genre.name)} 재생 위치">
              <div class="time">0:00 / –:––</div>
              <p class="signal">NO SIGNAL</p>
              <button type="button" class="join btn-ko" data-join="${genre.id}">[ 이 비트로 참가하기 ]</button>
            </article>`).join("")}
        </div>
      </div>`;
  }

  /* ---------- crew / genre ---------- */

  function selectCrew(id) {
    if (!crewById[id]) return;
    state.crew = id;
    setAccent(crewById[id].color);
    document.querySelectorAll("[data-panel]").forEach((panel) => {
      const on = panel.dataset.panel === id;
      panel.classList.toggle("is-on", on);
      panel.setAttribute("aria-hidden", on ? "false" : "true");
      panel.inert = !on;
    });
    document.querySelectorAll("[data-crew-tab]").forEach((tab) => {
      const on = tab.dataset.crewTab === id;
      tab.classList.toggle("is-on", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
  }

  function paintGuide() {
    const genre = genreById[state.genre];
    const detail = document.getElementById("guide-detail");
    if (!detail || !genre) return;
    detail.innerHTML = guideDetailHTML(genre);
    detail.setAttribute("style", accentStyle(genreColor(genre)));
    document.querySelectorAll("#genre-nav [data-genre]").forEach((btn) => {
      const on = btn.dataset.genre === genre.id;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function selectGenre(id, options) {
    if (!genreById[id]) return;
    const scroll = !options || options.scroll !== false;
    const changed = state.genre !== id;
    state.genre = id;
    setAccent(genreColor(genreById[id]));
    if (changed) paintGuide();
    if (!changed || !scroll || state.page !== "guide") return;
    if (!window.matchMedia("(max-width: 899px)").matches) return;
    const page = document.getElementById("page-guide");
    const detail = document.getElementById("guide-detail");
    if (!page || !detail) return;
    const top = detail.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop - 8;
    page.scrollTo({ top, behavior: "smooth" });
  }

  function openCrew(id) {
    if (!crewById[id]) return;
    closeModal();
    const page = document.getElementById("page-dossier");
    if (page) page.scrollTop = 0;
    selectCrew(id);
    go("dossier", { arg: id });
  }

  /* ---------- pager ---------- */

  function readHash() {
    const raw = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    const [pageRaw, argRaw] = raw.split("/");
    const page = (pageRaw || "index").toLowerCase();
    if (!ORDER.includes(page)) return { page: "index", arg: null };
    let arg = argRaw || null;
    if (page === "dossier" && arg && !crewById[arg]) arg = null;
    if (page === "guide" && arg && !genreById[arg]) arg = null;
    if (page !== "dossier" && page !== "guide") arg = null;
    return { page, arg };
  }

  function applyArg(page, arg) {
    if (!arg) return;
    if (page === "dossier") selectCrew(arg);
    if (page === "guide") selectGenre(arg, { scroll: false });
  }

  function syncAccent(page) {
    if (page === "guide") setAccent(genreColor(genreById[state.genre]));
    else if (page === "beat" && state.playingId) setAccent(genreColor(genreById[state.playingId]));
    else setAccent(crewById[state.crew].color);
  }

  function go(page, options) {
    const opts = options || {};
    const push = opts.push !== false;
    let arg = opts.arg || null;
    if (!ORDER.includes(page)) page = "index";
    if (page === "dossier" && !arg) arg = state.crew;
    if (page === "guide" && !arg) arg = state.genre;
    if (page !== "dossier" && page !== "guide") arg = null;

    const samePage = page === state.page;
    state.page = page;
    placeTrack();

    document.querySelectorAll(".page").forEach((el) => {
      const on = el.dataset.screen === page;
      el.setAttribute("aria-hidden", on ? "false" : "true");
      el.inert = !on;
    });
    document.querySelectorAll(".deck [data-page]").forEach((btn) => {
      if (btn.dataset.page === page) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    const names = {
      index: "IDX · INDEX",
      dossier: "CH-02 · DOSSIER",
      guide: "CH-03 · 101",
      beat: "CH-04 · BEAT"
    };
    const titles = {
      index: "DSBG — Index",
      dossier: "DSBG — Crew Dossier",
      guide: "DSBG — Street Dance 101",
      beat: "DSBG — Find Your Beat"
    };
    setText(document.getElementById("channel"), names[page]);
    document.title = titles[page];
    setText(document.getElementById("page-heading"), titles[page]);
    applyArg(page, arg);
    syncAccent(page);

    const hash = arg ? `#${page}/${arg}` : `#${page}`;
    const current = location.hash || "#index";
    if (current !== hash) {
      history[samePage || !push ? "replaceState" : "pushState"]({ page, arg }, "", hash);
    } else if (!history.state) {
      history.replaceState({ page, arg }, "", hash);
    }

    const hint = document.getElementById("swipe-hint");
    if (hint && page !== "index") hint.hidden = true;
  }

  function placeTrack() {
    const width = pager.clientWidth || window.innerWidth || 0;
    track.style.transform = `translate3d(${-ORDER.indexOf(state.page) * width}px, 0, 0)`;
  }

  function goBy(dir) {
    const next = ORDER[ORDER.indexOf(state.page) + dir];
    if (!next) return;
    go(next);
  }

  function syncInert() {
    const trailerOpen = !trailer.hidden && !trailer.classList.contains("is-leaving");
    app.inert = trailerOpen || modalRoot.childElementCount > 0;
  }

  /* ---------- audio ---------- */

  function ensureAudio(id) {
    if (audios[id]) return audios[id];
    const audio = new Audio(genreById[id].src);
    audio.preload = "none";
    audio.addEventListener("loadedmetadata", () => {
      if (pendingSeek && pendingSeek.id === id && Number.isFinite(audio.duration)) {
        audio.currentTime = pendingSeek.ratio * audio.duration;
        pendingSeek = null;
      }
      paintTransport();
    });
    audio.addEventListener("ended", () => {
      if (state.playingId === id) state.playingId = null;
      paintTransport();
    });
    audio.addEventListener("error", () => {
      document.querySelector(`[data-pad="${id}"]`)?.classList.add("is-error");
    });
    audios[id] = audio;
    return audio;
  }

  function paintTransport() {
    DSBG.genres.forEach((genre) => {
      const padEl = document.querySelector(`[data-pad="${genre.id}"]`);
      if (!padEl) return;
      const audio = audios[genre.id];
      const on = state.playingId === genre.id && audio && !audio.paused;
      padEl.classList.toggle("is-playing", on);
      const btn = padEl.querySelector(".transport-btn");
      if (btn) {
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.setAttribute("aria-label", `${genre.name} ${on ? "일시정지" : "재생"}`);
      }
      const seek = padEl.querySelector(".seek");
      const time = padEl.querySelector(".time");
      if (!audio) return;
      const duration = audio.duration;
      const ratio = Number.isFinite(duration) && duration > 0 ? audio.currentTime / duration : 0;
      if (seek && document.activeElement !== seek) {
        seek.value = String(Math.round(ratio * 1000));
        seek.style.setProperty("--p", `${ratio * 100}%`);
      } else if (seek) {
        seek.style.setProperty("--p", `${(Number(seek.value) / 10)}%`);
      }
      if (time) setText(time, `${fmt(audio.currentTime)} / ${fmt(duration)}`);
    });

    const label = document.getElementById("now-label");
    const stop = document.getElementById("now-toggle");
    const playing = state.playingId ? genreById[state.playingId] : null;
    setText(label, playing ? `${playing.name} · ${playing.ko}` : "DECK IDLE");
    if (stop) stop.hidden = !state.playingId;
    document.getElementById("deck-beat")?.classList.toggle("is-live", Boolean(state.playingId));
  }

  function startLoop() {
    if (state.looping) return;
    state.looping = true;
    const tick = () => {
      paintTransport();
      if (state.playingId) requestAnimationFrame(tick);
      else state.looping = false;
    };
    requestAnimationFrame(tick);
  }

  function pauseAll() {
    state.playingId = null;
    Object.values(audios).forEach((audio) => audio.pause());
    paintTransport();
  }

  function toggleGenre(id) {
    const audio = ensureAudio(id);
    if (state.playingId === id && !audio.paused) {
      state.playingId = null;
      audio.pause();
      paintTransport();
      return;
    }
    Object.entries(audios).forEach(([gid, other]) => {
      if (gid !== id) other.pause();
    });
    state.playingId = id;
    setAccent(genreColor(genreById[id]));
    document.querySelector(`[data-pad="${id}"]`)?.classList.remove("is-error");
    paintTransport();
    audio.play().then(() => {
      if (state.playingId !== id) {
        audio.pause();
        return;
      }
      startLoop();
    }).catch(() => {
      if (state.playingId === id) state.playingId = null;
      document.querySelector(`[data-pad="${id}"]`)?.classList.add("is-error");
      paintTransport();
    });
  }

  function seekTo(id, ratio) {
    const audio = ensureAudio(id);
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
      pendingSeek = { id, ratio };
      if (audio.preload === "none") {
        audio.preload = "metadata";
        audio.load();
      }
      return;
    }
    audio.currentTime = ratio * audio.duration;
    paintTransport();
  }

  /* ---------- trailer ---------- */

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function showCut(index) {
    cuts.forEach((cut, i) => {
      const on = i === index;
      cut.classList.toggle("is-on", on);
      cut.setAttribute("aria-hidden", on ? "false" : "true");
    });
    trailer.dataset.step = String(index + 1);
    bars.forEach((bar, i) => {
      bar.classList.toggle("is-on", i <= index);
      bar.classList.toggle("is-now", i === index);
    });
    trailer.classList.toggle("is-glitch", index === 3);
    trailer.classList.toggle("is-static", index === 4);
    const live = document.getElementById("trailer-live");
    const lines = [
      "CAMERAS ARE ROLLING.",
      "6 NATIONS. 12 DANCERS.",
      "ONE CROWN.",
      "DANCE, RULE, SURVIVE.",
      "SHUT UP AND DANCE.",
      "DSBG"
    ];
    setText(live, lines[index] || "");
  }

  function startLogoBurst() {
    const img = document.getElementById("burst-logo");
    let i = 0;
    const flashOne = () => {
      const crew = DSBG.crews[i];
      img.src = crew.logo;
      img.alt = crew.name;
      img.classList.remove("is-pop");
      void img.offsetWidth;
      img.classList.add("is-pop");
      i += 1;
      if (i < DSBG.crews.length) later(flashOne, 350);
    };
    flashOne();
  }

  function punchFlash() {
    const flash = document.getElementById("flash");
    flash.classList.remove("is-hot");
    void flash.offsetWidth;
    flash.classList.add("is-hot");
  }

  function startTyping() {
    const line = "SHUT UP AND DANCE.";
    const el = document.getElementById("typed");
    const sub = document.getElementById("typed-sub");
    el.textContent = "";
    sub.classList.remove("is-in");
    let n = 0;
    const tick = () => {
      n += 1;
      el.textContent = line.slice(0, n);
      if (n < line.length) later(tick, 58);
      else sub.classList.add("is-in");
    };
    tick();
  }

  function armEnter() {
    const btn = document.getElementById("enter-btn");
    btn.disabled = false;
    btn.classList.add("is-armed");
  }

  function resetEnter() {
    const btn = document.getElementById("enter-btn");
    btn.disabled = true;
    btn.classList.remove("is-armed");
    document.getElementById("typed").textContent = "";
    document.getElementById("typed-sub").classList.remove("is-in");
  }

  function startSequence() {
    clearLater();
    resetEnter();
    trailer.classList.remove("is-glitch", "is-static");
    if (reducedMotion()) {
      showCut(5);
      armEnter();
      return;
    }
    showCut(0);
    const at = [0];
    CUT_MS.forEach((ms, i) => at.push(at[i] + ms));
    later(() => showCut(1), at[1]);
    later(() => {
      showCut(2);
      startLogoBurst();
    }, at[2]);
    later(() => {
      showCut(3);
      punchFlash();
    }, at[3]);
    later(() => {
      showCut(4);
      startTyping();
    }, at[4]);
    later(() => {
      showCut(5);
      armEnter();
    }, at[5]);
  }

  function closeTrailer() {
    if (trailer.hidden || trailer.classList.contains("is-leaving")) return;
    clearLater();
    trailer.classList.add("is-leaving");
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      trailer.hidden = true;
      trailer.classList.remove("is-leaving");
      if (!state.booted) {
        state.booted = true;
        const route = readHash();
        go(route.page, { push: false, arg: route.arg });
      }
      syncInert();
      document.querySelector('.deck button[aria-current="page"]')?.focus({ preventScroll: true });
    };
    const onEnd = (event) => {
      if (event.target === trailer && event.propertyName === "opacity") finish();
    };
    trailer.addEventListener("transitionend", onEnd);
    setTimeout(finish, 900);
  }

  function openTrailer() {
    closeModal();
    pauseAll();
    trailer.hidden = false;
    trailer.classList.remove("is-leaving");
    syncInert();
    startSequence();
    document.getElementById("skip-trailer").focus({ preventScroll: true });
  }

  /* ---------- modals ---------- */

  function closeModal() {
    if (!modalRoot.firstElementChild) return;
    modalRoot.className = "";
    modalRoot.innerHTML = "";
    syncInert();
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }

  function openEditorial(id) {
    const dancer = dancerById[id];
    if (!dancer) return;
    const crew = DSBG.crews.find((item) => item.dancers.some((member) => member.id === id));
    lastFocus = document.activeElement;
    setAccent(crew.color);
    modalRoot.className = "is-open is-lightbox";
    modalRoot.innerHTML = `
      <div class="lightbox" role="dialog" aria-modal="true" aria-labelledby="lb-name" style="${accentStyle(crew.color)}">
        <button type="button" class="x" data-close>CLOSE</button>
        <div class="stack">
          <img class="person hero-fit" src="${dancer.hero}" alt="${esc(dancer.name)} 스테이지 컷" draggable="false">
          <img class="person edit-fit" src="${dancer.profile}" alt="${esc(dancer.name)} 화보" draggable="false" aria-hidden="true">
        </div>
        <div class="lb-ui">
          <p class="lb-name" id="lb-name" lang="en">${esc(dancer.name)}</p>
          <p class="lb-native">${esc(dancer.nativeName)} · ${esc(crew.name)}</p>
          <div class="lb-toggle">
            <button type="button" data-view="stage" aria-pressed="false">STAGE CUT</button>
            <button type="button" data-view="profile" aria-pressed="true">PROFILE EDITORIAL</button>
          </div>
        </div>
      </div>`;
    syncInert();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const box = modalRoot.querySelector(".lightbox");
        if (!box || box.dataset.viewed) return;
        setEditorialView("profile");
      });
    });
    modalRoot.querySelector("[data-close]")?.focus();
  }

  function setEditorialView(view) {
    const box = modalRoot.querySelector(".lightbox");
    if (!box) return;
    const profile = view === "profile";
    box.dataset.viewed = "1";
    box.classList.toggle("is-profile", profile);
    box.querySelector(".hero-fit")?.setAttribute("aria-hidden", profile ? "true" : "false");
    box.querySelector(".edit-fit")?.setAttribute("aria-hidden", profile ? "false" : "true");
    box.querySelectorAll("[data-view]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.view === view));
    });
  }

  function openJoin(id) {
    const genre = genreById[id];
    if (!genre) return;
    lastFocus = document.activeElement;
    modalRoot.className = "is-open is-sheet";
    modalRoot.innerHTML = `
      <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="join-title">
        <span class="handle" aria-hidden="true"></span>
        <button type="button" class="x" data-close>CLOSE</button>
        <p class="rundown">04 // LOCKED BEAT</p>
        <h2 id="join-title" lang="en">${esc(genre.name)}</h2>
        <p class="lede">${esc(genre.ko)} · ${esc(relationCopy(genre))}</p>
        ${genre.recommend.map((rec, index) => {
          const crew = crewById[rec.crewId];
          const line = profileLine(crew, genre);
          return `
            <article class="rec-card" style="${accentStyle(crew.color)}">
              <img class="logo" src="${crew.logo}" alt="${esc(crew.name)}">
              <h3 lang="en">${esc(crew.name)}</h3>
              <p class="note">${esc(crew.team)} · ${esc(rec.note)}</p>
              <pre class="codeblock" id="line-${index}">${esc(line)}</pre>
              <button type="button" class="copy-btn" data-copy="line-${index}" data-label="[ 문장 복사 ]">[ 문장 복사 ]</button>
            </article>`;
        }).join("")}
        <p class="fine">크랙 채팅 첫 턴에 그대로 붙여넣는다.</p>
      </div>`;
    syncInert();
    modalRoot.querySelector("[data-close]")?.focus();
  }

  async function copyLine(btn) {
    const node = document.getElementById(btn.dataset.copy);
    const text = node ? node.textContent.trim() : "";
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (err) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      area.remove();
    }
    const label = btn.dataset.label || "[ 문장 복사 ]";
    btn.textContent = ok ? "[ COPIED ]" : "[ 복사 실패 ]";
    btn.classList.toggle("is-done", ok);
    setTimeout(() => {
      if (!btn.isConnected) return;
      btn.textContent = label;
      btn.classList.remove("is-done");
    }, 1600);
  }

  /* ---------- events ---------- */

  document.addEventListener("click", (event) => {
    if (event.target.closest("#modal-root")) return;
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if (event.target.closest("[data-replay]")) {
      openTrailer();
      return;
    }
    const crewBtn = event.target.closest("[data-open-crew]");
    if (crewBtn) {
      openCrew(crewBtn.dataset.openCrew);
      return;
    }
    const pageBtn = event.target.closest("[data-page]");
    if (pageBtn) {
      const page = pageBtn.dataset.page;
      if (page === "dossier") openCrew(state.crew);
      else go(page);
      return;
    }
    const genreBtn = event.target.closest("[data-genre]");
    if (genreBtn) {
      selectGenre(genreBtn.dataset.genre);
      return;
    }
    const join = event.target.closest("[data-join]");
    if (join) {
      openJoin(join.dataset.join);
      return;
    }
    if (event.target.closest("input, textarea")) return;
    if (event.target.closest("[data-stop]")) {
      pauseAll();
      return;
    }
    const play = event.target.closest("[data-play]");
    if (play) {
      toggleGenre(play.dataset.play);
      return;
    }
    const crewTab = event.target.closest("[data-crew-tab]");
    if (crewTab) {
      const id = crewTab.dataset.crewTab;
      document.getElementById("page-dossier").scrollTop = 0;
      selectCrew(id);
      go("dossier", { arg: id });
      return;
    }
    const dancer = event.target.closest("[data-dancer]");
    if (dancer) {
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed && dancer.contains(selection.anchorNode)) return;
      openEditorial(dancer.dataset.dancer);
    }
  });

  modalRoot.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) {
      closeModal();
      return;
    }
    const view = event.target.closest("[data-view]");
    if (view) {
      setEditorialView(view.dataset.view);
      return;
    }
    const copy = event.target.closest("[data-copy]");
    if (copy) {
      copyLine(copy);
      return;
    }
    if (event.target === modalRoot) closeModal();
  });

  document.addEventListener("input", (event) => {
    const seek = event.target.closest(".seek");
    if (!seek) return;
    const padEl = seek.closest("[data-pad]");
    const ratio = Number(seek.value) / 1000;
    seek.style.setProperty("--p", `${ratio * 100}%`);
    seekTo(padEl.dataset.pad, ratio);
  });

  document.addEventListener("pointerdown", (event) => {
    const seek = event.target.closest?.(".seek");
    if (!seek) return;
    const id = seek.closest("[data-pad]").dataset.pad;
    const audio = ensureAudio(id);
    if (audio.preload === "none") {
      audio.preload = "metadata";
      audio.load();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modalRoot.firstElementChild) closeModal();
      return;
    }

    const crewTab = event.target.closest("[data-crew-tab]");
    if (crewTab && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
      event.preventDefault();
      const tabs = [...document.querySelectorAll("[data-crew-tab]")];
      const index = tabs.indexOf(crewTab);
      const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      selectCrew(next.dataset.crewTab);
      next.focus();
      go("dossier", { arg: next.dataset.crewTab });
      return;
    }

    const genreBtn = event.target.closest("#genre-nav [data-genre]");
    if (genreBtn && ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const buttons = [...document.querySelectorAll("#genre-nav [data-genre]")];
      const index = buttons.indexOf(genreBtn);
      const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      const next = buttons[(index + delta + buttons.length) % buttons.length];
      selectGenre(next.dataset.genre, { scroll: false });
      next.focus();
      return;
    }

    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.target.closest("input, textarea, [role='tablist']")) return;
    if (modalRoot.firstElementChild || !trailer.hidden) return;
    event.preventDefault();
    goBy(event.key === "ArrowRight" ? 1 : -1);
  });

  modalRoot.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || !modalRoot.firstElementChild) return;
    const nodes = [...modalRoot.querySelectorAll("button, a, input, textarea")].filter((el) => !el.disabled && el.tabIndex !== -1);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  let touch = null;
  pager.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1 || modalRoot.firstElementChild) return;
    if (event.target.closest(".h-scroll, input, textarea")) return;
    const point = event.touches[0];
    touch = { x: point.clientX, y: point.clientY, at: Date.now(), lock: null };
  }, { passive: true });

  pager.addEventListener("touchmove", (event) => {
    if (!touch) return;
    const point = event.touches[0];
    const dx = point.clientX - touch.x;
    const dy = point.clientY - touch.y;
    if (!touch.lock) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      touch.lock = Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
    }
    if (touch.lock === "x") event.preventDefault();
  }, { passive: false });

  pager.addEventListener("touchend", (event) => {
    if (!touch) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touch.x;
    const dy = point.clientY - touch.y;
    const dt = Date.now() - touch.at;
    if (touch.lock === "x" && Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) && dt < 800) {
      suppressClick = true;
      goBy(dx < 0 ? 1 : -1);
    }
    touch = null;
  });

  pager.addEventListener("click", (event) => {
    if (!suppressClick) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  let wheelAt = 0;
  pager.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaX) < 30 || Math.abs(event.deltaX) < Math.abs(event.deltaY) * 1.4) return;
    if (event.target.closest(".h-scroll")) return;
    event.preventDefault();
    const now = Date.now();
    if (now - wheelAt < 700) return;
    wheelAt = now;
    goBy(event.deltaX > 0 ? 1 : -1);
  }, { passive: false });

  window.addEventListener("resize", () => {
    const previous = track.style.transition;
    track.style.transition = "none";
    placeTrack();
    void track.offsetWidth;
    track.style.transition = previous;
  });

  window.addEventListener("popstate", (event) => {
    const route = event.state || readHash();
    go(route.page || "index", { push: false, arg: route.arg || null });
  });

  document.getElementById("skip-trailer").addEventListener("click", closeTrailer);
  document.getElementById("enter-btn").addEventListener("click", closeTrailer);

  function tickClock() {
    const label = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(new Date());
    setText(document.getElementById("clock"), `KST ${label}`);
  }

  function warm(src) {
    const img = new Image();
    img.src = src;
  }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  renderIndex();
  renderDossier();
  renderGuide();
  renderBeat();
  setAccent(crewById[state.crew].color);
  document.querySelectorAll(".page").forEach((el) => {
    const on = el.dataset.screen === "index";
    el.setAttribute("aria-hidden", on ? "false" : "true");
    el.inert = !on;
  });
  DSBG.crews.forEach((crew) => warm(crew.logo));
  tickClock();
  setInterval(tickClock, 1000);
  syncInert();
  startSequence();
})();
