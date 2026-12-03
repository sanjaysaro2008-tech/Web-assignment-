/* CampusConnect: Online Campus Club & Activity Portal
   Plain JavaScript + Bootstrap 5. Data is saved in the browser (localStorage). */

"use strict";

/* ---------- Data ---------- */
const CATEGORIES = {
  tech:     { label: "Technology",        color: "var(--c-tech)" },
  arts:     { label: "Arts and culture",  color: "var(--c-arts)" },
  service:  { label: "Social service",    color: "var(--c-service)" },
  sports:   { label: "Sports",            color: "var(--c-sports)" },
  business: { label: "Entrepreneurship",  color: "var(--c-business)" }
};

const CLUBS = [
  { id: "coding",   name: "Coding Club",            cat: "tech",     members: 142, meets: "Wednesdays, 4:30 PM", venue: "Computer Lab 2",
    desc: "Weekly problem-solving sessions, hackathon practice and peer code reviews. Beginners are welcome." },
  { id: "robotics", name: "Robotics and IoT Club",  cat: "tech",     members: 96,  meets: "Fridays, 4:00 PM",   venue: "Electronics Lab",
    desc: "Build line followers, sensor projects and small automation prototypes with shared kits." },
  { id: "aids",     name: "AI and Data Science Club", cat: "tech",   members: 118, meets: "Tuesdays, 4:30 PM",  venue: "Seminar Hall A",
    desc: "Learn Python, machine learning basics and data storytelling through small weekly projects." },
  { id: "webdev",   name: "Web Dev Guild",          cat: "tech",     members: 87,  meets: "Thursdays, 4:30 PM", venue: "Computer Lab 1",
    desc: "Design and ship real websites with HTML, CSS, JavaScript and Bootstrap. Every member publishes a project." },
  { id: "dance",    name: "Cultural and Dance Club", cat: "arts",    members: 124, meets: "Mondays, 5:00 PM",   venue: "Open Air Stage",
    desc: "Classical, folk and contemporary dance. Prepares performances for college and inter-college fests." },
  { id: "music",    name: "Music Club",             cat: "arts",     members: 78,  meets: "Tuesdays, 5:00 PM",  venue: "Music Room",
    desc: "Vocal and instrumental groups, open mic evenings and a college band that plays at events." },
  { id: "photo",    name: "Photography Club",       cat: "arts",     members: 65,  meets: "Saturdays, 8:00 AM", venue: "Main Gate",
    desc: "Photo walks, editing workshops and a monthly exhibition on the campus notice wall." },
  { id: "debate",   name: "Literary and Debate Club", cat: "arts",   members: 59,  meets: "Thursdays, 5:00 PM", venue: "Library Hall",
    desc: "Debates, elocution, creative writing and quiz nights. Good practice for interviews and group discussions." },
  { id: "nss",      name: "NSS Service Club",       cat: "service",  members: 210, meets: "Saturdays, 9:00 AM", venue: "Admin Block Lobby",
    desc: "Blood donation camps, tree planting and village outreach. Volunteer hours count toward certificates." },
  { id: "ecell",    name: "Entrepreneurship Cell",  cat: "business", members: 73,  meets: "Wednesdays, 5:00 PM", venue: "Incubation Room",
    desc: "Pitch practice, startup talks and mentoring from alumni founders. Turn a class idea into a prototype." },
  { id: "sports",   name: "Sports Council",         cat: "sports",   members: 188, meets: "Daily, 5:30 PM",     venue: "College Ground",
    desc: "Football, cricket, volleyball and athletics. Runs inter-department tournaments through the year." }
];

