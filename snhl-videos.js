
// VIDEO.14A – Swiss NHL League: öffentliche Livestreams und Wiederholungen
(() => {
  "use strict";
  const page = document.documentElement.dataset.page;
  if (page && !["home", "live"].includes(page)) return;
  const open = document.getElementById("openStreams");
  const preview = open?.closest(".stream-preview");
  if (!preview || document.getElementById("snhlVideoCenter")) return;
  const make = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  const button = (text, action, secondary = false) => {
    const e = make("button", text, secondary ? "btn secondary" : "btn");
    e.type = "button";
    e.onclick = action;
    return e;
  };
  const style = make("style", `
    #snhlVideoCenter{box-sizing:border-box;position:fixed;inset:0;margin:0;width:100%;max-width:none;height:100%;max-height:none;border:0;padding:clamp(12px,3vw,24px);background:#07101d;color:#f5f9ff;overflow:auto}
    .snhl-v-inner{max-width:1150px;margin:auto}
    .snhl-v-top,.snhl-v-actions{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
    .snhl-v-top{margin-bottom:20px}
    .snhl-v-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
    .snhl-v-tabs button[aria-pressed="true"]{background:#086fe0;border-color:#70b7ff}
    .snhl-v-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px;width:100%;text-align:left}
    .snhl-v-card{background:#10243a;border:1px solid #294767;border-radius:10px;padding:14px;min-width:0;overflow-wrap:anywhere}
    .snhl-v-card h3{margin:8px 0 12px;font-size:18px}
    .snhl-v-meta{font-size:12px;color:#a2b8d1;margin:0 0 6px}
    .snhl-v-badge{display:inline-block;font-size:12px;font-weight:bold;color:#a8d2ff}
    .snhl-v-badge.is-live{color:#ff9191}
    .snhl-v-channel{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:9px;border-top:1px solid #294767;padding:12px 0 0;margin-top:10px}
    .snhl-v-channel .btn{white-space:normal}
    .snhl-v-player{margin-bottom:18px;background:#10243a;border:1px solid #294767;padding:14px;border-radius:10px;overflow-wrap:anywhere}
    .snhl-v-player iframe{display:block;width:100%;min-height:300px;aspect-ratio:16/9;border:0;background:#000;margin:12px 0}
    .snhl-v-player a{display:inline-block;color:#9fd0ff;text-decoration:underline;padding:12px 0}
    .snhl-v-status{color:#a2b8d1;font-size:14px;margin:8px 0}
    .snhl-v-more{margin-top:14px}
  `);
  document.head.append(style);
  const dialog = make("dialog");
  dialog.id = "snhlVideoCenter";
  dialog.setAttribute("aria-label", "Livestreams und Wiederholungen");
  const inner = make("div", undefined, "snhl-v-inner");
  const top = make("div", undefined, "snhl-v-top");
  const close = button("Zurück", () => dialog.close(), true);
  top.append(make("h2", "Livestreams und Wiederholungen"), close);
  const tabs = make("div", undefined, "snhl-v-tabs");
  const player = make("section", undefined, "snhl-v-player");
  player.hidden = true;
  const heading = make("p", "", "snhl-v-status");
  heading.setAttribute("role", "status");
  const list = make("div", undefined, "snhl-v-list");
  const more = button("Weitere anzeigen", () => loadMore(), true);
  more.classList.add("snhl-v-more");
  inner.append(top, tabs, player, heading, list, more);
  dialog.append(inner);
  document.body.append(dialog);

  const homeStatus = make("p", "Livestreams werden geladen …", "snhl-v-status");
  homeStatus.setAttribute("role", "status");
  const homeList = make("div", undefined, "snhl-v-list");
  open.textContent = "Alle Livestreams und Wiederholungen";
  open.type = "button";
  open.onclick = () => show("stream");
  preview.replaceChildren(homeStatus, homeList, open);

  const SIZE = 50;
  const state = {
    stream: { rows: [], pages: 1, more: false, status: "loading" },
    video: { rows: [], pages: 1, more: false, status: "loading" }
  };
  let active = "stream", selected = null, busy = false, previousOverflow = "";
  const LIVE = button("Livestreams", () => switchTab("stream"), true);
  const REPLAY = button("Wiederholungen", () => switchTab("video"), true);
  tabs.append(LIVE, REPLAY);

  function valid(r, kind) {
    return r && r.item_kind === kind &&
      typeof r.game_id === "string" && typeof r.club_id === "string" &&
      typeof r.home_club_name === "string" && typeof r.away_club_name === "string" &&
      typeof r.club_name === "string" && ["home", "away"].includes(r.club_side) &&
      typeof r.twitch_id === "string" && /^[1-9][0-9]{0,24}$/.test(r.twitch_id) &&
      typeof r.channel_login === "string" && /^[a-z0-9_]{4,25}$/.test(r.channel_login);
  }
  const key = r => [r.game_id, r.club_id, r.item_kind, r.twitch_id].join(":");
  function group(rows) {
    const groups = new Map();
    for (const r of rows) {
      if (!groups.has(r.game_id)) groups.set(r.game_id, []);
      groups.get(r.game_id).push(r);
    }
    return [...groups.values()];
  }
  function date(value) {
    const d = new Date(value);
    return value && Number.isFinite(d.getTime())
      ? new Intl.DateTimeFormat("de-CH", {
          dateStyle: "medium", timeStyle: "short"
        }).format(d) : "";
  }
  function card(rows) {
    const r = rows[0], live = r.item_kind === "stream";
    const e = make("article", undefined, "snhl-v-card");
    e.append(make("span", live ? "LIVE" : "WIEDERHOLUNG",
      "snhl-v-badge" + (live ? " is-live" : "")));
    e.append(make("h3", r.home_club_name + " – " + r.away_club_name));
    e.append(make("p", [r.season_label || r.season, r.game_mode,
      r.group_code ? "Gruppe " + r.group_code : "", date(r.scheduled_at)]
      .filter(Boolean).join(" · "), "snhl-v-meta"));
    for (const item of rows) {
      const row = make("div", undefined, "snhl-v-channel");
      row.append(make("strong", item.club_name),
        button(live ? "Live ansehen" : "Wiederholung ansehen", () => {
          if (!dialog.open) show(item.item_kind);
          play(item);
        }));
      e.append(row);
    }
    return e;
  }
  function message(kind) {
    const s = state[kind];
    if (s.status === "loading") return "Wird geladen …";
    if (s.status === "error") return "Die Videos können momentan nicht geladen werden.";
    if (!s.rows.length) return kind === "stream"
      ? "Aktuell keine öffentlichen Liga-Livestreams."
      : "Aktuell keine öffentlichen Wiederholungen.";
    return "";
  }
  function render() {
    const s = state.stream;
    homeStatus.textContent = message("stream") ||
      (s.more ? "Aktuelle Liga-Livestreams" : group(s.rows).length + (group(s.rows).length === 1 ? " Live-Begegnung" : " Live-Begegnungen"));
    homeList.replaceChildren(...group(s.rows).slice(0, 3).map(card));
    LIVE.setAttribute("aria-pressed", String(active === "stream"));
    REPLAY.setAttribute("aria-pressed", String(active === "video"));
    heading.textContent = message(active);
    list.replaceChildren(...group(state[active].rows).map(card));
    more.hidden = !state[active].more || state[active].status !== "ready";
    more.disabled = busy;
    if (selected && !state[selected.item_kind].rows.some(r => key(r) === key(selected))) {
      stop();
    }
  }
  function switchTab(kind) {
    if (kind !== active) stop();
    active = kind;
    render();
  }
  function show(kind) {
    switchTab(kind);
    if (!dialog.open) {
      previousOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
  }
  function stop() {
    selected = null;
    updatePlayer = () => {};
    player.replaceChildren();
    player.hidden = true;
  }
  dialog.addEventListener("close", () => {
    stop();
    document.body.style.overflow = previousOverflow;
    open.focus();
  });

  function play(r) {
    if (!state[r.item_kind].rows.some(item => key(item) === key(r))) return;
    stop();
    selected = r;
    player.hidden = false;
    player.append(make("h3", r.home_club_name + " – " + r.away_club_name),
      make("p", r.club_name, "snhl-v-meta"),
      button("Player schliessen", stop, true));
    const frameBox = make("div");
    const link = make("a", "Auf Twitch ansehen");
    link.href = "https://www.twitch.tv/" +
      (r.item_kind === "stream" ? r.channel_login : "videos/" + r.twitch_id);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    player.append(frameBox, link);
    function resize() {
      if (selected !== r) return;
      const canEmbed = location.protocol === "https:" &&
        !!location.hostname && frameBox.clientWidth >= 400;
      if (!canEmbed) {
        if (!frameBox.querySelector("p")) frameBox.replaceChildren(
          make("p", "Für diesen Bildschirm öffne die Wiedergabe über Twitch.", "snhl-v-status"));
      } else if (!frameBox.querySelector("iframe")) {
        const url = new URL("https://player.twitch.tv/");
        url.searchParams.set(r.item_kind === "stream" ? "channel" : "video",
          r.item_kind === "stream" ? r.channel_login : "v" + r.twitch_id);
        url.searchParams.set("parent", location.hostname);
        url.searchParams.set("autoplay", "false");
        const frame = make("iframe");
        frame.title = "Twitch – " + r.club_name;
        frame.allow = "autoplay; fullscreen";
        frame.allowFullscreen = true;
        frame.src = url.href;
        frameBox.replaceChildren(frame);
      }
    }
    updatePlayer = resize;
    resize();
    player.scrollIntoView({ block: "start" });
  }
  let updatePlayer = () => {};
  window.addEventListener("resize", () => updatePlayer());

  async function read(kind) {
    const s = state[kind], rows = new Map();
    let hasMore = false;
    try {
      if (typeof getPublicReadClient !== "function") throw new Error("Client");
      const client = getPublicReadClient();
      for (let p = 0; p < s.pages; p++) {
        const { data, error } = await client.rpc("snhl_video_public_media_v1", {
          p_item_kind: kind, p_limit: SIZE, p_offset: p * SIZE
        });
        if (error || !Array.isArray(data)) throw new Error("RPC");
        for (const r of data) if (valid(r, kind)) rows.set(key(r), r);
        hasMore = data.length === SIZE && p * SIZE < 10000;
        if (!hasMore) break;
      }
      s.rows = [...rows.values()];
      s.more = hasMore;
      s.status = "ready";
    } catch {
      s.rows = [];
      s.more = false;
      s.status = "error";
    }
  }
  async function refresh() {
    if (busy || document.hidden) return;
    busy = true;
    more.disabled = true;
    await Promise.all([read("stream"), read("video")]);
    busy = false;
    render();
  }
  function loadMore() {
    if (busy || !state[active].more) return;
    state[active].pages++;
    refresh();
  }
  render();
  refresh();
  setInterval(refresh, 180000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
})();
