// made-up children for the little phone on the portal's Rooms tab (?preview). It never talks to Google and nothing is saved.
(() => {
  const D = Date, at = D.parse("2027-02-01T23:30:00Z"), t0 = D.now(); class F extends D { constructor(...x) { x.length ? super(...x) : super(at + D.now() - t0); } static now() { return at + D.now() - t0; } } window.Date = F;   // (always the same made-up Tuesday)
  const y = "2027", kids = ["Ada", "Ben", "Cleo", "Dev", "Edie", "Finn", "Gus", "Hana"], days = {}, wk = "2027-02-01";
  ["mon", "tue", "wed", "thu", "fri"].forEach((k, i) => { days[k] = { date: "2027-02-0" + (i + 1), holiday: "", closed: false, routine: ["Fridge temp", "Playground check"], checks: [], notes: k === "tue" ? [{ id: "n1", by: "Jo", text: "Hats are in the basket by the door today.", tag: "reminder", link: "", at: "2027-02-01T22:15:00Z", likes: [], seen: [], replies: [] }] : [] }; });
  const setup = { room: { key: "preview", name: "Our Room", leaf: "maple", off: [] }, kids: { [y]: kids }, days: { [y]: Object.fromEntries(kids.map(k => [k, ["mon", "tue", "wed"]])) },
    settings: { terms: { [y]: [["2027-01-28", "2027-04-02"], ["2027-04-19", "2027-06-25"], ["2027-07-12", "2027-09-17"], ["2027-10-04", "2027-12-20"]] }, staff: ["Sam", "Jo", "Mel"] },
    seen: [], inbox: [], recent: [], voice: {}, projects: [{ id: "pjmadeup1", title: "Our bug hotel", icon: "🐞", colour: "#2a6b3c", children: ["Ada", "Ben"], started: "2027-01-28", year: y, n: 3 }],
    board: { at: "2027-02-01T23:30:00Z", today: "2027-02-02", routine: ["Fridge temp", "Playground check"], meds: [], team: [], tags: [], roomAt: "Room", showRefl: true, weeks: { [wk]: { pinned: [], days, jobs: [] } } },
    extras: { checklists: { options: ["Complete", "In progress", "Absent"], year: y, students: kids.map((n, i) => ({ id: "s" + i, name: n, year: y })), acts: [{ id: "a1", name: "Name writing", term: "Term 1", marks: { s0: "Complete" } }] },
      ideas: [], ideaTags: [], waiting: [], reflections: { written: [], waiting: [] }, quests: [], sun: { year: y, items: [["Ben", "", "Moisturiser goes on first"], ["Edie", "", ""], ["Hana", "told", ""]].map(([name, status, note], i) => ({ id: "su" + i, name, status, note })) }, sport: { name: "Sport", when: "Tuesday 9:30 am", about: "", year: y, kids, groups: [{ name: "Group 1", kids: kids.slice(0, 4) }, { name: "Group 2", kids: kids.slice(4) }], notes: [] } } };
  const ids = l => ({ saved: l.map(w => w._id || w.id || w.item._id), gone: [] }), here = l => Object.fromEntries((l || []).map(i => [i, "inbox"]));
  const api = { getSetup: () => setup, getBoard: () => setup.board, getExtras: () => setup.extras, saveObservations: ids, saveVoice: ids, saveProject: ids, saveBoard: ids, saveExtra: ids, whereAre: here, voiceWhere: here, projectWhere: here, boardWhere: here };
  window.PREVIEW_CALL = async (fn, args) => JSON.parse(JSON.stringify(api[fn] ? api[fn](...args) : "deleted"));
  // the Rooms tab says which room to look like: { look: { name, leaf, off } }
  let look = null; const show = () => { if (!look || !S) return; setup.room = S.room = look; document.querySelectorAll(".sheet-bg").forEach(x => x.remove()); view = { name: "home" }; draw(); };
  addEventListener("message", e => { const l = e.source === window.parent && e.data && e.data.look; if (!l) return; look = { key: "preview", name: String(l.name || "Our Room").slice(0, 24), leaf: String(l.leaf || ""), off: (Array.isArray(l.off) ? l.off : []).map(String) }; show(); });
  const tell = setInterval(() => { if (!S) return; clearInterval(tell); show(); if (window.parent !== window) window.parent.postMessage("appready", "*"); }, 100);
})();