const EVENTS = [
  { id: "e1",  club: "coding",   title: "Hack the Campus: 24-hour hackathon", date: "2026-12-12", time: "10:00 AM", venue: "Main Auditorium", seats: 120, taken: 86 },
  { id: "e2",  club: "robotics", title: "Line follower robot workshop",        date: "2026-12-09", time: "2:00 PM",  venue: "Electronics Lab", seats: 40,  taken: 31 },
  { id: "e3",  club: "aids",     title: "Intro to machine learning with Python", date: "2026-12-15", time: "10:00 AM", venue: "Seminar Hall A", seats: 80,  taken: 52 },
  { id: "e4",  club: "dance",    title: "Winter Cultural Night",               date: "2026-12-19", time: "5:30 PM",  venue: "Open Air Stage", seats: 300, taken: 211 },
  { id: "e5",  club: "music",    title: "Open mic evening",                    date: "2026-12-11", time: "5:00 PM",  venue: "Music Room",     seats: 50,  taken: 28 },
  { id: "e6",  club: "photo",    title: "Photo walk: old Tiruchirappalli streets", date: "2026-12-13", time: "7:00 AM", venue: "Meet at Main Gate", seats: 30, taken: 22 },
  { id: "e7",  club: "nss",      title: "Blood donation camp",                 date: "2026-12-17", time: "9:00 AM",  venue: "Admin Block Lobby", seats: 100, taken: 44 },
  { id: "e8",  club: "ecell",    title: "Startup pitch practice night",        date: "2026-12-22", time: "4:30 PM",  venue: "Incubation Room", seats: 40, taken: 19 },
  { id: "e9",  club: "debate",   title: "Inter-department debate",             date: "2027-01-08", time: "10:00 AM", venue: "Library Hall",   seats: 60,  taken: 14 },
  { id: "e10", club: "sports",   title: "Inter-department football league",    date: "2027-01-15", time: "3:30 PM",  venue: "College Ground", seats: 200, taken: 63 },
  { id: "e11", club: "coding",   title: "Freshers Code Sprint",                date: "2026-11-20", time: "10:00 AM", venue: "Computer Lab 2", seats: 60,  taken: 60 },
  { id: "e12", club: "webdev",   title: "Build your first portfolio site",     date: "2026-11-27", time: "2:00 PM",  venue: "Computer Lab 1", seats: 50,  taken: 47 }
];

/* ---------- Storage (wrapped so the site still works if storage is blocked) ---------- */
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  },
  clear() {
    try { ["cc_joined", "cc_registered", "cc_proposals", "cc_profile"].forEach(k => localStorage.removeItem(k)); }
    catch (e) { /* ignore */ }
  }
};

const state = {
  joined: store.get("cc_joined", []),
  registered: store.get("cc_registered", []),
  proposals: store.get("cc_proposals", []),
  profile: store.get("cc_profile", null),
  category: "all",
  search: "",
  sort: "name",
  eventFilter: "upcoming"
};

/* ---------- Helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const clubById = (id) => CLUBS.find(c => c.id === id);
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const isPast = (ev) => new Date(ev.date + "T00:00:00") < today();
const fmtDay = (ev) => new Date(ev.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric" });
const fmtMonth = (ev) => new Date(ev.date + "T00:00:00").toLocaleDateString("en-IN", { month: "short" });
const fmtFull = (ev) => new Date(ev.date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const seatsLeft = (ev) => ev.seats - ev.taken - (state.registered.includes(ev.id) ? 1 : 0);

/* Escape text before it goes into innerHTML */
function esc(text) {
  const d = document.createElement("div");
  d.textContent = String(text);
  return d.innerHTML;
}

function toast(message) {
  $("#toastText").textContent = message;
  bootstrap.Toast.getOrCreateInstance($("#appToast"), { delay: 2800 }).show();
}

function save() {
  store.set("cc_joined", state.joined);
  store.set("cc_registered", state.registered);
  store.set("cc_proposals", state.proposals);
  if (state.profile) store.set("cc_profile", state.profile);
}

/* ---------- Clubs ---------- */
function filteredClubs() {
  const q = state.search.trim().toLowerCase();
  return CLUBS
    .filter(c => state.category === "all" || c.cat === state.category)
    .filter(c => !q || (c.name + " " + c.desc + " " + CATEGORIES[c.cat].label).toLowerCase().includes(q))
    .sort((a, b) => state.sort === "members" ? b.members - a.members : a.name.localeCompare(b.name));
}

function renderChips() {
  const box = $("#categoryChips");
  const items = [["all", "All clubs"], ...Object.entries(CATEGORIES).map(([k, v]) => [k, v.label])];
  box.innerHTML = items.map(([key, label]) =>
    `<button type="button" class="chip" data-cat="${key}" aria-pressed="${state.category === key}">${esc(label)}</button>`
  ).join("");
}

