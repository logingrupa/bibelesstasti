(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };

  // reader/clock.js
  function isSouthern(zone) {
    const region = zone.split("/")[0];
    return ["Australia", "Antarctica", "Indian"].includes(region) || southernZones[region]?.test(zone.slice(region.length + 1));
  }
  function setSouthernHemisphere(south) {
    locationSouth = south;
  }
  function readClock() {
    const format = (timeZone) => new Intl.DateTimeFormat("en-GB", {
      timeZone,
      month: "numeric",
      hourCycle: "h23",
      hour: "2-digit",
      minute: "2-digit"
    });
    let zone, clock;
    try {
      zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (zone && zone !== "Etc/Unknown") clock = format(zone);
    } catch {
      clock = null;
    }
    if (!clock) {
      zone = "Europe/Riga";
      clock = format(zone);
    }
    const parts = clock.formatToParts(/* @__PURE__ */ new Date());
    const value = (type) => Number(parts.find((part) => part.type === type).value);
    const south = locationSouth ?? isSouthern(zone);
    const quarter = Math.floor(value("month") % 12 / 3);
    const season = ["winter", "spring", "summer", "fall"][(quarter + (south ? 2 : 0)) % 4];
    return { hour: value("hour") + value("minute") / 60, zone, season };
  }
  var southernZones, locationSouth;
  var init_clock = __esm({
    "reader/clock.js"() {
      southernZones = {
        Africa: /^(Blantyre|Brazzaville|Bujumbura|Dar_es_Salaam|Gaborone|Harare|Johannesburg|Kigali|Kinshasa|Luanda|Lubumbashi|Lusaka|Maputo|Maseru|Mbabane|Nairobi|Windhoek)$/,
        America: /^(Araguaina|Argentina\/.+|Buenos_Aires|Catamarca|Cordoba|Jujuy|Mendoza|Asuncion|Bahia|Belem|Campo_Grande|Coyhaique|Cuiaba|Eirunepe|Fortaleza|Guayaquil|La_Paz|Lima|Maceio|Manaus|Montevideo|Noronha|Porto_Velho|Punta_Arenas|Recife|Rio_Branco|Santarem|Santiago|Sao_Paulo)$/,
        Asia: /^(Dili|Jayapura|Jakarta|Makassar|Pontianak)$/,
        Atlantic: /^(South_Georgia|St_Helena|Stanley)$/,
        Pacific: /^(Apia|Auckland|Bougainville|Chatham|Easter|Efate|Enderbury|Fakaofo|Fiji|Funafuti|Galapagos|Gambier|Guadalcanal|Kanton|Marquesas|Nauru|Niue|Norfolk|Noumea|Pago_Pago|Pitcairn|Port_Moresby|Rarotonga|Tahiti|Tongatapu|Wallis)$/
      };
    }
  });

  // reader/context.js
  function connectStages(controller) {
    stages = controller;
  }
  var chapter, readerScript, selectElement, reader, gear, menu, state, findCard, verseReference, stages;
  var init_context = __esm({
    "reader/context.js"() {
      init_clock();
      chapter = {};
      readerScript = document.currentScript.src;
      selectElement = (selector) => document.querySelector(selector);
      reader = selectElement("#reader");
      gear = selectElement("#gear");
      menu = selectElement("#gear-menu");
      state = {
        autoSeason: true,
        autoWeather: true,
        weather: "story",
        live: true,
        ...readClock(),
        language: "lv",
        currentVerse: 1,
        paused: matchMedia("(prefers-reduced-motion: reduce)").matches
      };
      findCard = (verseNumber) => chapter.cards.find((card) => card.verseNumber === verseNumber);
      verseReference = (verseNumber) => chapter.panels[verseNumber - 1].reference;
    }
  });

  // shared/html.js
  function escapeHtml(text) {
    return String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  }
  var init_html = __esm({
    "shared/html.js"() {
    }
  });

  // reader/map-button.js
  function mapButton(key, label = "Karte") {
    if (key === void 0) return "";
    return `<button data-map="${escapeHtml(key)}" aria-haspopup="dialog">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/></svg>
    ${escapeHtml(label)}</button>`;
  }
  var init_map_button = __esm({
    "reader/map-button.js"() {
      init_html();
    }
  });

  // reader/panel.js
  function renderBeats({ beats, speaker }) {
    return beats.map((text, index) => {
      if (/^["“][^"“”]+["”]$/.test(text)) {
        const label = speaker ? "<small>" + escapeHtml(speaker) + "</small>" : "";
        return `<div class="quotation">${label}<p class="beat">${escapeHtml(text)}</p></div>`;
      }
      const kind = index === 0 && text.length <= 75 ? "accent" : "";
      return `<p class="beat ${kind}">${escapeHtml(text)}</p>`;
    });
  }
  function discoveryButton({ verseNumber, discovery }) {
    if (!discovery) return "";
    const { question, answer } = discovery;
    return `<button data-reveal="hint${verseNumber}" aria-pressed="false" aria-controls="hint${verseNumber}">${escapeHtml(question)}</button>
 <p class="hint" role="status" id="hint${verseNumber}" hidden>${escapeHtml(answer)}</p>`;
  }
  function titleBlock(chapter2) {
    const title = escapeHtml(chapter2.title);
    const compact = chapter2.title.length > 15;
    return `<div class="title"><small>${escapeHtml(chapter2.name.toLocaleUpperCase("lv") + " · " + chapter2.number + ". NODAĻA")}</small><h1${compact ? ' class="long-title"' : ""}>${compact ? title : title.replace(" ", "<br>")}</h1></div>`;
  }
  function renderPanel(chapter2, panel, shareIcon2) {
    const { verseNumber, description, scene, openingLines = 0 } = panel;
    const lines = renderBeats(panel);
    const wrap = panel.layout === "vignette";
    const layout = openingLines ? "spread" : panel.layout ?? "";
    const kind = panel.actor ? "portrait" : "vista";
    const first = verseNumber === 1;
    const frame = `<div class="frame">
 <div role="img" aria-label="${escapeHtml(description)}" class="picture"></div>
 ${first ? titleBlock(chapter2) : ""}
 ${discoveryButton(panel)}
 ${panel.hasCard ? `<button class="secret" data-card="${verseNumber}"><span>✦</span></button>` : ""}
 </div>`;
    const lead = verseNumber === 1 ? `<div class="words opening"><p class="epigraph">${escapeHtml(chapter2.epigraph)}</p>${lines.shift()}</div>` : "";
    const opening = openingLines ? '<div class="words opening">' + lines.slice(0, openingLines).join("") + "</div>" : "";
    return `<article id="p${verseNumber}" class="${kind} ${scene}${first ? " title-panel" : ""} ${layout}" data-n="${verseNumber}">
 ${opening}${wrap ? "" : frame}${lead}
 <div class="words closing">
 ${wrap ? frame : ""}${lines.slice(openingLines).join("")}
 <div class="source">
 <details><summary>${escapeHtml(panel.reference)}</summary><blockquote></blockquote></details>
 ${mapButton(panel.mapKey)}
 <button data-share="${verseNumber}" aria-label="Dalīties ar ${verseNumber}. pantu">${shareIcon2}</button></div>
 </div></article>`;
  }
  var init_panel = __esm({
    "reader/panel.js"() {
      init_html();
      init_map_button();
    }
  });

  // reader/dictionary.js
  function indexEntry({ terms: terms2, exact, ordinary }, entry) {
    const key = entry.verseNumber ?? entry.key;
    const group = entry.caseSensitive ? exact : ordinary;
    for (const form of [entry.name, ...entry.aliases]) {
      const lookup = entry.caseSensitive ? form : form.toLowerCase();
      if (terms2.has(form) || group.has(lookup)) throw Error("Duplicate glossary form: " + form);
      terms2.set(form, key);
      group.set(lookup, key);
    }
  }
  function indexTerms(entries) {
    const index = { terms: /* @__PURE__ */ new Map(), exact: /* @__PURE__ */ new Map(), ordinary: /* @__PURE__ */ new Map() };
    for (const entry of entries) indexEntry(index, entry);
    return index;
  }
  function escapePattern(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function compilePattern(forms, flags) {
    const words = [...forms.keys()].filter(Boolean).sort((first, second) => second.length - first.length);
    if (!words.length) return null;
    const alternatives = words.map(escapePattern).join("|");
    return new RegExp("(?<![\\p{L}\\p{M}-])(?:" + alternatives + ")(?![\\p{L}\\p{M}-])", flags);
  }
  function nextMatch(pattern, text, offset) {
    if (!pattern) return null;
    pattern.lastIndex = offset;
    return pattern.exec(text);
  }
  function preferExact(exact, ordinary) {
    if (!exact || !ordinary) return Boolean(exact);
    if (exact.index !== ordinary.index) return exact.index < ordinary.index;
    return exact[0].length >= ordinary[0].length;
  }
  function createDictionary(entries) {
    const { terms: terms2, exact, ordinary } = indexTerms(entries);
    const exactPattern = compilePattern(exact, "gu");
    const ordinaryPattern = compilePattern(ordinary, "giu");
    function matches2(text) {
      const results = [];
      let sensitive = nextMatch(exactPattern, text, 0);
      let insensitive = nextMatch(ordinaryPattern, text, 0);
      while (sensitive || insensitive) {
        const match = preferExact(sensitive, insensitive) ? sensitive : insensitive;
        const word = match[0];
        const key = match === sensitive ? exact.get(word) : ordinary.get(word.toLowerCase());
        const end = match.index + word.length;
        results.push({ word, key, index: match.index });
        if (sensitive?.index < end) sensitive = nextMatch(exactPattern, text, end);
        if (insensitive?.index < end) insensitive = nextMatch(ordinaryPattern, text, end);
      }
      return results;
    }
    return { terms: terms2, matches: matches2 };
  }
  var init_dictionary = __esm({
    "reader/dictionary.js"() {
    }
  });

  // reader/terms.js
  function linkTerms(element, text) {
    if (!terms.size) {
      element.textContent = text;
      return;
    }
    const fragment = document.createDocumentFragment();
    let offset = 0;
    for (const { word, key, index } of matches(text)) {
      const button = document.createElement("button");
      button.className = "term";
      button.dataset.entry = key;
      button.textContent = word;
      button.setAttribute("aria-expanded", "false");
      fragment.append(text.slice(offset, index));
      offset = index + word.length;
      const punctuation = text.slice(offset).match(/^[.,!?:;”"]+/)?.[0];
      if (punctuation) {
        const group = document.createElement("span");
        group.className = "punctuated";
        group.append(button, punctuation);
        fragment.append(group);
        offset += punctuation.length;
      } else fragment.append(button);
    }
    fragment.append(text.slice(offset));
    element.replaceChildren(fragment);
  }
  function findEntry(key) {
    return chapter.glossary.find((entry) => entry.key === key) || findCard(Number(key));
  }
  function renderDefinition(item) {
    return `<div role="status"><strong>${escapeHtml(item.name)}</strong><p>${escapeHtml(item.about)}</p></div>`;
  }
  function dismissTerm(restore = false) {
    if (!activeTerm) return;
    const button = activeTerm;
    activeTerm = null;
    button.setAttribute("aria-expanded", "false");
    button.removeAttribute("aria-controls");
    selectElement("#explanation").remove();
    if (restore) button.focus({ preventScroll: true });
    stages.update();
  }
  function showDefinition(button) {
    const same = activeTerm === button;
    const before = button.getBoundingClientRect().top;
    dismissTerm();
    if (!same) {
      const item = findEntry(button.dataset.entry);
      const note = document.createElement("aside");
      note.id = "explanation";
      note.className = "annotation";
      note.setAttribute("aria-label", item.name);
      note.innerHTML = `<button data-dismiss aria-label="Aizvērt skaidrojumu">×</button>
    ${renderDefinition(item)}
    ${item.verseNumber ? '<button data-preview="' + item.verseNumber + '">Apskatīt kartīti →</button>' : ""}`;
      const anchor = button.closest(".quotation") || button.closest(".beat,blockquote");
      anchor.after(note);
      activeTerm = button;
      button.setAttribute("aria-expanded", "true");
      button.setAttribute("aria-controls", note.id);
    }
    const bounds = reader.getBoundingClientRect();
    const change = button.getBoundingClientRect().top - before;
    if (reader.scrollTop > 0) reader.scrollTop += change;
    if (same) return;
    const noteBounds = selectElement("#explanation").getBoundingClientRect();
    if (noteBounds.bottom > bounds.bottom)
      reader.scrollTop += Math.min(noteBounds.bottom - bounds.bottom + 16, noteBounds.top - bounds.top - 8);
    stages.update();
  }
  var terms, matches, activeTerm;
  var init_terms = __esm({
    "reader/terms.js"() {
      init_context();
      init_html();
      init_dictionary();
      ({ terms, matches } = createDictionary([...chapter.cards, ...chapter.glossary]));
      reader.addEventListener(
        "toggle",
        (event) => {
          if (!event.target.open && event.target.contains(activeTerm)) dismissTerm();
        },
        true
      );
    }
  });

  // reader/ending.js
  function paragraph(label, text) {
    return `<p><strong>${label}</strong> ${escapeHtml(text)}</p>`;
  }
  function response(item) {
    if (item.kind === "reflection") return paragraph("Atziņa", item.lesson);
    if (item.kind === "fact") return paragraph("Atbilde", item.answer);
    if (item.kind === "life") return paragraph("Piemērs", item.example) + paragraph("Mācība", item.lesson);
    throw Error("Unknown question kind: " + item.kind);
  }
  function renderQuestion(item) {
    return `<details>
    <summary>${escapeHtml(item.question)}</summary>
    <div>${response(item)}</div>
  </details>`;
  }
  function renderEnding({ title, steps, questions }, navigation = "") {
    return `<section id="end" aria-labelledby="ending-title">
    <h2 id="ending-title">${escapeHtml(title)}</h2>
    <ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
    ${questions.map(renderQuestion).join("")}
    ${navigation}</section>`;
  }
  var init_ending = __esm({
    "reader/ending.js"() {
      init_html();
    }
  });

  // reader/story.js
  function updateVerseText() {
    if (activeTerm?.closest("details")) dismissTerm();
    reader.querySelectorAll("article blockquote").forEach((quote, index) => {
      if (state.language === "lv") linkTerms(quote, verses.lv[index]);
      else quote.textContent = verses[state.language][index];
      quote.lang = state.language === "lv" ? "lv" : "en";
    });
  }
  function revealAnswer(event) {
    if (!event.target.open) return;
    const answer = event.target.getBoundingClientRect();
    const view = reader.getBoundingClientRect();
    if (answer.bottom > view.bottom)
      reader.scrollTop += Math.min(answer.bottom - view.bottom + 12, Math.max(0, answer.top - view.top));
  }
  function renderStory() {
    const html = sections.map(({ firstVerse, lastVerse, title }) => {
      return `<section aria-label="${escapeHtml(title)}">${panels.slice(firstVerse - 1, lastVerse).map((panel) => renderPanel(chapter, panel, shareIcon)).join("")}</section>`;
    }).join("");
    reader.innerHTML = html + renderEnding(ending, chapter.navigation);
    selectElement("#end").addEventListener("toggle", revealAnswer, true);
    for (const line of reader.querySelectorAll(".beat")) linkTerms(line, line.textContent);
    updateVerseText();
  }
  var shareIcon, sections, panels, verses, ending;
  var init_story = __esm({
    "reader/story.js"() {
      init_panel();
      init_context();
      init_terms();
      init_ending();
      init_html();
      shareIcon = selectElement("#gear-menu [data-share] svg").outerHTML;
      ({ sections, panels, verses, ending } = chapter);
    }
  });

  // reader/conditions.js
  function notifySettings() {
    document.dispatchEvent(new Event("conditionschange"));
  }
  function scheduleClock() {
    clearTimeout(clockTimer);
    if (!document.hidden && (state.live || state.autoSeason || weatherDue)) {
      clockTimer = setTimeout(updateLocalTime, 6e4 - Date.now() % 6e4);
    }
  }
  function updateLocalTime({ redraw = false } = {}) {
    scheduleClock();
    if (document.hidden) return;
    if (state.live || state.autoSeason) {
      const { hour, zone, season } = readClock();
      redraw ||= state.live && hour !== state.hour || state.autoSeason && season !== state.season;
      state.zone = zone;
      if (state.live) state.hour = hour;
      if (state.autoSeason) state.season = season;
    }
    if (redraw) stages.update();
    if (weatherDue && Date.now() >= weatherDue) requestWeather();
    notifySettings();
  }
  function weatherKind(code) {
    if (code === 0 || code === 1) return "sun";
    if (code === 2 || code === 3) return "cloud";
    if (code === 45 || code === 48) return "mist";
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "rain";
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "snow";
    if ([95, 96, 97, 99].includes(code)) return "storm";
  }
  function canLocate() {
    const policy = document.permissionsPolicy ?? document.featurePolicy;
    return isSecureContext && navigator.geolocation && (!policy || policy.allowsFeature("geolocation"));
  }
  function chooseWeather(value) {
    weatherRequest?.abort();
    weatherRequest = null;
    weatherDue = 0;
    weatherError = "";
    try {
      localStorage.removeItem(weatherKey);
    } catch {
      weatherError = "Iestatījumu neizdevās saglabāt.";
    }
    state.autoWeather = value === "auto";
    state.weather = state.autoWeather ? "story" : value;
    updateLocalTime({ redraw: true });
  }
  async function resumeWeather() {
    try {
      if (!canLocate() || localStorage.getItem(weatherKey) !== "1") return;
      const permission = await navigator.permissions.query({ name: "geolocation" });
      if (permission.state !== "granted" || !state.autoWeather || localStorage.getItem(weatherKey) !== "1")
        return;
      weatherDue = Date.now();
      updateLocalTime();
    } catch {
      return;
    }
  }
  async function requestWeather() {
    if (!state.autoWeather || weatherRequest || !canLocate()) return;
    const request = new AbortController();
    weatherRequest = request;
    const { signal } = request;
    weatherError = "";
    notifySettings();
    let timeout;
    try {
      const { coords: coordinates } = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 1e4, maximumAge: 3e5 });
      });
      if (request !== weatherRequest) return;
      if (!Number.isFinite(coordinates.latitude) || !Number.isFinite(coordinates.longitude)) throw Error();
      setSouthernHemisphere(coordinates.latitude < 0);
      const latitude = coordinates.latitude.toFixed(1), longitude = coordinates.longitude.toFixed(1);
      timeout = setTimeout(() => request.abort(), 1e4);
      const response2 = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code`,
        { signal, credentials: "omit", referrerPolicy: "no-referrer" }
      );
      if (!response2.ok) throw Error();
      const kind = weatherKind((await response2.json()).current?.weather_code);
      if (request !== weatherRequest) return;
      if (!kind || signal.aborted) throw Error();
      state.weather = kind;
      weatherDue = Date.now() + weatherInterval;
      try {
        localStorage.setItem(weatherKey, "1");
      } catch {
        weatherError = "Iestatījumu neizdevās saglabāt.";
      }
    } catch (error) {
      if (request !== weatherRequest) return;
      weatherError = error.code === 1 ? "Nav atļaujas noteikt atrašanās vietu." : "Laikapstākļus neizdevās ielādēt.";
      state.weather = "story";
      weatherDue = weatherDue && error.code !== 1 ? Date.now() + weatherInterval : 0;
    } finally {
      clearTimeout(timeout);
      if (request === weatherRequest) {
        weatherRequest = null;
        updateLocalTime({ redraw: true });
      }
    }
  }
  var clockTimer, weatherKey, weatherInterval, weatherRequest, weatherDue, weatherError;
  var init_conditions = __esm({
    "reader/conditions.js"() {
      init_context();
      init_clock();
      weatherKey = chapter.weatherKey ?? "reader-weather";
      weatherInterval = 30 * 6e4;
      weatherDue = 0;
      weatherError = "";
    }
  });

  // reader/sheet.js
  function showSheet(title, content) {
    sheet.classList.remove("split");
    sheet.innerHTML = `<h2 id="sheet-title">${escapeHtml(title)}</h2>
 ${content}
 <footer><button data-close-sheet aria-label="Aizvērt">×</button></footer>`;
    if (!sheet.isConnected) selectElement("main").append(sheet);
    sheet.focus({ preventScroll: true });
    stages.setCard();
  }
  function removeSheet(restore = false) {
    if (!sheet.isConnected) return;
    sheet.remove();
    sheet.replaceChildren();
    stages.setCard();
    if (restore) gear.focus({ preventScroll: true });
  }
  function showPage(title, html) {
    showSheet(title, '<div class="sheet-body">' + html + "</div>");
  }
  var sheet;
  var init_sheet = __esm({
    "reader/sheet.js"() {
      init_context();
      init_html();
      sheet = document.createElement("aside");
      sheet.className = "collection-page";
      sheet.tabIndex = -1;
      sheet.setAttribute("aria-labelledby", "sheet-title");
    }
  });

  // shared/share.js
  async function shareContent(payload, copyText, changed = () => false) {
    const request = ++latestRequest;
    const stale = () => request !== latestRequest || changed() || document.querySelector("dialog[open]");
    try {
      if (navigator.share) {
        await navigator.share(payload);
        return;
      }
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
    if (stale()) return;
    let copied;
    try {
      await navigator.clipboard.writeText(copyText);
      copied = true;
    } catch {
      copied = false;
    }
    if (!stale()) return { copied };
  }
  var latestRequest;
  var init_share = __esm({
    "shared/share.js"() {
      latestRequest = 0;
    }
  });

  // shared/links.js
  function selectionPath(chapter2, verseNumber, language) {
    const verse = verseNumber ? verseNumber + "/" : "";
    const translation = language === "lv" ? "" : language + "/";
    return chapter2.path + verse + translation;
  }
  function selectionHash(verseNumber, language) {
    const verse = verseNumber || "";
    const translation = language === "lv" ? "" : (verse ? "-" : "") + language;
    return verse || translation ? "#" + verse + translation : "";
  }
  function readSelection(address, chapter2, route) {
    const prefix = `#${chapter2.slug}-${chapter2.number}-`;
    const legacy = address.hash.startsWith(prefix) ? address.hash.slice(prefix.length).match(/^(\d+)(?:-([abcd])-(lv|web|kjv))?$/) : null;
    const fragment = address.hash.match(/^#(?:(\d+)(?:-(web|kjv))?|(web|kjv))$/);
    const query = address.searchParams;
    const verse = legacy?.[1] ?? fragment?.[1] ?? query.get("verse") ?? route?.[2];
    const style = legacy?.[2] ?? query.get("style") ?? "c";
    const language = legacy?.[3] ?? fragment?.[2] ?? fragment?.[3] ?? query.get("lang") ?? route?.[3] ?? "lv";
    if (verse !== void 0 && (!/^[1-9]\d*$/.test(verse) || Number(verse) > chapter2.panels.length)) return null;
    if (!/^[abcd]$/.test(style) || !["lv", "web", "kjv"].includes(language)) return null;
    return { verseNumber: Number(verse ?? 0), language };
  }
  function translationLabel(language) {
    return language === "lv" ? "" : " · " + language.toUpperCase();
  }
  function shareTitle(chapter2, verseNumber, language) {
    const panel = chapter2.panels[verseNumber - 1];
    const title = verseNumber ? panel.title + " · " + panel.reference : chapter2.title + " · " + chapter2.heading;
    return title + translationLabel(language);
  }
  function readerTitle(title) {
    return title + " | Bībeles stāsti";
  }
  var chapterPattern;
  var init_links = __esm({
    "shared/links.js"() {
      chapterPattern = /^([a-z][a-z0-9-]*\/[1-9]\d*\/)(?:([1-9]\d*)\/)?(?:(web|kjv)\/)?$/;
    }
  });

  // shared/navigation.js
  function libraryAddress() {
    if (!online) return null;
    if (marker?.dataset.public) return marker.dataset.public;
    const address = new URL(libraryRoot || location.href, location.origin);
    address.search = "";
    address.hash = "";
    return address.href;
  }
  function updateNavigation() {
    if (!libraryRoot) return;
    for (const link of document.querySelectorAll("a[data-chapter]")) {
      link.href = libraryRoot + link.dataset.chapter;
    }
  }
  function currentSelection(chapter2) {
    const address = new URL(location.href);
    const route = libraryRoot ? chapterPattern.exec(address.pathname.slice(libraryRoot.length)) : null;
    return readSelection(address, chapter2, route);
  }
  function readerAddress(chapter2, verseNumber, language, sharing = false) {
    if (sharing && !online) return null;
    if (libraryRoot) {
      const root = sharing ? libraryAddress() : libraryRoot;
      return new URL(root + selectionPath(chapter2, verseNumber, language), location.origin).href;
    }
    const address = new URL(location.href);
    address.search = "";
    address.hash = selectionHash(verseNumber, language);
    return address.href;
  }
  var marker, online, libraryRoot;
  var init_navigation = __esm({
    "shared/navigation.js"() {
      init_links();
      marker = document.querySelector('meta[name="library-root"]');
      online = /^https?:$/.test(location.protocol);
      libraryRoot = online ? marker?.content : null;
    }
  });

  // reader/share.js
  async function share(verseNumber) {
    const { panels: panels5, verses: verses2 } = chapter;
    const { language, currentVerse } = state;
    const title = shareTitle(chapter, verseNumber, language);
    const text = verseNumber ? verses2[language][verseNumber - 1] : panels5[0].beats[0];
    const url = readerAddress(chapter, verseNumber, language, true);
    const page = sheet.firstElementChild;
    const changed = () => page !== sheet.firstElementChild || currentVerse !== state.currentVerse || language !== state.language || !menu.hidden;
    const payload = { title, text };
    if (url) payload.url = url;
    const full = [title, text, url].filter(Boolean).join("\n");
    const fallback = await shareContent(payload, full, changed);
    if (!fallback) return;
    showPage(
      fallback.copied ? "Nokopēts" : "Dalīties",
      `<p>${url ? "Komiksa saite" : "Šai kopijai nav publiskas adreses. Vari nosūtīt tekstu."}</p><textarea aria-label="Kopīgojamais teksts" readonly></textarea>`
    );
    const area = sheet.querySelector("textarea");
    area.value = full;
    area.focus({ preventScroll: true });
    area.select();
  }
  var init_share2 = __esm({
    "reader/share.js"() {
      init_context();
      init_sheet();
      init_share();
      init_navigation();
      init_links();
    }
  });

  // reader/settings.js
  function renderLanguageSelector() {
    return '<select aria-label="Bībeles tulkojums" class="lang">' + Object.entries(translations).map(
      ([optionName, title]) => `<option value="${optionName}" ${state.language === optionName ? "selected" : ""}>${title}</option>`
    ).join("") + "</select>";
  }
  function updateSettingsForm() {
    if (!selectElement("#clock")) return;
    showHour();
    for (const [optionName, auto] of [
      ["season", state.autoSeason],
      ["weather", state.autoWeather]
    ]) {
      const select = selectElement("#" + optionName);
      const value = state[optionName];
      const label = auto ? "Auto · " + select.querySelector('[value="' + value + '"]').textContent : "Automātiski";
      if (select.options[0].textContent !== label) select.options[0].textContent = label;
      select.value = auto ? "auto" : value;
    }
    selectElement("#local-weather").hidden = !state.autoWeather;
    const locate = selectElement("#locate");
    const available2 = canLocate();
    if (document.activeElement === locate && weatherRequest)
      selectElement("#weather").focus({ preventScroll: true });
    locate.disabled = !!weatherRequest;
    locate.hidden = !available2 || !!weatherDue && !weatherError;
    locate.textContent = weatherError ? "Mēģināt vēlreiz" : "Izmantot manu atrašanās vietu";
    let message = "Lai redzētu vietējos laikapstākļus, atļauj noteikt atrašanās vietu.";
    if (!available2) message = "Šeit nevar noteikt atrašanās vietu. Laikapstākļi atbilst stāstam.";
    else if (weatherRequest) message = "Ielādē vietējos laikapstākļus…";
    else if (weatherError) message = weatherError + " Laikapstākļi atbilst stāstam.";
    else if (weatherDue) message = "Komikss pārbauda vietējos laikapstākļus ik pēc 30 minūtēm.";
    if (selectElement("#weather-status").textContent !== message)
      selectElement("#weather-status").textContent = message;
    selectElement("#weather-info").hidden = !available2;
  }
  function showHour() {
    selectElement("#live").checked = state.live;
    const minutes = Math.round((state.hour ?? panels2[state.currentVerse - 1].hour) * 60);
    selectElement("#clock").value = minutes;
    selectElement("#hour").textContent = state.hour === null ? "Pēc stāsta" : new Date(minutes * 6e4).toISOString().slice(11, 16);
    selectElement("#live-label").textContent = state.zone === "Europe/Riga" ? "Sekot Rīgas laikam" : "Sekot vietējam laikam";
  }
  function showOptions() {
    showPage(
      "Ainas iestatījumi",
      `<small>${escapeHtml(verseReference(state.currentVerse))}</small>
 <label class="version translation">Pantu tulkojums ${renderLanguageSelector()}</label>
 <hr><label>Diennakts laiks <output id="hour"></output>
 <input id="clock" type="range" min="0" max="1439" step="1"></label>
 <label class="follow"><input id="live" type="checkbox"> <span id="live-label"></span></label>
 <label class="version">Gadalaiks <select id="season"><option value="auto">Auto</option><option value="spring">Pavasaris</option><option value="summer">Vasara</option><option value="fall">Rudens</option><option value="winter">Ziema</option></select></label>
 <label class="version">Laikapstākļi <select id="weather"><option value="auto">Auto</option><option value="story">Pēc stāsta</option><option value="sun">Skaidrs</option><option value="cloud">Mākoņains</option><option value="mist">Migla</option><option value="rain">Lietus</option><option value="storm">Negaiss</option><option value="snow">Sniegs</option></select></label>
 <div id="local-weather">
 <p id="weather-status" role="status"></p>
 <p id="weather-info"><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> saņems tavas aptuvenās koordinātas. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p>
 <button id="locate"></button></div>
 <button id="reset">Pēc stāsta</button>`
    );
    updateSettingsForm();
    let scheduledFrame;
    selectElement("#live").onchange = (event) => {
      state.live = event.target.checked;
      updateLocalTime();
    };
    selectElement("#clock").oninput = (event) => {
      state.live = false;
      state.hour = Number(event.target.value) / 60;
      scheduleClock();
      showHour();
      cancelAnimationFrame(scheduledFrame);
      scheduledFrame = requestAnimationFrame(stages.update);
    };
    selectElement("#season").onchange = (event) => {
      state.autoSeason = event.target.value === "auto";
      if (!state.autoSeason) state.season = event.target.value;
      updateLocalTime({ redraw: true });
    };
    selectElement("#weather").onchange = (event) => chooseWeather(event.target.value);
    selectElement("#locate").onclick = requestWeather;
    selectElement("#reset").onclick = () => {
      Object.assign(state, { season: "summer", autoSeason: false, hour: null, live: false });
      chooseWeather("story");
    };
  }
  var panels2, translations;
  var init_settings = __esm({
    "reader/settings.js"() {
      init_context();
      init_sheet();
      init_html();
      init_conditions();
      ({ panels: panels2 } = chapter);
      translations = { lv: "Latviešu · manuskripts", kjv: "English · KJV", web: "English · WEB" };
      document.addEventListener("conditionschange", updateSettingsForm);
    }
  });

  // reader/contents.js
  function showContents() {
    const sections2 = chapter.sections.map(({ firstVerse, lastVerse, title, introduction }) => {
      const buttons = chapter.panels.slice(firstVerse - 1, lastVerse).map(
        ({ verseNumber }) => `<button data-go="${verseNumber}" aria-current="${state.currentVerse === verseNumber}">${verseNumber}</button>`
      );
      return `<h3>${escapeHtml(title)}</h3><p>${escapeHtml(introduction)}</p><div class="jump">${buttons.join("")}</div>`;
    });
    showPage(chapter.title, sections2.join(""));
  }
  var init_contents = __esm({
    "reader/contents.js"() {
      init_context();
      init_sheet();
      init_html();
    }
  });

  // reader/engine/drawing.js
  function createRandom(initialSeed) {
    let seed = initialSeed;
    return function nextRandom() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
  }
  function drawPolygon(context, color, points) {
    context.fillStyle = color;
    context.beginPath();
    for (const point of points) context.lineTo(...point);
    context.closePath();
    context.fill();
  }
  function addColorStops(gradient, colors) {
    colors.forEach((channel, index) => gradient.addColorStop(index / (colors.length - 1), channel));
    return gradient;
  }
  function drawDisk(context, positionX, positionY, radius, color) {
    context.fillStyle = color;
    context.beginPath();
    context.arc(positionX, positionY, radius, 0, 2 * Math.PI);
    context.fill();
  }
  function blend(startColor, endColor, amount) {
    const parseChannels = (color) => [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16));
    const end = parseChannels(endColor);
    return "#" + parseChannels(startColor).map(
      (channel, index) => Math.round(channel + (end[index] - channel) * clamp(amount)).toString(16).padStart(2, "0")
    ).join("");
  }
  var clamp;
  var init_drawing = __esm({
    "reader/engine/drawing.js"() {
      clamp = (value) => Math.min(1, Math.max(0, value));
    }
  });

  // reader/engine/sky.js
  function drawStars(context, nextRandom, darkness, cloudCover) {
    for (let index = 0; index < 870; index++) {
      let pointX = nextRandom() * 800, pointY = index < 440 ? nextRandom() * 362 : 290 - pointX * 0.53 + (nextRandom() + nextRandom() - 1) * 120;
      context.globalAlpha = darkness * nextRandom() * (1 - 0.86 * cloudCover);
      drawDisk(context, pointX, pointY, nextRandom() ** 4 * 1.6 + 0.4, "#dbedff");
      if (index % 42 === 0)
        drawPolygon(context, "#ffffff", [
          [pointX - 1, pointY],
          [pointX, pointY - 7],
          [pointX + 1, pointY],
          [pointX, pointY + 7]
        ]);
    }
  }
  function drawClouds({ landContext, palette, darkness, cloudCover, verseNumber, cameraX, cameraY }) {
    const lit = blend("#fffbed", palette[2], Math.max(darkness, cloudCover));
    const shade = blend("#a1c9de", palette[1], 0.28 + darkness * 0.67);
    const nextRandom = createRandom(726 + verseNumber * 37);
    const cloud = (positionX, positionY, width2, height) => {
      landContext.save();
      landContext.translate(positionX - cameraX * 0.034, positionY - cameraY * 0.034);
      landContext.scale(width2 / 300, height / 130);
      const clumps = [];
      for (let index = 0; index < 38; index++) {
        const offsetX = nextRandom() * 280, arch = Math.sin(offsetX / 280 * Math.PI), radius = (0.15 + arch) * nextRandom() * 50 + 8;
        clumps.push([offsetX, -arch * (37 + nextRandom() * 39) + 10, radius]);
      }
      for (const [offsetX, offsetY, radius] of clumps) {
        drawDisk(landContext, offsetX, offsetY - 5, radius + 1, lit);
        for (let stepIndex = 0; stepIndex < 4; stepIndex++)
          drawDisk(
            landContext,
            offsetX + (nextRandom() - 0.5) * radius * 1.7,
            offsetY - radius * 0.78,
            nextRandom() * radius * 0.33,
            lit
          );
      }
      landContext.fillStyle = lit;
      landContext.fillRect(22, -40, 250, 42);
      landContext.globalAlpha = 0.62;
      for (const [offsetX, offsetY, radius] of clumps) {
        drawDisk(landContext, offsetX - 3, offsetY + 15, radius * 0.83, shade);
        for (let index = 0; index < 6; index++)
          drawDisk(
            landContext,
            offsetX + (nextRandom() - 0.5) * radius * 1.52,
            offsetY - radius * 0.55 + nextRandom() * 12,
            radius * (0.09 + 0.18 * nextRandom()),
            shade
          );
      }
      landContext.globalAlpha = 0.57;
      for (let index = 0; index < 40; index++) {
        const offsetX = nextRandom() * 340 - 20, offsetY = nextRandom() * 33 - 6;
        drawPolygon(landContext, index % 3 === 0 ? lit : shade, [
          [offsetX - 64, offsetY + 6],
          [offsetX, offsetY - 6],
          [offsetX + 80, offsetY - 4],
          [offsetX + 13, offsetY + 1]
        ]);
      }
      landContext.restore();
    };
    cloud(-154, 175, 236, 93);
    cloud(427, 87, 565, 158);
    cloud(217, 222, 386, 87);
    cloud(-75, 268, 168, 41);
    cloud(527, 263, 338, 59);
    if (cloudCover > 0.38) cloud(-115, 125, 530, 184);
  }
  function drawSky(view) {
    const { landContext, palette, darkness, cloudCover, lightX, lightY, lowSun, altitude, daylight } = view;
    const nextRandom = createRandom(414);
    const context = landContext;
    context.fillStyle = addColorStops(context.createLinearGradient(0, 0, 0, 430), palette.slice(1, 4));
    context.fillRect(0, 0, 800, 1e3);
    const positionX = lightX, positionY = lightY;
    if (darkness > 0) {
      drawStars(context, nextRandom, darkness, cloudCover);
    }
    context.globalAlpha = lowSun ? 0 : 1 - cloudCover * 0.96;
    const moon = altitude < 0;
    const glow = addColorStops(
      context.createRadialGradient(positionX, positionY, 15, positionX, positionY, moon ? 190 : 310),
      moon ? ["#a4efffbc", "#578dfb49", "#179cec00"] : ["#ffffcc", blend("#ffcb5a", "#ffeeb3", daylight) + "99", "#ff904400"]
    );
    context.fillStyle = glow;
    context.fillRect(0, 0, 800, 640);
    if (!moon)
      for (let index = 0; index < 30; index++) {
        let edge = nextRandom() * 1400 - 600;
        drawPolygon(context, "#fff4b211", [
          [positionX, positionY],
          [edge, -10],
          [edge + nextRandom() * 60, -10]
        ]);
      }
    if (moon) {
      drawDisk(context, positionX, positionY, 44, "#e1faff");
      drawDisk(context, positionX + 3, positionY - 2, 40, "#bde6ff");
      const marks = [
        [-13, -11, 11],
        [14, 17, 9],
        [4, 21, 6],
        [-19, 7, 5],
        [9, -19, 8],
        [21, -8, 4],
        [25, 10, 3]
      ];
      for (const [offsetX, offsetY, radius] of marks) {
        drawDisk(context, positionX + offsetX, positionY + offsetY, radius, "#82c4f16e");
        drawDisk(context, positionX + offsetX + 2, positionY + offsetY + 1, radius * 0.79, "#c7e9f98a");
      }
    } else {
      drawDisk(context, positionX, positionY, 56 - daylight * 14, "#fffadc");
      drawDisk(context, positionX, positionY, 49 - daylight * 14, "#ffffed");
    }
    context.globalAlpha = 1;
    drawClouds(view);
  }
  var init_sky = __esm({
    "reader/engine/sky.js"() {
      init_drawing();
    }
  });

  // reader/engine/lighting.js
  function skyColors(hour, season, weather) {
    const phase = Math.PI * (hour - 6) / 12;
    const altitude = Math.sin(phase);
    const darkness = clamp((0.02 - altitude) * 3.2);
    const daylight = clamp((altitude - 0.13) * 2.1);
    const cloudCover = { sun: 0, cloud: 0.54, mist: 0.36, rain: 0.72, storm: 1, snow: 0.52 }[weather];
    const lightX = 181 - 67 * Math.cos(phase) * Math.sin(phase);
    const lightY = 336 - Math.abs(altitude) * 241;
    const noon = ["#094183", "#3aace2", "#fff8dd", ...seasons[season], "#18182a", "#fff3bf"];
    const dusk = [
      "#2986c5",
      "#91d8eb",
      "#ffedaf",
      "#94baca",
      "#729b9d",
      "#5f9469",
      "#457152",
      "#293c44",
      "#ffedaf"
    ];
    if (hour > 12) {
      dusk[0] = blend(dusk[0], "#270c57", 0.53);
      dusk[1] = blend(dusk[1], "#ff492e", 0.59);
      dusk[2] = "#ff9939";
    }
    const amount = { winter: 0.81, spring: 0.59, fall: 0.62, summer: 0 }[season];
    const palette = [
      null,
      ...dusk.map((color, index) => {
        let base = blend(color, noon[index], index >= 3 && index <= 6 ? Math.max(daylight, amount) : daylight);
        base = blend(base, clouds[index], cloudCover * (index < 3 ? 1 : 0.76));
        return blend(base, night[index], darkness * (index >= 3 && index <= 6 ? 0.93 : 1));
      })
    ];
    return { palette, darkness, daylight, cloudCover, altitude, lightX, lightY };
  }
  function calculateLighting(lighting, hour, season, weather) {
    const colors = skyColors(hour, season, weather);
    const { darkness, cloudCover, daylight } = colors;
    const red = 1 - 0.49 * darkness - 0.28 * cloudCover + 0.18 * darkness * cloudCover + 0.04 * daylight, green = 1 - 0.4 * darkness - 0.16 * cloudCover + 0.11 * darkness * cloudCover, blue = 1 - 0.1 * darkness - 0.07 * cloudCover;
    const cool = darkness * 0.18 + cloudCover * 0.08;
    lighting.setAttribute(
      "values",
      [
        red,
        0,
        0,
        0,
        0.03 * darkness,
        0,
        green,
        0,
        0,
        0.04 * darkness,
        cool * 0.5,
        cool * 0.55,
        blue,
        0,
        0.09 * darkness,
        0,
        0,
        0,
        1,
        0
      ].join(" ")
    );
    return colors;
  }
  var seasons, night, clouds;
  var init_lighting = __esm({
    "reader/engine/lighting.js"() {
      init_drawing();
      seasons = {
        spring: ["#dae79b", "#9eb262", "#428577", "#214b59"],
        summer: ["#ffe495", "#e7a44d", "#b66442", "#643251"],
        fall: ["#ffd46a", "#e47c27", "#9b3829", "#57203b"],
        winter: ["#e8fdff", "#9dc6d9", "#6588b2", "#393e67"]
      };
      night = [
        "#090e31",
        "#23246d",
        "#8b65a1",
        "#5053a0",
        "#363883",
        "#27285d",
        "#181646",
        "#090a25",
        "#a1eaff"
      ];
      clouds = [
        "#192841",
        "#53627b",
        "#b0c6d1",
        "#859baf",
        "#5d7087",
        "#3e4d68",
        "#242a45",
        "#10132c",
        "#a5d3db"
      ];
    }
  });

  // reader/engine/grove.js
  function drawLeaves(landContext, pointX, pointY, colors, spring, nextRandom) {
    for (let index = 0; index < 17; index++) {
      const leafAngle = nextRandom() * 6.28, offsetX = nextRandom() * 28, offsetY = nextRandom() * 21;
      const leafX = pointX + Math.cos(leafAngle) * offsetX, leafY = pointY + Math.sin(leafAngle) * offsetY;
      const color = colors[index < 8 ? 0 : index < 14 ? 1 : 2];
      if (spring) drawDisk(landContext, leafX, leafY, 2 + nextRandom() * 5, color);
      else
        drawPolygon(landContext, color, [
          [leafX, leafY],
          [leafX + 6, leafY - 7],
          [leafX + 13, leafY - 8],
          [leafX + 8, leafY - 2]
        ]);
    }
  }
  function drawGrove({ landContext, palette, cameraX, cameraY, cloudCover, darkness, season, weather }) {
    const nextRandom = createRandom(931);
    const spring = season === "spring", fall = season === "fall", winter = season === "winter";
    const leaves = spring ? ["#c63457", "#ffd5c1", "#fff1e0"] : fall ? ["#9c242a", "#ff6d17", "#ffd83c"] : ["#234442", "#697b49", "#ffcf69"];
    const colors = leaves.map((color) => blend(color, palette[7], darkness * 0.65 + cloudCover * 0.27));
    landContext.save();
    landContext.translate(-cameraX * 0.33, -cameraY * 0.32);
    function branch(positionX, positionY, angle, size, depth) {
      const pointX = positionX + Math.cos(angle) * size, pointY = positionY + Math.sin(angle) * size, width2 = size * 0.07;
      drawPolygon(landContext, palette[8], [
        [positionX - width2, positionY],
        [positionX + width2, positionY + 2],
        [pointX + width2 * 0.6, pointY],
        [pointX - width2 * 0.7, pointY]
      ]);
      if (winter || weather === "snow")
        drawPolygon(landContext, palette[9] + "bd", [
          [positionX - width2, positionY],
          [pointX - width2 * 0.7, pointY],
          [positionX - width2 * 0.68, positionY + 3]
        ]);
      if (depth > 0) {
        branch(
          pointX,
          pointY,
          angle - 0.18 - nextRandom() * 0.52,
          size * (0.58 + nextRandom() * 0.21),
          depth - 1
        );
        branch(
          pointX,
          pointY,
          angle + 0.19 + nextRandom() * 0.6,
          size * (0.63 + nextRandom() * 0.17),
          depth - 1
        );
      } else if (!winter) {
        drawLeaves(landContext, pointX, pointY, colors, spring, nextRandom);
      }
    }
    branch(-53, 705, -1.12, 97, 5);
    branch(-30, 663, -0.73, 82, 4);
    landContext.restore();
  }
  var init_grove = __esm({
    "reader/engine/grove.js"() {
      init_drawing();
    }
  });

  // reader/engine/valley.js
  function drawTrees(landContext, line, layer, nextRandom, tint, gold, hillside) {
    for (let index = 0; index < 480; index++) {
      const [pointX, pointY] = line[Math.floor(nextRandom() * 139)];
      const positionX = pointX + nextRandom() * 7, positionY = pointY + nextRandom() ** 2 * 42, height = (nextRandom() + 0.17) * (6 + layer * 4);
      if (index % 11 === 0) {
        landContext.fillStyle = tint;
        landContext.beginPath();
        landContext.ellipse(positionX, positionY - height, height * 0.28, height * 1.5, 0, 0, 2 * Math.PI);
        landContext.fill();
      } else {
        drawDisk(landContext, positionX, positionY, height * 0.44, tint);
        drawDisk(landContext, positionX + 2, positionY - height * 0.33, height * 0.32, hillside);
        landContext.fillStyle = gold + "88";
        landContext.fillRect(positionX + 2, positionY - height * 0.58, 2, 1.3);
      }
    }
  }
  function drawRidge({ landContext, palette, viewpoint, cameraX, cameraY, icy, gold, nextRandom }, layer, edges) {
    const tone = palette[4 + Math.min(3, layer)];
    const surface = addColorStops(landContext.createLinearGradient(0, 245 + layer * 67, 0, 500 + layer * 70), [
      tone,
      blend(tone, palette[3], 0.6)
    ]);
    const line = [];
    for (let index = 1; index < edges.length; index++) {
      const [previousX, previousY] = edges[index - 1], [pointX, pointY] = edges[index];
      for (let sampleX = previousX; sampleX < pointX; sampleX += 3) {
        const fraction = (sampleX - previousX) / (pointX - previousX);
        const height = previousY + (pointY - previousY) * fraction + 46 * Math.sin(sampleX * 9e-3 + viewpoint + layer) + Math.sin(fraction * Math.PI) * (10 * Math.sin(sampleX * 0.074) + 4 * Math.cos(sampleX * 0.16)) + nextRandom() * 5;
        line.push([sampleX - cameraX * (layer + 1) * 0.059, height - cameraY * (layer + 1) * 0.039]);
      }
    }
    landContext.save();
    drawPolygon(landContext, surface, [...line, [955, 820], [-115, 820]]);
    landContext.clip();
    const highlight = blend(tone, gold, icy ? 0.7 : 0.33), shadow = blend(tone, palette[8], 0.23);
    for (let index = 0; index < line.length - 10; index += 2) {
      const [pointX, pointY] = line[index], [positionX, positionY] = line[index + 8];
      const length = 12 + nextRandom() * 65;
      const offsetX = (pointX < 200 ? -1 : 1) * length * (0.23 + nextRandom() * 0.78);
      const sunSide = (positionY - pointY) * (200 - pointX) > 0;
      landContext.globalAlpha = 0.23 + nextRandom() * 0.37;
      drawPolygon(landContext, sunSide ? highlight : shadow, [
        [pointX, pointY - 1],
        [positionX, positionY - 2],
        [positionX + offsetX, positionY + length * 0.59],
        [pointX + offsetX * 0.5, pointY + length]
      ]);
      if (icy && pointY < 396)
        drawPolygon(landContext, "#fcffff", [
          [pointX, pointY - 4],
          [positionX, positionY - 4],
          [positionX - 8, positionY + 12 + nextRandom() * 24],
          [pointX + 3, pointY + 8]
        ]);
    }
    for (let index = 0; index < 630; index++) {
      const [pointX, pointY] = line[Math.floor(nextRandom() * line.length)], depth = nextRandom() * 120;
      landContext.globalAlpha = nextRandom() * 0.43;
      drawDisk(landContext, pointX, pointY + depth, nextRandom() * 6 + 0.6, index % 2 ? tone : highlight);
    }
    landContext.restore();
  }
  function drawRiver({ landContext, cameraX, cameraY, gold, palette, nextRandom, darkness }) {
    const riverColor = blend("#51accc", palette[5], 0.15 + darkness * 0.8);
    const bank = (progress) => [
      184 + Math.sin(18 * progress - 1.6) * (12 + 137 * progress) + progress * 18 - cameraX * progress * 0.32,
      393 + 300 * progress - cameraY * progress * 0.31
    ];
    const right = [], left = [];
    for (let index = 0; index <= 200; index++) {
      const progress = index / 200, [positionX, positionY] = bank(progress), width2 = 3 + Math.pow(progress, 1.3) * 38 + nextRandom() * 3;
      right.push([positionX + width2, positionY]);
      left.unshift([positionX - width2, positionY]);
    }
    drawPolygon(
      landContext,
      addColorStops(landContext.createLinearGradient(0, 400, 0, 620), [palette[9], riverColor, palette[9]]),
      right.concat(left)
    );
    for (let index = 0; index < 155; index++) {
      const progress = nextRandom(), [positionX, positionY] = bank(progress);
      landContext.fillStyle = index % 3 === 0 ? gold : palette[9];
      landContext.fillRect(
        positionX + (nextRandom() - 0.5) * progress * 54,
        positionY,
        1 + nextRandom() * 16 * progress,
        1 + nextRandom()
      );
    }
  }
  function drawHills({ landContext, tint, nextRandom, gold, palette, viewpoint }) {
    for (let layer = 0; layer < 3; layer++) {
      const line = [];
      for (let positionX = -90; positionX <= 900; positionX += 4)
        line.push([
          positionX,
          505 + 41 * layer + 43 * Math.sin(positionX * 0.016 + viewpoint + layer * 0.51) + nextRandom() * 8
        ]);
      const hillside = blend(palette[6], palette[7], 0.28 * layer);
      drawPolygon(
        landContext,
        hillside,
        line.concat([
          [900, 810],
          [-90, 810]
        ])
      );
      drawTrees(landContext, line, layer, nextRandom, tint, gold, hillside);
    }
  }
  function drawValley(view) {
    const { landContext, verseNumber, palette, season, weather, lightX, lightY } = view;
    const nextRandom = createRandom(491 + verseNumber * 29);
    const icy = season === "winter" || weather === "snow";
    const gold = blend(palette[9], palette[3], 0.24);
    const tint = blend(palette[5], palette[8], 0.28);
    const terrain = { ...view, nextRandom, icy, gold, tint };
    drawRidge(terrain, 0, [
      [-70, 235],
      [28, 275],
      [76, 296],
      [122, 342],
      [203, 367],
      [265, 328],
      [363, 266],
      [439, 303],
      [560, 224],
      [900, 308]
    ]);
    drawRidge(terrain, 1, [
      [-70, 302],
      [11, 312],
      [64, 361],
      [110, 365],
      [188, 397],
      [287, 364],
      [374, 339],
      [465, 317],
      [700, 310],
      [900, 245]
    ]);
    drawRiver(terrain);
    drawRidge(terrain, 2, [
      [-75, 346],
      [-6, 374],
      [40, 411],
      [71, 440],
      [113, 472],
      [171, 494],
      [220, 517],
      [297, 465],
      [395, 422],
      [664, 356],
      [904, 339]
    ]);
    for (let index = 0; index < 145; index++) {
      const positionX = nextRandom() * 123 - 18, positionY = 413 + positionX * 0.6 + nextRandom() * 49;
      const width2 = 4 + nextRandom() * 9, height = 4 + nextRandom() * 8;
      landContext.fillStyle = tint;
      landContext.fillRect(positionX, positionY, width2, height);
      landContext.fillStyle = blend(gold, palette[6], 0.15);
      landContext.fillRect(positionX + width2 * 0.58, positionY, width2 * 0.55, height);
      landContext.fillStyle = palette[9];
      landContext.fillRect(positionX - 1, positionY - 2, width2 * 1.25, 2);
      landContext.fillStyle = palette[8];
      landContext.fillRect(positionX + width2 * 0.7, positionY + height * 0.45, width2 * 0.17, height * 0.55);
    }
    drawHills(terrain);
    const glow = addColorStops(landContext.createRadialGradient(lightX, lightY, 20, lightX, lightY, 335), [
      gold + "9a",
      gold + "00"
    ]);
    landContext.fillStyle = glow;
    landContext.fillRect(0, 204, 630, 550);
  }
  var init_valley = __esm({
    "reader/engine/valley.js"() {
      init_drawing();
    }
  });

  // reader/engine/pilgrims.js
  function vertex(positionX, positionY, distance) {
    return [(positionX - 400) * distance, (positionY - 370) * distance, distance];
  }
  function drawTravelers({ landContext, palette, darkness }, nextRandom, ground, road) {
    for (let travelerIndex = 0; travelerIndex < 28; travelerIndex++) {
      let progress = Math.pow(travelerIndex / 28, 1.43), [positionX, positionY] = road(progress);
      let [pointX, pointY] = ground(positionX + (nextRandom() - 0.5) * 60 * progress, positionY);
      let height = (10 + 84 * progress) * (0.68 + 0.45 * nextRandom()), width2 = height * 0.21;
      const color = palette[8];
      drawPolygon(landContext, palette[8] + "66", [
        [pointX - width2, pointY],
        [pointX + width2, pointY],
        [pointX - 2 * width2, pointY + height * 0.45]
      ]);
      drawPolygon(landContext, color, [
        [pointX - width2, pointY - height * 0.1],
        [pointX - width2 * 0.66, pointY - height * 0.71],
        [pointX, pointY - height * 0.9],
        [pointX + width2 * 0.68, pointY - height * 0.7],
        [pointX + width2, pointY - height * 0.1]
      ]);
      drawDisk(landContext, pointX, pointY - height * 0.87, height * 0.118, color);
      drawPolygon(landContext, palette[9], [
        [pointX - width2, pointY - height * 0.1],
        [pointX - width2 * 0.66, pointY - height * 0.72],
        [pointX, pointY - height * 0.82],
        [pointX - width2 * 0.44, pointY - height * 0.65]
      ]);
      landContext.fillStyle = color;
      for (let side of [-1, 1])
        landContext.fillRect(
          pointX + side * 0.43 * width2 - 0.11 * width2,
          pointY - height * 0.2,
          0.25 * width2,
          height * 0.2
        );
      if (darkness > 0.2 && travelerIndex % 3 === 0) {
        const glow = landContext.createRadialGradient(
          pointX + width2,
          pointY - height,
          0,
          pointX + width2,
          pointY - height,
          4 + width2 * 2
        );
        landContext.fillStyle = addColorStops(glow, ["#ffeb99", "#ff7b2244", "#ff762000"]);
        landContext.fillRect(pointX - 40, pointY - height - 47, 99, 94);
        drawDisk(landContext, pointX + width2, pointY - height, 1 + width2 * 0.13, "#fff7b2");
      }
      if (travelerIndex % 6 === 2) {
        landContext.fillRect(pointX + width2, pointY - height * 1.23, Math.max(1, width2 * 0.12), height * 1.23);
        drawPolygon(landContext, palette[6], [
          [pointX + width2, pointY - height * 1.23],
          [pointX + width2 * 3.1, pointY - height * 1.4],
          [pointX + width2 * 2.7, pointY - height * 1.19],
          [pointX + width2 * 3, pointY - height * 1.13],
          [pointX + width2, pointY - height * 0.99]
        ]);
      }
    }
  }
  function drawPilgrims(view) {
    const { landContext, palette, cameraX, cameraY, cameraZ } = view;
    function project([positionX, positionY, depth]) {
      const fraction = 1 / (depth - cameraZ);
      return [400 + (positionX - cameraX) * fraction, 370 + (positionY - cameraY) * fraction];
    }
    const nextRandom = createRandom(938);
    const ground = (positionX, positionY) => project(vertex(positionX, positionY, 1 / (0.4 + (positionY - 590) * 165e-5)));
    const road = (progress) => [
      211 - 145 * progress + Math.sin(progress * 12 - 0.6) * (37 + 67 * progress),
      582 + 465 * progress
    ];
    const ridge = [];
    for (let index = -12; index <= 90; index++) {
      const positionX = index * 9;
      ridge.push(
        ground(
          positionX,
          594 + Math.sin(positionX * 0.024) * 17 + Math.abs(positionX - 175) * 0.32 + nextRandom() * 12
        )
      );
    }
    drawPolygon(
      landContext,
      palette[7],
      ridge.concat([
        [920, 1100],
        [-180, 1100]
      ])
    );
    const near = [], far = [];
    for (let index = 0; index <= 120; index++) {
      const progress = index / 120, [positionX, positionY] = road(progress);
      const width2 = 4 + 82 * progress * progress + nextRandom() * 3;
      near.push(ground(positionX + width2, positionY));
      far.unshift(ground(positionX - width2, positionY));
    }
    drawPolygon(
      landContext,
      addColorStops(landContext.createLinearGradient(0, 570, 0, 1020), [palette[5], palette[9], palette[6]]),
      [...near, ...far]
    );
    for (let index = 0; index < 460; index++) {
      const progress = nextRandom(), [positionX, positionY] = road(progress), width2 = 4 + 82 * progress * progress;
      const [pointX, pointY] = ground(
        positionX + (nextRandom() - 0.5) * width2 * 2,
        positionY + nextRandom() * 3
      );
      drawPolygon(landContext, palette[7] + "70", [
        [pointX, pointY],
        [pointX + nextRandom() * 25 * progress, pointY],
        [pointX - 3, pointY - 3 * progress]
      ]);
    }
    drawTravelers(view, nextRandom, ground, road);
    drawBank(landContext, palette, nextRandom, ground);
  }
  function drawBank(landContext, palette, nextRandom, ground) {
    const bank = [];
    for (let index = 0; index <= 60; index++) {
      const positionX = index * 10 - 90, positionY = 843 + 118 * Math.sin(positionX * 0.01) + nextRandom() * 21;
      bank.push(ground(positionX, positionY));
    }
    drawPolygon(
      landContext,
      palette[8],
      bank.concat([
        [590, 1300],
        [-250, 1300]
      ])
    );
    for (const [pointX, pointY] of bank)
      for (let side = 0; side < 4; side++) {
        const height = 10 + nextRandom() * 57;
        drawPolygon(landContext, palette[8], [
          [pointX - 3, pointY + 16],
          [pointX + 8, pointY + 16],
          [pointX - 10 + nextRandom() * 42, pointY - height]
        ]);
      }
  }
  var init_pilgrims = __esm({
    "reader/engine/pilgrims.js"() {
      init_drawing();
    }
  });

  // reader/engine/air.js
  function drawForeground({ airContext, palette, darkness, cloudCover, season, cameraX }, seconds) {
    const lit = blend(palette[9], palette[6], darkness * 0.74 + cloudCover * 0.18);
    const blades = [palette[8], blend(palette[7], palette[8], 0.6), palette[7], blend(palette[7], lit, 0.46)];
    const flower = season === "spring", bare = season === "winter";
    const nextRandom = createRandom(247);
    for (let index = 0; index < 130; index++) {
      const fraction = nextRandom(), positionX = fraction * 350 - 74 - cameraX * 0.5, positionY = 980 + nextRandom() * 74 - 64 * Math.cos(fraction * 4);
      const length = 24 + nextRandom() ** 2 * 115;
      const offsetX = (0.6 - 0.4 * fraction + Math.sin(seconds * 1.6 - fraction * 4) * 0.23) * length;
      const pointX = positionX + offsetX, pointY = positionY - length;
      airContext.fillStyle = blades[index % 4];
      airContext.beginPath();
      airContext.moveTo(positionX - 3, positionY);
      airContext.quadraticCurveTo(positionX, positionY - length * 0.68, pointX, pointY);
      airContext.quadraticCurveTo(positionX + 10, positionY - length * 0.53, positionX + 4, positionY);
      airContext.fill();
      if (bare || index % 7 !== 0) continue;
      const color = flower ? "#ffc9ce" : index % 3 ? "#fff6dd" : "#ffd36a";
      for (let petalIndex = 0; petalIndex < 5; petalIndex++)
        drawDisk(
          airContext,
          pointX + Math.cos(petalIndex * 1.26) * 7,
          pointY + Math.sin(petalIndex * 1.26) * 6,
          4.7,
          color
        );
      drawDisk(airContext, pointX, pointY, 3.8, "#df8a30");
    }
  }
  function drawLightning(airContext, seconds) {
    const flash = clamp(1 - (seconds + 0.03) % 5.7 * 1.5);
    if (flash > 0) {
      airContext.globalAlpha = flash * 0.13;
      airContext.fillStyle = "#caeeff";
      airContext.fillRect(0, 0, 800, 1e3);
      airContext.globalAlpha = flash;
      airContext.save();
      airContext.shadowBlur = 17;
      airContext.shadowColor = "#9bcbff";
      drawPolygon(airContext, "#efffff", [
        [245, 0],
        [175, 100],
        [194, 94],
        [103, 219],
        [133, 210],
        [62, 358],
        [119, 226],
        [83, 238],
        [181, 103],
        [164, 107],
        [233, 0]
      ]);
      drawPolygon(airContext, "#bde6ff", [
        [128, 175],
        [67, 189],
        [70, 206],
        [0, 252],
        [65, 203],
        [62, 186]
      ]);
      airContext.restore();
    }
  }
  function drawPollen(airContext, positionX, positionY, index, seconds, speed, flower, leaves, distance, darkness) {
    if (index % 2 === 0) {
      airContext.save();
      airContext.translate(positionX, positionY);
      airContext.rotate(index + seconds * 2);
      airContext.scale(speed, 0.58 + 0.36 * Math.sin(index + seconds * 3));
      drawPolygon(airContext, flower ? "#ffe9ee" : leaves ? "#ffc253" : "#d6ec8a", [
        [-7, 0],
        [-2, -4],
        [7, -2],
        [4, 2],
        [-1, 4]
      ]);
      airContext.restore();
    } else {
      airContext.globalAlpha = 0.45 + 0.4 * Math.sin(index + seconds * 2);
      drawDisk(
        airContext,
        positionX,
        positionY,
        distance * distance * 3 + 0.4,
        darkness > 0.5 ? "#c3fcff" : "#ffe79d"
      );
    }
  }
  function drawParticles({ airContext, season, weather: kind, cameraX, darkness }, nextRandom, seconds) {
    const storm = kind === "storm";
    const snow = kind === "snow", rain = kind === "rain" || storm;
    const flower = season === "spring", leaves = season === "fall";
    const count = storm ? 425 : rain ? 255 : snow ? 174 : 67;
    for (let index = 0; index < count; index++) {
      const distance = nextRandom(), speed = 0.38 + distance;
      const originX = nextRandom() * 1e3, originY = nextRandom() * 1150;
      airContext.globalAlpha = 0.18 + 0.59 * distance;
      if (rain) {
        const positionX = (originX + seconds * speed * (storm ? 430 : 129)) % 1e3 - 100, positionY = (originY + seconds * speed * 1e3) % 1150 - 90;
        const height = 12 + 36 * distance;
        drawPolygon(airContext, "#c7e4ffb4", [
          [positionX, positionY],
          [positionX + 1 + distance, positionY],
          [positionX + height * (storm ? 0.43 : 0.129), positionY + height]
        ]);
      } else if (snow) {
        const positionX = (originX + speed * 37 * seconds) % 1e3 - 100 + Math.sin(seconds + index) * 23, positionY = (originY + seconds * speed * 74) % 1150 - 80;
        airContext.globalAlpha = 0.42 + 0.52 * distance;
        drawDisk(airContext, positionX, positionY, 1 + 4 * distance * distance, "#f3fcff");
      } else {
        const positionX = (originX + seconds * speed * 45 - cameraX * distance + 1e3) % 1e3 - 100;
        const positionY = (originY + seconds * speed * (flower || leaves ? 35 : 5)) % 1150 - 80 + Math.sin(seconds + index) * 20;
        drawPollen(airContext, positionX, positionY, index, seconds, speed, flower, leaves, distance, darkness);
      }
    }
    airContext.globalAlpha = 1;
  }
  function animateAir(view, seconds) {
    if (view.panel.indoor) return;
    const { airContext, palette, verseNumber, darkness, cloudCover, weather, panel } = view;
    airContext.clearRect(0, 0, 800, 1e3);
    if (panel.foreground) drawForeground(view, seconds);
    const nextRandom = createRandom(785 + verseNumber);
    const kind = weather;
    if (darkness < 0.48 && cloudCover < 0.66)
      for (let index = 0; index < 8; index++) {
        let positionX = 370 - (50 * seconds + nextRandom() * 200 + 160) % 450, positionY = 228 - nextRandom() * 86 - 24 * Math.sin(0.5 * seconds + index * 0.55);
        let width2 = 4 + nextRandom() * 10, height = width2 * Math.sin(seconds * 5 + index);
        drawPolygon(airContext, palette[8], [
          [positionX - width2, positionY - height * 0.65],
          [positionX - 3, positionY - 2],
          [positionX, positionY],
          [positionX + 5, positionY - 3],
          [positionX + width2, positionY - height * 0.8],
          [positionX, positionY + 3]
        ]);
      }
    if (kind === "mist") {
      for (let index = 0; index < 11; index++) {
        let positionX = (seconds * 27 + nextRandom() * 1660) % 1660 - 430, positionY = 290 + nextRandom() * 660;
        airContext.save();
        airContext.translate(positionX, positionY);
        airContext.scale(1, 0.23);
        const glow = airContext.createRadialGradient(0, 0, 0, 0, 0, 440);
        drawDisk(airContext, 0, 0, 440, addColorStops(glow, ["#e7f2ff54", "#edf2ff00"]));
        airContext.restore();
      }
    }
    if (kind === "storm") drawLightning(airContext, seconds);
    drawParticles(view, nextRandom, seconds);
  }
  var init_air = __esm({
    "reader/engine/air.js"() {
      init_drawing();
    }
  });

  // reader/engine/landscape.js
  function renderLandscape(landContext, airContext, lighting, panel, hour, season, weather) {
    const verseNumber = panel.verseNumber;
    const colors = calculateLighting(lighting, hour, season, weather);
    const { palette, darkness, cloudCover, altitude } = colors;
    const lowSun = panel.lowSunX !== void 0 && altitude >= 0 && altitude < 0.25;
    const viewpoint = verseNumber * 2.39;
    const cameraX = Math.sin(verseNumber * 3) * 52, cameraY = Math.cos(verseNumber) * 14, cameraZ = -0.03 * (verseNumber % 4);
    const view = {
      ...colors,
      landContext,
      airContext,
      panel,
      verseNumber,
      season,
      weather,
      viewpoint,
      cameraX,
      cameraY,
      cameraZ,
      lowSun
    };
    drawSky(view);
    landContext.save();
    if (panel.mirror) {
      landContext.translate(800, 0);
      landContext.scale(-1, 1);
    }
    drawValley(view);
    landContext.restore();
    if (lowSun) {
      const positionX = panel.lowSunX;
      landContext.globalAlpha = 1 - cloudCover;
      drawDisk(landContext, positionX, 396, 76, palette[9]);
      landContext.globalAlpha = 1;
    }
    landContext.fillStyle = addColorStops(landContext.createLinearGradient(0, 120, 0, 660), [
      palette[3] + "00",
      palette[3] + "1c",
      palette[3] + "4f",
      palette[3] + "08",
      palette[3] + "00"
    ]);
    landContext.fillRect(0, 120, 800, 560);
    if (weather === "mist" || weather === "snow") {
      const mist = blend("#edf9ff", "#a2b9ec", darkness);
      landContext.globalAlpha = weather === "mist" ? 0.81 : 0.33;
      landContext.fillStyle = addColorStops(landContext.createLinearGradient(0, 180, 0, 770), [
        mist + "00",
        mist + "ff",
        mist + "ef",
        mist + "00"
      ]);
      landContext.fillRect(0, 100, 800, 760);
      landContext.globalAlpha = 1;
    }
    landContext.fillStyle = addColorStops(landContext.createLinearGradient(0, 604, 0, 1e3), [
      palette[7] + "00",
      palette[7],
      palette[8]
    ]);
    landContext.fillRect(0, 604, 800, 396);
    if (panel.pilgrims) drawPilgrims(view);
    if (panel.grove) drawGrove(view);
    return (seconds) => animateAir(view, seconds);
  }
  var init_landscape = __esm({
    "reader/engine/landscape.js"() {
      init_drawing();
      init_sky();
      init_lighting();
      init_grove();
      init_valley();
      init_pilgrims();
      init_air();
    }
  });

  // reader/scene/create-stage.js
  function scopeIllustrationIdentifiers(illustration, scope) {
    return illustration.replace(/\bid="([^"]+)"/g, 'id="' + scope + '$1"').replace(/url\(#([^)]+)\)/g, "url(#" + scope + "$1)").replace(/(href="#)([^"]+)"/g, "$1" + scope + '$2"');
  }
  function createStage(frame, panel, settings, scope = "") {
    const { scene, verseNumber } = panel;
    const figure = chapter.portraits[panel.actor] || "";
    const color = scope + "light" + verseNumber;
    const art = scopeIllustrationIdentifiers(chapter.renderScene(scene), scope + "s" + verseNumber + "-") + scopeIllustrationIdentifiers(figure, scope + "a" + verseNumber + "-");
    frame.innerHTML = `<canvas></canvas><svg width="0" height="0"><defs><filter id="${color}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix"/></filter></defs></svg>
 <div class="art" style="filter:url(#${color})">${art}</div><canvas></canvas>`;
    const layers = [...frame.querySelectorAll("canvas")];
    const width2 = Math.min(1152, Math.ceil(frame.clientWidth * Math.min(devicePixelRatio, 2)));
    const contexts = layers.map((canvas) => {
      canvas.width = width2;
      canvas.height = Math.round(width2 * 1.25);
      const context = canvas.getContext("2d");
      context.setTransform(canvas.width / 800, 0, 0, canvas.height / 1e3, 0, 0);
      return context;
    });
    const lighting = frame.querySelector("feColorMatrix");
    let hour, season, weather, animate, time = 0.9;
    function relight() {
      const nextHour = settings.hour ?? panel.hour;
      const nextWeather = settings.weather === "story" ? panel.weather : settings.weather;
      if (hour === nextHour && season === settings.season && weather === nextWeather) return;
      hour = nextHour;
      season = settings.season;
      weather = nextWeather;
      animate = renderLandscape(...contexts, lighting, panel, hour, season, weather);
      animate(time);
    }
    const illustrations = [...frame.querySelectorAll(".art svg")];
    let running;
    const motion = (play) => {
      if (play === running) return;
      running = play;
      for (const illustration of illustrations)
        play ? illustration.unpauseAnimations() : illustration.pauseAnimations();
      frame.classList.toggle("alive", play);
    };
    motion(false);
    relight();
    return {
      motion,
      relight,
      paint(seconds) {
        if (!running) return;
        time = Math.floor(seconds * 12) / 12;
        animate(time);
      },
      release() {
        motion(false);
        for (const canvas of layers) canvas.width = canvas.height = 0;
        frame.replaceChildren();
      }
    };
  }
  var init_create_stage = __esm({
    "reader/scene/create-stage.js"() {
      init_context();
      init_landscape();
    }
  });

  // reader/scene/pointer-depth.js
  function bindPointerDepth(root) {
    let target, point, animationRequest, resetTimer;
    function resetDepth() {
      cancelAnimationFrame(animationRequest);
      clearTimeout(resetTimer);
      animationRequest = 0;
      if (!target) return;
      target.style.removeProperty("--dx");
      target.style.removeProperty("--dy");
      target.classList.remove("looking");
      target = null;
    }
    function applyPointerOffset() {
      animationRequest = 0;
      if (!target.classList.contains("alive")) return resetDepth();
      const bounds = target.getBoundingClientRect();
      const offset = (ratio) => Math.max(-1, Math.min(1, ratio * 2 - 1));
      target.style.setProperty("--dx", offset((point.clientX - bounds.left) / bounds.width));
      target.style.setProperty("--dy", offset((point.clientY - bounds.top) / bounds.height));
      target.classList.add("looking");
    }
    function trackPointer(event) {
      if (!event.isPrimary) return;
      const isTap = event.pointerType !== "mouse";
      if (isTap !== (event.type === "pointerup")) return;
      const frame = event.target.closest(".frame");
      const picture = frame && !event.target.closest("button") && frame.querySelector(".picture.alive");
      if (picture !== target) resetDepth();
      if (!picture) return;
      target = picture;
      point = event;
      if (!animationRequest) animationRequest = requestAnimationFrame(applyPointerOffset);
      if (isTap) {
        clearTimeout(resetTimer);
        resetTimer = setTimeout(resetDepth, 850);
      }
    }
    root.addEventListener("pointermove", trackPointer);
    root.addEventListener("pointerup", trackPointer);
    root.addEventListener("pointercancel", resetDepth);
    root.addEventListener("pointerout", (event) => {
      if (target && event.pointerType === "mouse" && !target.parentElement.contains(event.relatedTarget))
        resetDepth();
    });
    return (frame) => {
      if (frame === target) resetDepth();
    };
  }
  var init_pointer_depth = __esm({
    "reader/scene/pointer-depth.js"() {
    }
  });

  // reader/scene/stages.js
  function measureFrames(root, frames, articles, card, overlay, progress) {
    const box = root.getBoundingClientRect();
    const positions = frames.map((frame, index) => {
      const bounds = frame.getBoundingClientRect();
      const distance = Math.max(bounds.top - box.bottom, box.top - bounds.bottom);
      const article = articles[index].getBoundingClientRect();
      return { frame, index, distance, top: article.top - box.top };
    });
    const mapOpen = Boolean(document.querySelector(".atlas:modal, .map-view:modal"));
    const covered = mapOpen || card?.viewport.matches(":modal") || overlay.isConnected && overlay.offsetWidth >= root.offsetWidth;
    for (const { frame, index, distance } of positions) {
      const obscured = distance < 0 && positions[index + 1]?.top <= 1;
      if (frame.parentElement.inert !== obscured) frame.parentElement.inert = obscured;
    }
    const atEnd = root.scrollTop + root.clientHeight >= root.scrollHeight - 1;
    const focus = atEnd ? positions.at(-1) : positions.findLast(
      (position, index) => !index || position.top < Math.min(box.height * 0.32, (position.top - positions[index - 1].top) * 0.5)
    );
    progress(focus.index + 1);
    const nearbyFrames = positions.filter((position) => position.distance < 155).sort((first, second) => first.distance - second.distance).slice(0, card ? 5 : 6);
    return { nearbyFrames, covered, mapOpen };
  }
  function releaseDistantFrames(active, nearbyFrames, resetDepth) {
    for (const [frame, view] of active) {
      if (!nearbyFrames.some((position) => position.frame === frame)) {
        resetDepth(frame);
        view.release();
        active.delete(frame);
      }
    }
  }
  function updateVisibleFrames(nearbyFrames, active, resetDepth, settings, covered, play) {
    releaseDistantFrames(active, nearbyFrames, resetDepth);
    let visible = false;
    for (const { frame, index, distance } of nearbyFrames) {
      if (!active.has(frame)) active.set(frame, createStage(frame, chapter.panels[index], settings));
      const view = active.get(frame);
      const inView = !covered && distance < 0 && !frame.parentElement.inert;
      if (inView) {
        visible = true;
        view.relight();
      }
      if (!play || !inView) resetDepth(frame);
      view.motion(play && inView);
    }
    return visible;
  }
  function updateCard(card, settings, play, mapOpen) {
    let cardVisible = false;
    if (card) {
      const pane = card.viewport.getBoundingClientRect();
      const bounds = card.picture.getBoundingClientRect();
      const inView = !mapOpen && bounds.top < pane.bottom && bounds.bottom > pane.top;
      cardVisible = inView && !card.table.classList.contains("reverse-side");
      if (inView && !card.view) card.view = createStage(card.picture, card.panel, settings, "relic-");
      if (cardVisible) card.view.relight();
      card.view?.motion(play && cardVisible);
    }
    return cardVisible;
  }
  function manageStages(root, settings, overlay, progress) {
    const frames = [...root.querySelectorAll(".picture")];
    const articles = frames.map((frame) => frame.closest("article"));
    const active = /* @__PURE__ */ new Map();
    const resetDepth = bindPointerDepth(root);
    let card;
    let animationRequest = 0, layoutRequest = 0, previousTime = 0, elapsedSeconds = 0;
    function animateFrames(now) {
      animationRequest = 0;
      if (now - previousTime > 40) {
        elapsedSeconds += Math.min(0.07, (now - previousTime) / 1e3);
        previousTime = now;
        for (const view of active.values()) view.paint(elapsedSeconds);
        card?.view?.paint(elapsedSeconds);
      }
      if (!settings.paused && !document.hidden) animationRequest = requestAnimationFrame(animateFrames);
    }
    function update() {
      layoutRequest = 0;
      const { nearbyFrames, covered, mapOpen } = measureFrames(root, frames, articles, card, overlay, progress);
      const play = !settings.paused && !document.hidden;
      const visible = updateVisibleFrames(nearbyFrames, active, resetDepth, settings, covered, play);
      const cardVisible = updateCard(card, settings, play, mapOpen);
      const shouldAnimate = play && (visible || cardVisible);
      if (!animationRequest && shouldAnimate) animationRequest = requestAnimationFrame(animateFrames);
      if (animationRequest && !shouldAnimate) {
        cancelAnimationFrame(animationRequest);
        animationRequest = 0;
      }
    }
    function scheduleLayout() {
      if (!layoutRequest) layoutRequest = requestAnimationFrame(update);
    }
    const paneObserver = new ResizeObserver(scheduleLayout);
    function setCard(table, panel, viewport) {
      card?.viewport.removeEventListener("scroll", scheduleLayout);
      paneObserver.disconnect();
      card?.view?.release();
      card = table ? { table, panel, viewport, picture: table.querySelector(".picture") } : null;
      if (card) {
        viewport.addEventListener("scroll", scheduleLayout, { passive: true });
        paneObserver.observe(viewport);
      }
      update();
    }
    function rebuildStages() {
      releaseDistantFrames(active, [], resetDepth);
      setCard(card?.table, card?.panel, card?.viewport);
    }
    const observer = new IntersectionObserver(scheduleLayout, { root, rootMargin: "150px" });
    for (const frame of frames) observer.observe(frame);
    root.addEventListener("scroll", scheduleLayout, { passive: true });
    let width2 = root.clientWidth;
    new ResizeObserver(() => {
      if (width2 !== root.clientWidth) {
        width2 = root.clientWidth;
        rebuildStages();
      } else scheduleLayout();
    }).observe(root);
    document.addEventListener("visibilitychange", scheduleLayout);
    update();
    return { update, setCard };
  }
  var init_stages = __esm({
    "reader/scene/stages.js"() {
      init_context();
      init_create_stage();
      init_pointer_depth();
    }
  });

  // reader/cards/turn.js
  function bindCardTurn(table) {
    const flipButton = table.querySelector("[data-flip]");
    const rotor = table.querySelector(".rotor");
    const front = rotor.firstElementChild, back = rotor.lastElementChild;
    back.inert = true;
    back.setAttribute("aria-hidden", "true");
    let angle = 0, drag;
    function rotateCard(yawAngle, pitch = 0) {
      const turn = Math.sin(yawAngle * Math.PI / 180);
      const scale = 1 - 0.14 * Math.abs(turn);
      rotor.style.transform = "rotateX(" + pitch + "deg) rotateY(" + yawAngle + "deg) scale(" + scale + ")";
      rotor.style.setProperty("--shine", 50 + turn * 48 + "%");
    }
    function finishTurn(nextAngle) {
      angle = nextAngle;
      const reverse = angle % 360 !== 0;
      table.classList.remove("dragging");
      table.classList.toggle("reverse-side", reverse);
      front.inert = reverse;
      back.inert = !reverse;
      front.setAttribute("aria-hidden", String(reverse));
      back.setAttribute("aria-hidden", String(!reverse));
      flipButton.setAttribute("aria-pressed", String(reverse));
      rotateCard(angle);
      stages.update();
    }
    flipButton.onpointerdown = (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      flipButton.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, width: table.clientWidth, yaw: angle };
    };
    flipButton.onpointermove = (event) => {
      if (event.pointerId !== drag?.id) return;
      const horizontalOffset = event.clientX - drag.x;
      if (!drag.moved && Math.abs(horizontalOffset) < 6) return;
      drag.moved = true;
      table.classList.add("dragging");
      drag.yaw = angle + horizontalOffset * 270 / drag.width;
      if (table.closest(".paused") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      rotateCard(drag.yaw, Math.max(-15, Math.min(15, (drag.y - event.clientY) * 0.18)));
    };
    flipButton.onpointerup = flipButton.onpointercancel = flipButton.onlostpointercapture = (event) => {
      if (event.pointerId !== drag?.id) return;
      const nextAngle = drag.moved ? Math.round(drag.yaw / 180) * 180 : angle + 180;
      drag = null;
      finishTurn(event.type === "pointerup" ? nextAngle : angle);
    };
    flipButton.onclick = (event) => {
      if (event.detail === 0) finishTurn(angle + 180);
    };
    flipButton.onkeydown = (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        finishTurn(angle + (event.key === "ArrowRight" ? 180 : -180));
      }
    };
    return () => {
      flipButton.focus({ preventScroll: true });
      finishTurn(angle + 180);
    };
  }
  var cardRim;
  var init_turn = __esm({
    "reader/cards/turn.js"() {
      init_context();
      cardRim = `<div class="card-rim" aria-hidden="true">
 <i></i><i></i>
 ${Array.from({ length: 4 }, (unusedValue, index) => `<span style="transform:rotate(${index * 90}deg)">${"<i></i>".repeat(3)}</span>`).join("")}
</div>`;
    }
  });

  // reader/cards/cards.js
  function updateCardBadges() {
    for (const button of reader.querySelectorAll("[data-card]")) {
      const verseNumber = Number(button.dataset.card);
      const isCollected = collectedCards.has(verseNumber);
      button.classList.toggle("found", isCollected);
      button.setAttribute(
        "aria-label",
        (isCollected ? "Atvērt kartīti" : "Atklāt noslēpumu") + " · " + verseReference(verseNumber)
      );
      button.querySelector("span").textContent = isCollected ? "✓" : "✦";
    }
  }
  function cardSuit(type) {
    return Object.hasOwn(suits, type) ? suits[type] : suits.Notikums;
  }
  function cardColors(type) {
    const [band, gem] = cardSuit(type);
    return "--band:" + band + ";--gem:" + gem;
  }
  function renderCrest(type) {
    return `<span class="crest" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${cardSuit(type)[2]}"/></svg></span>`;
  }
  function renderFiligree() {
    const corner = '<path d="M1 85V16L16 1H85L61 5H23L5 23V62ZM9 56V28L28 9H58L34 13 13 34ZM7 11L11 7 15 11 11 15Z"/><path d="M18 45Q16 18 45 18Q27 26 18 45ZM19 54L24 36 39 21Q34 42 19 54Z"/>';
    return `<svg class="filigree" viewBox="0 0 360 560" aria-hidden="true">
 <defs><linearGradient id="foil" x2=".8" y2="1"><stop stop-color="#fffad1"/><stop offset=".23" stop-color="#b87526"/><stop offset=".4" stop-color="#fff2ae"/><stop offset=".68" stop-color="#ab6322"/><stop offset="1" stop-color="#ffeba4"/></linearGradient></defs>
 <g fill="url(#foil)" stroke="#6b391c" stroke-width=".6">${["", "translate(360) scale(-1 1)", "translate(0 560) scale(1 -1)", "translate(360 560) scale(-1 -1)"].map((transform) => `<g transform="${transform} scale(.8)">${corner}</g>`).join("")}</g>
 <path fill="none" stroke="url(#foil)" stroke-width="1.5" d="M36 8H324L352 36V524L324 552H36L8 524V36Z"/>
 <path fill="none" stroke="#ffe299" d="M77 12H283M77 548H283M12 84V480M348 84V480" stroke-dasharray="2 4"/></svg>`;
  }
  function collectCard(verseNumber) {
    if (collectedCards.has(verseNumber)) return;
    collectedCards.add(verseNumber);
    updateCardBadges();
    try {
      localStorage.setItem(chapter.storageKey, JSON.stringify([...collectedCards]));
    } catch {
      return;
    }
  }
  function renderCardFace({ verseNumber, type, name, number, about, fact }) {
    const panel = panels3[verseNumber - 1];
    return `<div class="turntable">
 <div class="rotor">
 <div class="tcg" style="${cardColors(type)}">
 ${scopeIllustrationIdentifiers(renderFiligree(), "front-")}
 <div class="crown">${renderCrest(type)}<h3>${escapeHtml(name)}</h3><span class="jewel"></span></div>
 <div class="portal ${panel.actor ? "figure" : ""}"><div class="picture" role="img" aria-label="${escapeHtml(panel.description)}"></div></div>
 <div class="ribbon">${escapeHtml(type)}</div>
 <div class="lore"><p>${escapeHtml(about)}</p><div class="rule">✧</div>
 <p>${escapeHtml(fact)}</p></div>
 <div class="imprint"><span>${escapeHtml(verseReference(verseNumber).toLocaleUpperCase("lv"))}</span><b>✦</b><span>${formatCardNumber(number)} / ${cards.length}</span></div>
 </div>
 ${cardRim}
 <div class="card-back" aria-hidden="true">${scopeIllustrationIdentifiers(cardBack, "back-")}</div>
 </div>
 <button data-flip aria-pressed="false" aria-label="Apgriezt kartīti · ${escapeHtml(name)}"></button>
 </div>`;
  }
  function mountCard(pane, item) {
    pane.insertAdjacentHTML("beforeend", renderCardFace(item));
    const table = pane.querySelector(".turntable");
    bindCardTurn(table);
    stages.setCard(table, panels3[item.verseNumber - 1], pane);
    table.querySelector("[data-flip]").focus({ preventScroll: true });
  }
  function openCard(button) {
    const { card, preview } = button.dataset;
    const item = findCard(Number(card || preview));
    if (card) collectCard(item.verseNumber);
    button.focus({ preventScroll: true });
    cardView.setAttribute("aria-label", item.name);
    cardView.innerHTML = `<button data-close-card aria-label="Aizvērt kartīti">×</button>
    ${mapButton(panels3[item.verseNumber - 1].mapKey, "Skatīt kartē")}`;
    cardView.showModal();
    mountCard(cardView, item);
  }
  function releaseCard() {
    if (cardView.open || !cardView.hasChildNodes()) return;
    cardView.replaceChildren();
    stages.setCard();
  }
  function closeCard() {
    cardView.close();
    releaseCard();
  }
  function renderCardThumbnail(card) {
    const { verseNumber, name, number, type } = card;
    const { scene, actor } = panels3[verseNumber - 1];
    const portrait = portraits[actor];
    const illustration = scopeIllustrationIdentifiers(
      portrait || renderScene(scene),
      "mini" + verseNumber + "-"
    );
    const owns = collectedCards.has(verseNumber);
    return `<button class="sample${owns ? " owned" : ""}" data-entry="${verseNumber}" aria-pressed="false" style="${cardColors(type)}">
 <span class="crop ${portrait ? "face" : ""}" aria-hidden="true">${illustration}</span>
 <span class="serial">${formatCardNumber(number)}</span>${owns ? '<span class="seal" aria-label="Atklāts">✦</span>' : ""}
 <span class="label">${escapeHtml(name)}</span><small>${escapeHtml(type)}</small></button>`;
  }
  var panels3, cards, cardBack, portraits, renderScene, collectedCards, suits, formatCardNumber, cardView;
  var init_cards = __esm({
    "reader/cards/cards.js"() {
      init_context();
      init_create_stage();
      init_html();
      init_turn();
      init_map_button();
      ({ panels: panels3, cards, cardBack, portraits, renderScene } = chapter);
      collectedCards = /* @__PURE__ */ new Set();
      try {
        const saved = JSON.parse(localStorage.getItem(chapter.storageKey) || "[]");
        for (const verseNumber of saved.filter(findCard)) collectedCards.add(verseNumber);
      } catch {
        collectedCards.clear();
      }
      suits = {
        Vēstnesis: ["#675097", "#d6cbff", "M12 19L4 13 1 4 9 8 12 13 15 8 23 4 20 13ZM3 9L10 13M21 9L14 13"],
        Cilvēki: [
          "#235192",
          "#89dfff",
          "M12 3a4 4 0 1 0 .01 0M4 21Q4 13 12 13T20 21ZM4 6a3 3 0 0 0 1 6M20 6a3 3 0 0 1-1 6"
        ],
        Vieta: ["#176455", "#7ee9bc", "M1 20L10 4 15 12 18 8 23 20ZM6 12L10 10 13 12"],
        Elki: [
          "#743559",
          "#ff9ec1",
          "M3 4L8 7 12 5 16 7 21 4 18 12 16 14 17 21H7L8 14 6 12ZM8 10L11 12M16 10L13 12"
        ],
        Priekšmets: ["#954522", "#ffc08a", "M7 3H17L15 7Q23 11 15 21H9Q1 11 9 7ZM8 7H16M6 13H18"],
        Brīnums: ["#966019", "#ffde75", "M12 1L15 9 23 12 15 15 12 23 9 15 1 12 9 9ZM3 3L6 6M21 3L18 6"],
        Notikums: [
          "#483d90",
          "#bdb2ff",
          "M5 2H19C19 9 12 9 12 12S19 15 19 22H5C5 15 12 15 12 12S5 9 5 2ZM7 6H17M8 19H16"
        ]
      };
      formatCardNumber = (cardNumber) => String(cardNumber).padStart(2, "0");
      cardView = document.createElement("dialog");
      cardView.className = "card-view";
      selectElement("main").append(cardView);
      cardView.onclick = ({ target }) => {
        if (target === cardView || target.closest("[data-close-card]")) closeCard();
      };
      cardView.oncancel = (event) => {
        event.preventDefault();
        closeCard();
      };
      cardView.onclose = releaseCard;
    }
  });

  // reader/directions.js
  function journeyLegs({ geography, panels: panels5 }) {
    const names = new Map(geography.locations.map((place) => [place.key, place.name]));
    return (geography.routes ?? []).map((route) => ({
      ...route,
      label: names.get(route.from) + " → " + names.get(route.to),
      reference: panels5[route.verseNumber - 1].reference
    }));
  }
  function dismissRoute(dialog) {
    const note = dialog.querySelector(".route-note:not([hidden])");
    if (!note) return false;
    note.hidden = true;
    dialog.querySelector(".route-arrow[aria-expanded=true]")?.setAttribute("aria-expanded", "false");
    return true;
  }
  function showRoute(land, arrow, leg) {
    const note = land.querySelector(".route-note");
    if (arrow.ariaExpanded === "true") return;
    dismissRoute(land);
    note.querySelector("strong").textContent = leg.label;
    note.querySelector("b").textContent = leg.reference;
    note.querySelector("p").textContent = leg.note;
    const area = land.getBoundingClientRect();
    const anchor = arrow.getBoundingClientRect();
    note.classList.toggle("above", anchor.top + anchor.height / 2 > area.top + area.height / 2);
    const margin = Math.min(180, area.width / 2);
    note.style.left = Math.max(margin, Math.min(area.width - margin, anchor.left + anchor.width / 2 - area.left)) + "px";
    arrow.setAttribute("aria-expanded", "true");
    note.hidden = false;
  }
  function addRouteNote(land) {
    const note = document.createElement("aside");
    note.hidden = true;
    note.className = "route-note";
    note.setAttribute("role", "status");
    note.innerHTML = '<strong></strong><p></p><small><b></b> · Ceļš zīmēts aptuveni</small><button aria-label="Aizvērt skaidrojumu">×</button>';
    land.append(note);
    const dialog = land.closest("dialog");
    dialog.addEventListener(
      "click",
      ({ target }) => {
        if (!target.closest(".route-arrow,.route-hit,.route-note") || target.closest(".route-note button"))
          dismissRoute(dialog);
      },
      true
    );
  }
  function addDirection(land, layer, line, leg, index) {
    const hit = line.cloneNode(false);
    hit.removeAttribute("data-leg");
    hit.setAttribute("class", "route-hit");
    line.parentNode.append(hit);
    const arrow = document.createElement("button");
    arrow.className = "route-arrow";
    arrow.dataset.leg = index;
    arrow.setAttribute("aria-label", leg.label + " · " + leg.reference);
    arrow.setAttribute("aria-expanded", "false");
    arrow.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 3L29 16 4 29 10 16Z"/></svg>';
    layer.append(arrow);
    const show = () => showRoute(land, arrow, leg);
    for (const target of [hit, arrow]) {
      target.onpointerenter = (event) => {
        if (event.pointerType === "mouse" && !event.buttons) show();
      };
      target.onclick = (event) => {
        event.stopPropagation();
        show();
      };
    }
    return () => {
      hit.setAttribute("d", line.getAttribute("d"));
      const middle = line.getTotalLength() / 2;
      const before = line.getPointAtLength(middle - 1);
      const after = line.getPointAtLength(middle + 1);
      const position = line.getPointAtLength(middle);
      const box = line.ownerSVGElement.viewBox.baseVal;
      arrow.style.left = box.width ? position.x / box.width * 100 + "%" : position.x + "px";
      arrow.style.top = box.height ? position.y / box.height * 100 + "%" : position.y + "px";
      arrow.style.setProperty("--bearing", Math.atan2(after.y - before.y, after.x - before.x) + "rad");
    };
  }
  var init_directions = __esm({
    "reader/directions.js"() {
    }
  });

  // shared/place.js
  function certaintyLabel(certainty) {
    return certainty === "nearby" ? "Orientieris" : "Iespējamā vieta";
  }
  var init_place = __esm({
    "shared/place.js"() {
    }
  });

  // reader/map.js
  function renderPin({ key, name, markerLeft, markerTop }) {
    return `<button data-pin="${escapeHtml(key)}" style="left:${markerLeft}%;top:${markerTop}%">
    <span>${escapeHtml(name)}</span></button>`;
  }
  function itinerary(legs) {
    return `<div class="map-itinerary">
    <h3>Stāsta ceļš</h3>
    <p>Izvēlies posmu, lai kartē atrastu galamērķi.</p>
    ${legs.map(
      ({ to, label, reference, note }) => `<button data-destination="${escapeHtml(to)}">
      <strong>${escapeHtml(label)}</strong> <b>${escapeHtml(reference)}</b>
      <span>${escapeHtml(note)}</span></button>`
    ).join("")}
  </div>`;
  }
  function renderMap(locations, legs, fallback) {
    return `<div class="map-card">
    <header><h2 id="map-title">Zīmētā karte</h2>
    ${legs.length ? '<button data-flip aria-pressed="false" aria-label="Apgriezt karti"><span aria-hidden="true">⟳</span> Apgriezt</button>' : ""}
    <button data-close-map aria-label="Aizvērt karti" autofocus>×</button></header>
    <div class="map-stage"><div class="rotor"><div class="map-front">
    <div class="map-land">
      ${scopeIllustrationIdentifiers(chapter.mapArt, "atlas-")}
      ${locations.map(renderPin).join("")}
    </div>
    ${fallback ? '<div role="status" style="padding:8px 14px">OpenStreetMap nav pieejama. Vietas vari apskatīt zīmējumā.</div>' : ""}
    ${placeDetails}
    <footer><button data-previous aria-label="Iepriekšējā vieta">←</button>
    ${fallback ? "" : '<button data-explore aria-haspopup="dialog">Skatīt OpenStreetMap</button>'}
    <button data-next aria-label="Nākamā vieta">→</button></footer></div>
    ${legs.length ? cardRim + itinerary(legs) : ""}
    </div></div>
  </div>`;
  }
  function updatePlace(dialog, { name, verseNumber, note, certainty, modernName }) {
    const info = dialog.querySelector(".map-info");
    info.querySelector("h3").textContent = name;
    info.querySelector("b").textContent = verseReference(verseNumber);
    info.querySelector("p").textContent = note;
    const label = certaintyLabel(certainty);
    info.querySelector(".map-anchor").textContent = label + " · " + modernName;
  }
  function selectLocation(dialog, location2) {
    for (const pin of dialog.querySelectorAll("[data-pin]")) {
      pin.setAttribute("aria-pressed", String(pin.dataset.pin === location2.key));
    }
    updatePlace(dialog, location2);
  }
  function trackMap(dialog) {
    dialog.onkeydown = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      if (!dismissRoute(dialog)) dialog.close();
    };
    stages.update();
    dialog.addEventListener("close", stages.update, { once: true });
  }
  function openMap(opener, placeKey, explore) {
    const { locations } = chapter.geography;
    const key = placeKey || chapter.panels[state.currentVerse - 1]?.mapKey;
    let index = Math.max(
      0,
      locations.findIndex((place) => place.key === key)
    );
    const dialog = document.createElement("dialog");
    dialog.className = "map-view";
    dialog.setAttribute("aria-labelledby", "map-title");
    const legs = journeyLegs(chapter);
    dialog.innerHTML = renderMap(locations, legs, !explore);
    const flip = legs.length && bindCardTurn(dialog.querySelector(".map-card"));
    dialog.onclick = ({ target }) => {
      if (target === dialog || target.closest("[data-close-map]")) return dialog.close();
      if (target.closest("[data-explore]")) {
        dialog.close();
        dialog.remove();
        return explore(opener, locations[index].key);
      }
      const destination = target.closest("[data-destination]")?.dataset.destination;
      const selected = destination || target.closest("[data-pin]")?.dataset.pin;
      if (destination) flip();
      if (selected) index = locations.findIndex((place) => place.key === selected);
      else if (target.closest("[data-next]")) index = (index + 1) % locations.length;
      else if (target.closest("[data-previous]")) index = (index + locations.length - 1) % locations.length;
      else return;
      selectLocation(dialog, locations[index]);
    };
    opener.focus({ preventScroll: true });
    dialog.onclose = () => dialog.remove();
    document.querySelector("main").append(dialog);
    selectLocation(dialog, locations[index]);
    dialog.showModal();
    if (legs.length) {
      const land = dialog.querySelector(".map-land");
      addRouteNote(land);
      land.querySelectorAll("path[data-leg]").forEach((line, index2) => {
        addDirection(land, land, line, legs[index2], index2)();
      });
      dialog.querySelector("[data-flip]").addEventListener("pointerdown", () => dismissRoute(dialog));
    }
    trackMap(dialog);
  }
  var placeDetails;
  var init_map = __esm({
    "reader/map.js"() {
      init_turn();
      init_directions();
      init_context();
      init_create_stage();
      init_html();
      init_place();
      placeDetails = `<div class="map-info" aria-live="polite" aria-atomic="true">
      <div class="map-heading"><h3></h3><b></b></div>
      <p></p><div class="map-anchor"></div>
    </div>`;
    }
  });

  // reader/open-atlas.js
  function loadAsset(tag, attributes) {
    return new Promise((resolve, reject) => {
      const element = Object.assign(document.createElement(tag), attributes);
      element.onload = resolve;
      element.onerror = () => {
        element.remove();
        reject(new Error("Atlas asset unavailable"));
      };
      document.head.append(element);
    });
  }
  function available() {
    return /^https?:$/.test(location.protocol) && navigator.onLine;
  }
  function openDrawing(button) {
    openMap(button, void 0, available() ? openAtlas : void 0);
  }
  function canOpen(button) {
    return menu.hidden && document.activeElement === button && document.querySelector("dialog[open]") === button.closest("dialog[open]");
  }
  async function openAtlas(button, placeKey) {
    if (button.ariaBusy === "true") return;
    const key = placeKey || chapter.geography.locations.findLast((place) => place.verseNumber <= state.currentVerse)?.key;
    const fallback = (selected = key) => openMap(button, selected);
    if (!available()) return fallback();
    button.focus({ preventScroll: true });
    button.ariaBusy = "true";
    try {
      assets ??= Promise.all([
        loadAsset("link", { rel: "stylesheet", href: new URL("atlas.css?v=journey", readerScript).href }),
        loadAsset("script", { src: new URL("atlas.js?v=journey", readerScript).href })
      ]);
      await assets;
      if (!canOpen(button)) return;
      trackMap(
        window.ComicAtlas.showAtlas({
          chapter,
          key,
          placeDetails,
          updatePlace,
          fallback
        })
      );
    } catch {
      assets = null;
      if (canOpen(button)) fallback();
    } finally {
      button.removeAttribute("aria-busy");
    }
  }
  var assets;
  var init_open_atlas = __esm({
    "reader/open-atlas.js"() {
      init_context();
      init_map();
    }
  });

  // reader/cards/album.js
  function revealEntry(button) {
    const list = sheet.querySelector(".registry");
    const bounds = list.getBoundingClientRect();
    const buttonBounds = button.getBoundingClientRect();
    if (buttonBounds.top < bounds.top + 5) list.scrollTop += buttonBounds.top - bounds.top - 5;
    else if (buttonBounds.bottom > bounds.bottom - 5) list.scrollTop += buttonBounds.bottom - bounds.bottom + 5;
  }
  function selectEntry(button) {
    const item = findEntry(button.dataset.entry);
    const pane = sheet.querySelector(".card-page");
    sheet.querySelector("[data-entry][aria-pressed=true]")?.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    sheet.classList.add("split");
    pane.setAttribute("aria-label", item.name);
    pane.replaceChildren();
    pane.scrollTop = 0;
    if (item.verseNumber) mountCard(pane, item);
    else {
      pane.innerHTML = `<div class="annotation">${renderDefinition(item)}</div>`;
      stages.setCard();
      pane.focus({ preventScroll: true });
    }
    revealEntry(button);
  }
  function filterEntries() {
    const search = sheet.querySelector("input");
    const buttons = [...sheet.querySelectorAll("[data-entry]")];
    const normalizeSearchText = (text) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
    const forms = /* @__PURE__ */ Object.create(null);
    for (const [term, key] of terms) (forms[key] ??= []).push(term);
    const keys = buttons.map(
      (button) => normalizeSearchText([button.textContent, ...forms[button.dataset.entry] ?? []].join(" "))
    );
    search.oninput = () => {
      const query = normalizeSearchText(search.value.trim());
      buttons.forEach((button, index) => button.hidden = !keys[index].includes(query));
      sheet.querySelector("#no-match").hidden = buttons.some((button) => !button.hidden);
      sheet.querySelector(".registry").scrollTop = 0;
    };
  }
  function showAlbum() {
    const words = [...glossary].sort((first, second) => first.name.localeCompare(second.name, "lv"));
    showSheet(
      `Vārdnīca un kolekcija · ${collectedCards.size} / ${cards2.length}`,
      `<div class="sheet-panes">
 <div class="card-page" role="region" tabindex="-1"></div>
 <div class="registry">
 <div class="marks" aria-hidden="true">${cards2.map((card) => `<i class="${collectedCards.has(card.verseNumber) ? "lit" : ""}"></i>`).join("")}</div>
 ${cards2.length ? '<p class="collect-hint">Pieskaries ✦ komiksā, lai iegūtu kartīti.</p>' : ""}
 <input type="search" aria-label="Meklēt vārdnīcā" placeholder="Meklēt vārdu vai kartīti">
 <div class="album">${cards2.map(renderCardThumbnail).join("")}</div>
 <div class="terms">
 <h3>Vārdnīca</h3>
 ${words.map((entry) => `<button aria-pressed="false" data-entry="${entry.key}">${escapeHtml(entry.name)}</button>`).join("")}
 </div>
 <p hidden id="no-match" role="status">Nekas nav atrasts.</p></div></div>
 `
    );
    for (const illustration of sheet.querySelectorAll(".crop svg")) illustration.pauseAnimations();
    filterEntries();
  }
  var glossary, cards2;
  var init_album = __esm({
    "reader/cards/album.js"() {
      init_context();
      init_sheet();
      init_html();
      init_terms();
      init_cards();
      ({ glossary, cards: cards2 } = chapter);
    }
  });

  // reader/main.js
  var main_exports = {};
  function savePosition(verseNumber, chapterRoot = false) {
    state.currentVerse = verseNumber;
    selectElement("#position").textContent = verseReference(verseNumber);
    const selection = chapterRoot ? 0 : verseNumber;
    for (const link of sceneLinks) link.hash = selectionHash(selection, state.language);
    if (embedded) return;
    try {
      const path = readerAddress(chapter, selection, state.language);
      if (path !== location.href) history.replaceState(null, "", path);
      document.title = readerTitle(shareTitle(chapter, selection, state.language));
    } catch {
      return;
    }
  }
  function scrollToPanel(verseNumber, chapterRoot = false) {
    const article = selectElement("#p" + verseNumber);
    reader.scrollTop += article.getBoundingClientRect().top - reader.getBoundingClientRect().top;
    savePosition(verseNumber, chapterRoot);
  }
  function goToVerse(verseNumber, keepSheet = false) {
    if (!panels4[verseNumber - 1]) return;
    if (!keepSheet) removeSheet(true);
    scrollToPanel(verseNumber);
    stages.update();
  }
  function updatePauseButton() {
    selectElement("main").classList.toggle("paused", state.paused);
    const button = selectElement("#pause");
    button.textContent = state.paused ? "▶" : "Ⅱ";
    button.setAttribute("aria-label", state.paused ? "Atsākt kustību" : "Apturēt kustību");
  }
  function fitViewport() {
    const height = embedded ? 735 : innerHeight - reader.getBoundingClientRect().top;
    reader.style.setProperty("--view", height + "px");
    reader.style.height = "var(--view)";
  }
  function showMenu(open, restore = false) {
    menu.hidden = !open;
    gear.setAttribute("aria-expanded", String(open));
    if (restore) gear.focus({ preventScroll: true });
  }
  function dismissOutside({ target }) {
    if (!menu.hidden && !target.closest("#tools")) showMenu(false);
    if (sheet.isConnected && !sheet.contains(target)) removeSheet();
  }
  var sceneLinks, panels4, embedded, start, width, initial;
  var init_main = __esm({
    "reader/main.js"() {
      init_context();
      init_story();
      init_conditions();
      init_share2();
      init_settings();
      init_contents();
      init_sheet();
      init_stages();
      init_cards();
      init_open_atlas();
      init_album();
      init_terms();
      init_navigation();
      init_links();
      sceneLinks = document.querySelectorAll("#world, #messenger");
      ({ panels: panels4 } = chapter);
      embedded = window.self !== window.top || getComputedStyle(document.documentElement).getPropertyValue("--background") !== "";
      start = currentSelection(chapter);
      if (start) state.language = start.language;
      renderStory();
      updateNavigation();
      updateCardBadges();
      fitViewport();
      width = innerWidth;
      window.addEventListener("resize", () => {
        fitViewport();
        if (width !== innerWidth) goToVerse(state.currentVerse, true);
        width = innerWidth;
      });
      updatePauseButton();
      initial = start?.verseNumber || 1;
      scrollToPanel(initial, !start?.verseNumber);
      connectStages(
        manageStages(reader, state, sheet, (verseNumber) => {
          if (verseNumber !== state.currentVerse) savePosition(verseNumber);
        })
      );
      scheduleClock();
      resumeWeather();
      document.addEventListener("visibilitychange", updateLocalTime);
      window.addEventListener("pageshow", updateLocalTime);
      document.addEventListener("focusin", dismissOutside);
      document.addEventListener("click", (event) => {
        dismissOutside(event);
        const button = event.target.closest("button");
        if (!button) return;
        if (button === gear) return showMenu(menu.hidden);
        if (button.id === "atlas") {
          showMenu(false);
          return openAtlas(button);
        }
        if (menu.contains(button)) showMenu(false, true);
        if (button.id === "contents") showContents();
        if (button.id === "settings") showOptions();
        const actions = button.dataset;
        if (actions.map !== void 0) return actions.map ? openAtlas(button, actions.map) : openDrawing(gear);
        if (button.id === "pause") {
          state.paused = !state.paused;
          updatePauseButton();
          stages.update();
        }
        if (actions.go) {
          if (cardView.open) closeCard();
          goToVerse(Number(actions.go));
        }
        if (button.id === "album") showAlbum();
        if (actions.closeSheet !== void 0) removeSheet(true);
        if (actions.reveal) {
          const active = button.getAttribute("aria-pressed") !== "true";
          button.setAttribute("aria-pressed", String(active));
          document.getElementById(actions.reveal).hidden = !active;
          button.closest("article").classList.toggle("revealed", active);
        }
        if (actions.card || actions.preview) openCard(button);
        if (actions.entry) {
          if (sheet.contains(button)) selectEntry(button);
          else showDefinition(button);
        }
        if (actions.dismiss !== void 0) dismissTerm(true);
        if (actions.share !== void 0) share(Number(actions.share));
      });
      document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
        if (!menu.hidden) showMenu(false, true);
        else if (sheet.isConnected) removeSheet(true);
        else if (activeTerm) dismissTerm(true);
      });
      document.addEventListener("change", (event) => {
        if (!event.target.matches(".lang")) return;
        const anchor = selectElement("#p" + state.currentVerse);
        const top = anchor.getBoundingClientRect().top;
        state.language = event.target.value;
        updateVerseText();
        reader.scrollTop += anchor.getBoundingClientRect().top - top;
        savePosition(state.currentVerse);
        stages.update();
      });
      window.addEventListener("hashchange", () => {
        const selection = currentSelection(chapter);
        if (!selection) return;
        state.language = selection.language;
        updateVerseText();
        goToVerse(selection.verseNumber || 1);
      });
    }
  });

  // reader/start.js
  init_context();
  var fontsReady = Promise.allSettled(
    ["lora", "bangers"].map((family) => document.fonts.load("16px " + family, "AaĀā"))
  );
  document.addEventListener(
    "comic-ready",
    async function startReader(event) {
      Object.assign(chapter, event.detail);
      await fontsReady;
      await Promise.resolve().then(() => (init_main(), main_exports));
    },
    { once: true }
  );
})();