function renderClubs() {
  const list = filteredClubs();
  $("#clubCount").textContent = `Showing ${list.length} of ${CLUBS.length} clubs`;
  $("#clubEmpty").classList.toggle("d-none", list.length > 0);

  $("#clubGrid").innerHTML = list.map(c => {
    const joined = state.joined.includes(c.id);
    return `
      <div class="col-md-6 col-xl-4">
        <article class="club-card" style="--cat:${CATEGORIES[c.cat].color}">
          <span class="cat-tag">${esc(CATEGORIES[c.cat].label)}</span>
          <h3>${esc(c.name)}</h3>
          <p>${esc(c.desc)}</p>
          <div class="club-meta"><i class="bi bi-people me-1"></i>${c.members + (joined ? 1 : 0)} members &nbsp;|&nbsp; <i class="bi bi-clock me-1"></i>${esc(c.meets)}</div>
          <div class="actions">
            <button class="btn btn-outline-ink" data-details="${c.id}" type="button">Details</button>
            <button class="btn ${joined ? "btn-joined" : "btn-ink"}" data-join="${c.id}" type="button">${joined ? "Joined" : "Join club"}</button>
          </div>
        </article>
      </div>`;
  }).join("");
}

function toggleJoin(id) {
  const club = clubById(id);
  const i = state.joined.indexOf(id);
  if (i === -1) { state.joined.push(id); toast(`You joined ${club.name}.`); }
  else { state.joined.splice(i, 1); toast(`You left ${club.name}.`); }
  save();
  refreshAll();
}

/* Club detail modal */
let modalClubId = null;
function openClubModal(id) {
  const c = clubById(id);
  modalClubId = id;
  const cat = CATEGORIES[c.cat];
  const tag = $("#clubModalCat");
  tag.textContent = cat.label;
  tag.style.setProperty("--cat", cat.color);
  $("#clubModalTitle").textContent = c.name;
  $("#clubModalDesc").textContent = c.desc;
  $("#clubModalMeets").textContent = c.meets;
  $("#clubModalVenue").textContent = c.venue;
  $("#clubModalMembers").textContent = c.members + (state.joined.includes(id) ? 1 : 0);
  $("#clubModalJoin").textContent = state.joined.includes(id) ? "Leave club" : "Join club";

  const upcoming = EVENTS.filter(e => e.club === id && !isPast(e)).sort((a, b) => a.date.localeCompare(b.date));
  $("#clubModalEvents").innerHTML = upcoming.length
    ? upcoming.map(e => `<li><span>${esc(e.title)}<span class="sub">${esc(fmtFull(e))}, ${esc(e.time)}</span></span></li>`).join("")
    : `<li class="my-empty">No upcoming events from this club yet.</li>`;

  bootstrap.Modal.getOrCreateInstance($("#clubModal")).show();
}

/* ---------- Events ---------- */
function filteredEvents() {
  let list = EVENTS.slice();
  if (state.eventFilter === "upcoming") list = list.filter(e => !isPast(e));
  if (state.eventFilter === "past") list = list.filter(isPast);
  if (state.eventFilter === "registered") list = list.filter(e => state.registered.includes(e.id));
  return list.sort((a, b) => state.eventFilter === "past" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
}

function renderEvents() {
  const list = filteredEvents();
  const empty = $("#eventEmpty");
  empty.classList.toggle("d-none", list.length > 0);
  $("#eventEmptyText").innerHTML = state.eventFilter === "registered"
    ? "<strong>You have not registered for any event yet.</strong><br>Open the Upcoming tab and tap Register."
    : "<strong>Nothing to show here.</strong>";

  $("#eventList").innerHTML = list.map(e => {
    const club = clubById(e.club);
    const left = seatsLeft(e);
    const mine = state.registered.includes(e.id);
    const past = isPast(e);
    const pct = Math.min(100, Math.round(((e.seats - left) / e.seats) * 100));
    let button;
    if (past) button = `<button class="btn btn-outline-ink btn-sm" disabled type="button">Event ended</button>`;
    else if (mine) button = `<button class="btn btn-joined btn-sm" data-reg="${e.id}" type="button">Registered. Cancel</button>`;
    else if (left <= 0) button = `<button class="btn btn-outline-ink btn-sm" disabled type="button">Full</button>`;
    else button = `<button class="btn btn-ink btn-sm" data-reg="${e.id}" type="button">Register</button>`;

    return `
      <div class="col-lg-6">
        <article class="event-card" style="--cat:${CATEGORIES[club.cat].color}">
          <div class="date-chip"><b>${esc(fmtDay(e))}</b><small>${esc(fmtMonth(e))}</small></div>
          <div class="flex-grow-1">
            <h3>${esc(e.title)}</h3>
            <div class="meta">${esc(club.name)} | ${esc(e.time)} | ${esc(e.venue)}</div>
            <div class="seat-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
            <div class="seats-text mb-3">${past ? "Event ended" : (left > 0 ? left + " of " + e.seats + " seats left" : "No seats left")}</div>
            ${button}
          </div>
        </article>
      </div>`;
  }).join("");
}

function toggleRegister(id) {
  const ev = EVENTS.find(e => e.id === id);
  const i = state.registered.indexOf(id);
  if (i === -1) {
    if (seatsLeft(ev) <= 0) return;
    state.registered.push(id);
    toast(`Registered for ${ev.title}.`);
  } else {
    state.registered.splice(i, 1);
    toast(`Registration cancelled for ${ev.title}.`);
  }
  save();
  refreshAll();
}

/* ---------- Hero ---------- */
function renderHero() {
  const next = EVENTS.filter(e => !isPast(e)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  $("#heroEvents").innerHTML = next.map(e => `
    <li>
      <div class="date-chip"><b>${esc(fmtDay(e))}</b><small>${esc(fmtMonth(e))}</small></div>
      <div><span class="t">${esc(e.title)}</span><span class="m">${esc(e.time)} | ${esc(e.venue)}</span></div>
    </li>`).join("");

  $("#statClubs").textContent = CLUBS.length;
  $("#statEvents").textContent = EVENTS.filter(e => !isPast(e)).length;
  const total = CLUBS.reduce((s, c) => s + c.members, 0) + state.joined.length;
  $("#statMembers").textContent = total.toLocaleString("en-IN");
  $("#navCount").textContent = state.joined.length + state.registered.length;
}

/* ---------- My space ---------- */
function renderMySpace() {
  const clubs = state.joined.map(clubById).filter(Boolean);
  $("#myClubsCount").textContent = clubs.length;
  $("#myClubs").innerHTML = clubs.length
    ? clubs.map(c => `<li><span>${esc(c.name)}<span class="sub">${esc(c.meets)}</span></span><button class="link-btn" data-join="${c.id}" type="button">Leave</button></li>`).join("")
    : `<li class="my-empty">You have not joined a club yet. <a href="#clubs">Browse clubs</a></li>`;

  const evs = EVENTS.filter(e => state.registered.includes(e.id)).sort((a, b) => a.date.localeCompare(b.date));
  $("#myEventsCount").textContent = evs.length;
  $("#myEvents").innerHTML = evs.length
    ? evs.map(e => `<li><span>${esc(e.title)}<span class="sub">${esc(fmtFull(e))}, ${esc(e.time)}</span></span>${isPast(e) ? "" : `<button class="link-btn" data-reg="${e.id}" type="button">Cancel</button>`}</li>`).join("")
    : `<li class="my-empty">No registrations yet. <a href="#events">See events</a></li>`;

  $("#myProposalsCount").textContent = state.proposals.length;
  $("#myProposals").innerHTML = state.proposals.length
    ? state.proposals.map((p, idx) => `<li><span>${esc(p.name)}<span class="sub">${esc(CATEGORIES[p.cat].label)} | ${esc(p.members)} interested | Status: Under review</span></span><button class="link-btn" data-del-proposal="${idx}" type="button">Withdraw</button></li>`).join("")
    : `<li class="my-empty">No proposals yet. <a href="#propose">Start a club</a></li>`;
}

function fillProfile() {
  if (!state.profile) return;
  $("#pName").value = state.profile.name;
  $("#pReg").value = state.profile.reg;
  $("#pDept").value = state.profile.dept;
  $("#pYear").value = state.profile.year;
  showProfileSaved();
}
function showProfileSaved() {
  const el = $("#profileSaved");
  el.textContent = `Saved for ${state.profile.name}, ${state.profile.dept}, year ${state.profile.year}.`;
  el.classList.remove("d-none");
}

/* ---------- Refresh everything that depends on state ---------- */
function refreshAll() {
  renderClubs();
  renderEvents();
  renderHero();
  renderMySpace();
}

/* ---------- Event wiring ---------- */
document.addEventListener("DOMContentLoaded", () => {
  /* Category options in the proposal form */
  $("#clubCat").insertAdjacentHTML("beforeend",
    Object.entries(CATEGORIES).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join(""));

  renderChips();
  refreshAll();
  fillProfile();

  /* Club filters */
  $("#categoryChips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderChips();
    renderClubs();
  });
  $("#clubSearch").addEventListener("input", (e) => { state.search = e.target.value; renderClubs(); });
  $("#clubSort").addEventListener("change", (e) => { state.sort = e.target.value; renderClubs(); });
  $("#clearFilters").addEventListener("click", () => {
    state.category = "all"; state.search = "";
    $("#clubSearch").value = ""; $("#heroSearch").value = "";
    renderChips(); renderClubs();
  });

  /* Hero search jumps to the clubs list with the term applied */
  $("#heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = $("#heroSearch").value;
    $("#clubSearch").value = state.search;
    renderClubs();
    $("#clubs").scrollIntoView({ behavior: "smooth" });
  });

  /* One delegated click handler for join / details / register / withdraw buttons */
  document.addEventListener("click", (e) => {
    const join = e.target.closest("[data-join]");
    if (join) return toggleJoin(join.dataset.join);
    const details = e.target.closest("[data-details]");
    if (details) return openClubModal(details.dataset.details);
    const reg = e.target.closest("[data-reg]");
    if (reg) return toggleRegister(reg.dataset.reg);
    const del = e.target.closest("[data-del-proposal]");
    if (del) {
      state.proposals.splice(Number(del.dataset.delProposal), 1);
      save(); renderMySpace();
      toast("Proposal withdrawn.");
    }
  });

  $("#clubModalJoin").addEventListener("click", () => {
    toggleJoin(modalClubId);
    bootstrap.Modal.getInstance($("#clubModal")).hide();
  });

  /* Event tabs */
  $("#eventTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    document.querySelectorAll("#eventTabs .nav-link").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.eventFilter = btn.dataset.filter;
    renderEvents();
  });

  /* Profile form */
  $("#profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;
    state.profile = {
      name: $("#pName").value.trim(),
      reg: $("#pReg").value.trim().toUpperCase(),
      dept: $("#pDept").value,
      year: $("#pYear").value
    };
    save();
    showProfileSaved();
    toast("Profile saved.");
  });

  /* Proposal form */
  $("#clubPurpose").addEventListener("input", (e) => { $("#purposeCount").textContent = e.target.value.length; });
  $("#proposalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;
    state.proposals.push({
      name: $("#clubName").value.trim(),
      cat: $("#clubCat").value,
      purpose: $("#clubPurpose").value.trim(),
      email: $("#clubEmail").value.trim(),
      members: Number($("#clubMembers").value)
    });
    save();
    form.reset();
    form.classList.remove("was-validated");
    $("#purposeCount").textContent = "0";
    renderMySpace();
    toast("Proposal sent. Track it in My space.");
  });

  /* Reset */
  $("#resetAll").addEventListener("click", () => {
    if (!confirm("Clear your joined clubs, registrations, proposals and profile from this browser?")) return;
    store.clear();
    state.joined = []; state.registered = []; state.proposals = []; state.profile = null;
    $("#profileForm").reset();
    $("#profileForm").classList.remove("was-validated");
    $("#profileSaved").classList.add("d-none");
    refreshAll();
    toast("Your data was cleared.");
  });
});
