#!/usr/bin/env node
// Membuat GitHub Project "Jejakerja" beserta field, label, epic, user story, task, dan relasinya
// dari project-data.json. Aman dijalankan ulang: item yang sudah ada dilewati, tidak dibuat dobel.
//
// Pemakaian (butuh gh login dengan scope project, kecuali --dry-run):
//   node setup-project.mjs --sprint-start 2026-12-14                  buat yang belum ada
//   node setup-project.mjs --sprint-start 2026-12-14 --dry-run        pratinjau ke file, tanpa menyentuh GitHub
//   node setup-project.mjs --sprint-start 2026-12-14 --verify         cek saja: bandingkan GitHub dengan rencana, tidak mengubah apa pun
//   node setup-project.mjs --sprint-start 2026-12-14 --fix            pulihkan judul, isi, label, status buka/tutup, item, dan relasi
//   node setup-project.mjs --sprint-start 2026-12-14 --fix --reset-fields
//                                                                     juga timpa semua field (termasuk Status) ke nilai rencana
//
// Dibuat untuk jejakerja-docs/tools/github-project. Tidak menyimpan token apa pun; autentikasi lewat gh.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "project-data.json"), "utf8"));
const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const VERIFY = args.includes("--verify");
const FIX = args.includes("--fix");
const RESET = args.includes("--reset-fields");
if (VERIFY && FIX) { console.error("Pilih salah satu: --verify atau --fix"); process.exit(1); }
if (RESET && !FIX) { console.error("--reset-fields hanya bisa dipakai bersama --fix"); process.exit(1); }
const startIdx = args.indexOf("--sprint-start");
const SPRINT_START = startIdx >= 0 ? args[startIdx + 1] : undefined;
if (!SPRINT_START || !/^\d{4}-\d{2}-\d{2}$/.test(SPRINT_START)) {
  console.error("Wajib isi tanggal mulai Sprint 1, contoh: --sprint-start 2026-12-14");
  process.exit(1);
}

const ORG = data.org;
const DOCS = "jejakerja-docs";
const BLOB = `https://github.com/${ORG}/${DOCS}/blob/main/docs`;
const STATUS_OPTIONS = [
  { name: "Backlog", color: "GRAY", description: "Belum dimulai", was: ["Todo", "Backlog"] },
  { name: "Ready", color: "BLUE", description: "Siap dikerjakan di sprint ini", was: ["Ready"] },
  { name: "In progress", color: "YELLOW", description: "Sedang dikerjakan", was: ["In Progress", "In progress"] },
  { name: "In review", color: "PURPLE", description: "PR dibuka, menunggu CI dan review", was: ["In review", "In Review"] },
  { name: "Done", color: "GREEN", description: "Selesai sesuai Definition of Done", was: ["Done"] },
];
const SELECT_FIELDS = {
  Priority: [["Must", "RED"], ["Should", "ORANGE"], ["Could", "GRAY"]],
  Kategori: [["Story", "GREEN"], ["Enabler", "BLUE"], ["Spike", "PINK"], ["QA", "YELLOW"], ["User story", "PURPLE"], ["Epic", "PURPLE"], ["Tracking", "GRAY"]],
  "Work package": Object.entries(data.wp).map(([k, v]) => [`${k} ${v}`, "GRAY"]),
  Release: [["R1", "BLUE"], ["R2", "PURPLE"]],
};
const TEXT_FIELDS = ["Task ID", "Requirements"];
const LABELS = [
  ["kind:epic", "8250df", "Epic dari USER_STORIES.md"],
  ["kind:user-story", "1f883d", "User story dari USER_STORIES.md"],
  ["kind:task", "0969da", "Task dari PRODUCT_BACKLOG.md"],
  ["kind:tracking", "6e7781", "Issue pelacak lintas repo"],
];

const warnings = [];
const preview = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms * (process.env.JEJAKERJA_NO_PACE ? 0 : 1)));

// ---------- Akses GitHub lewat gh ----------
// JEJAKERJA_NO_PACE hanya untuk uji otomatis skrip ini dengan gh tiruan.
const PACE = process.env.JEJAKERJA_NO_PACE ? 0 : 1;
const sleepSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms * PACE);
function gh(argv, input) {
  if (DRY) throw new Error("gh dipanggil saat dry-run");
  for (let attempt = 1; ; attempt++) {
    try {
      const out = execFileSync("gh", argv, {
        input, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"],
      });
      return out.trim() ? JSON.parse(out) : null;
    } catch (e) {
      const msg = (e.stderr || e.stdout || e.message || "").toString().trim();
      if (attempt < 4 && /secondary rate limit|rate limit exceeded|abuse|timeout|something went wrong|500|502|503|504/i.test(msg)) {
        console.log(`   GitHub sedang sibuk atau membatasi kecepatan, menunggu 60 detik lalu mencoba lagi (percobaan ${attempt}/3)`);
        sleepSync(60000);
        continue;
      }
      const err = new Error(msg || "gh gagal");
      err.ghOutput = msg;
      throw err;
    }
  }
}
const rest = (method, path, body) =>
  gh(["api", "--method", method, path, ...(body ? ["--input", "-"] : [])], body ? JSON.stringify(body) : undefined);
function gql(query, variables = {}) {
  const res = gh(["api", "graphql", "--input", "-"], JSON.stringify({ query, variables }));
  if (res && res.errors) {
    const err = new Error(res.errors.map((x) => x.message).join("; "));
    err.ghOutput = err.message;
    throw err;
  }
  return res.data;
}
function restAll(path) {
  const all = [];
  for (let page = 1; ; page++) {
    const sep = path.includes("?") ? "&" : "?";
    const batch = gh(["api", `${path}${sep}per_page=100&page=${page}`]);
    all.push(...batch);
    if (batch.length < 100) return all;
  }
}

// ---------- Isi issue ----------
const marker = (id) => `<!-- jejakerja:${id} -->`;
const reqText = (kind, id) => data.requirements[kind]?.[id]?.text ?? "";
const acLine = (a) => `- [ ] **${a}** ${data.acceptanceCriteria[a].text}`;
const issueRef = (issue) => (issue ? `${ORG}/${issue.repo}#${issue.number}` : null);

function epicBody(e) {
  return [
    marker(e.id),
    `Epic **${e.id}: ${e.title}** dari [USER_STORIES.md](${BLOB}/requirements/USER_STORIES.md).`,
    "",
    "User story di epic ini tampil sebagai sub-issue di bawah.",
    "",
    ...e.stories.map((s) => `- ${s}`),
  ].join("\n");
}

function storyBody(s, refs) {
  const lines = [marker(s.id), `**Epic:** ${issueRef(refs[s.epic]) ?? s.epic}`, "", `> ${s.text}`, "", "## Requirement"];
  for (const f of s.frs) lines.push(`- **${f}** ${reqText("FR", f)}`);
  for (const n of s.nfrs) lines.push(`- **${n}** ${reqText("NFR", n)}`);
  lines.push("", "## Acceptance criteria", ...s.acs.map(acLine));
  lines.push("", "## Task", "Task yang mewujudkan story ini tampil sebagai sub-issue di bawah.", "",
    `Sumber: [ACCEPTANCE_CRITERIA.md](${BLOB}/requirements/ACCEPTANCE_CRITERIA.md), [REQUIREMENTS_TRACEABILITY_MATRIX.md](${BLOB}/requirements/REQUIREMENTS_TRACEABILITY_MATRIX.md)`);
  return lines.join("\n");
}

function taskBody(t, refs) {
  const L = [marker(t.id), "| | |", "|---|---|",
    `| Task | ${t.id} |`, `| Tipe | ${t.type} |`, `| Prioritas | ${t.priority} |`,
    `| Estimasi | ${t.estimate} jam (PERT) |`, `| Sprint | ${t.sprint} |`, `| Release | ${t.release} |`,
    `| Work package | ${t.wp} ${t.wpName} |`, `| Acuan | ${t.refRaw} |`, "", "## Requirement yang dipenuhi"];
  const groups = [["FR", t.frs], ["NFR", t.nfrs], ["SR", t.srs], ["BR", t.brs], ["KPI", t.kpis]];
  let any = false;
  for (const [kind, ids] of groups) for (const id of ids) { L.push(`- **${id}** ${reqText(kind, id)}`); any = true; }
  if (!any) L.push(`- Tidak ada requirement langsung. Acuan: ${t.refRaw}.`);
  L.push("", "## User story");
  L.push(...(t.us.length ? t.us.map((u) => `- ${issueRef(refs[u]) ?? u}`) : ["- Tidak ada (task enabler atau QA)."]));
  L.push("", "## Acceptance criteria dan ukuran verifikasi");
  if (t.acs.length) L.push(...t.acs.map(acLine));
  for (const n of t.nfrs) L.push(`- [ ] **${n}** terverifikasi dengan metode: ${data.requirements.NFR[n].verify}`);
  for (const s of t.srs) L.push(`- [ ] **${s}** terverifikasi. Lihat [SECURITY_REQUIREMENTS.md](${BLOB}/security/SECURITY_REQUIREMENTS.md)`);
  for (const k of t.kpis) L.push(`- [ ] **${k}** tercapai`);
  if (!t.acs.length && !t.nfrs.length && !t.srs.length && !t.kpis.length) L.push(`- [ ] Sesuai acuan: ${t.refRaw}`);
  L.push("", "## Dependensi");
  L.push(...(t.deps.length ? t.deps.map((d) => `- ${issueRef(refs[d]) ?? d} (${d})`) : ["- Tidak ada"]));
  L.push("", "## Definition of Done",
    "- [ ] Sesuai requirement, business rules, dan ADR; mengikuti `docs/rules/`",
    "- [ ] Tes relevan (termasuk kasus negatif) ditambahkan dan lulus; output tes ditunjukkan",
    "- [ ] Lint, type check, build, dan security scan di CI lulus",
    "- [ ] Jika menyentuh UI: i18n id dan en, tema terang dan gelap, lebar 360 sampai 1440 px",
    "- [ ] Acceptance criteria diverifikasi di staging dengan bukti",
    "- [ ] RTM diperbarui (kolom Implementasi dan Test); ADR bila ada keputusan baru",
    "", `Daftar lengkap: [DEFINITION_OF_DONE.md](${BLOB}/planning/DEFINITION_OF_DONE.md). Cakupan requirement: [REQUIREMENT_COVERAGE.md](${BLOB}/planning/REQUIREMENT_COVERAGE.md).`);
  return L.join("\n");
}

function trackingBody(refs) {
  const L = [marker("RTM"), "Pelacak cakupan requirement. Centang sebuah requirement setelah semua task-nya Done dan buktinya tercatat di RTM.", "",
    `Sumber: [REQUIREMENT_COVERAGE.md](${BLOB}/planning/REQUIREMENT_COVERAGE.md)`, ""];
  const names = { FR: "Functional Requirements", NFR: "Non-Functional Requirements", SR: "Security Requirements", BR: "Business Rules", KPI: "KPI" };
  for (const kind of ["FR", "NFR", "SR", "BR", "KPI"]) {
    L.push(`## ${names[kind]}`);
    for (const [id, v] of Object.entries(data.requirements[kind])) {
      const links = v.tasks.map((t) => issueRef(refs[t]) ?? t).join(", ");
      L.push(`- [ ] **${id}** ${links}`);
    }
    L.push("");
  }
  L.push("## User Stories");
  for (const s of data.stories) L.push(`- [ ] **${s.id}** ${issueRef(refs[s.id]) ?? s.id}`);
  return L.join("\n");
}

// ---------- Rencana item ----------
const items = [];
for (const e of data.epics) items.push({ id: e.id, repo: DOCS, kind: "epic", title: `${e.id}: ${e.title}`, labels: ["kind:epic"], body: (r) => epicBody(e), src: e });
for (const s of data.stories) items.push({ id: s.id, repo: DOCS, kind: "story", title: `${s.id}: ${s.title}`, labels: ["kind:user-story"], body: (r) => storyBody(s, r), src: s });
for (const t of data.tasks) items.push({ id: t.id, repo: t.repo, kind: "task", title: `${t.id}: ${t.title}`, labels: ["kind:task"], body: (r) => taskBody(t, r), src: t });
items.push({ id: "RTM", repo: DOCS, kind: "tracking", title: "Pelacak cakupan requirement (RTM)", labels: ["kind:tracking"], body: (r) => trackingBody(r), src: null });

// Urutan aman: dependensi task harus sudah dibuat lebih dulu agar tautannya bisa ditulis.
const order = data.tasks.map((t) => t.id);
for (const t of data.tasks) for (const d of t.deps) if (order.indexOf(d) > order.indexOf(t.id)) warnings.push(`${t.id} bergantung pada ${d} yang dibuat sesudahnya; tautan ditulis sebagai teks.`);

function iterations() {
  const res = [];
  const start = new Date(`${SPRINT_START}T00:00:00Z`);
  for (let i = 0; i < 4; i++) {
    const d = new Date(start.getTime() + i * 7 * 86400000);
    res.push({ title: `Sprint ${i + 1}`, startDate: d.toISOString().slice(0, 10), duration: 7 });
  }
  return res;
}

function fieldValues(it) {
  const t = it.src;
  if (it.kind === "task") {
    const reqs = [...t.frs, ...t.nfrs, ...t.srs, ...t.brs, ...t.kpis].join(", ") || t.refRaw;
    return { Status: t.status, Estimate: t.estimate, Priority: t.priority, Kategori: t.type,
      "Work package": `${t.wp} ${t.wpName}`, Release: t.release, Sprint: `Sprint ${t.sprint.slice(1)}`,
      Requirements: reqs, "Task ID": t.id };
  }
  if (it.kind === "story") return { Status: "Backlog", Kategori: "User story", Requirements: [...t.frs, ...t.nfrs].join(", "), "Task ID": t.id };
  if (it.kind === "epic") return { Status: "Backlog", Kategori: "Epic", "Task ID": t.id };
  return { Status: "In progress", Kategori: "Tracking", "Task ID": "RTM" };
}

// ---------- Dry run ----------
if (DRY) {
  const refs = {};
  let n = 1;
  for (const it of items) refs[it.id] = { repo: it.repo, number: n++ };
  const out = [`# Pratinjau GitHub Project (dry-run)`, "", `Sprint: ${iterations().map((i) => `${i.title} ${i.startDate}`).join(", ")}`, "",
    `Jumlah item: ${items.length} (epic ${data.epics.length}, user story ${data.stories.length}, task ${data.tasks.length}, tracking 1)`, ""];
  for (const it of items) {
    out.push(`---`, `## [${it.repo}] ${it.title}`, `Label: ${it.labels.join(", ")}`, `Field: ${JSON.stringify(fieldValues(it))}`, "", it.body(refs), "");
  }
  writeFileSync(join(here, "dry-run-preview.md"), out.join("\n"));
  console.log(`Dry-run selesai: ${items.length} item. Pratinjau di dry-run-preview.md`);
  if (warnings.length) console.log("Peringatan:\n- " + warnings.join("\n- "));
  process.exit(0);
}

// ---------- Jalankan ke GitHub ----------
const findings = [];
const note = (msg) => { findings.push(msg); console.log(`   ! ${msg}`); };
const norm = (s) => (s || "").replace(/\r\n/g, "\n").trim();
const WRITE = !VERIFY;

async function main() {
  const mode = VERIFY ? "VERIFIKASI (tidak mengubah apa pun)" : FIX ? `PERBAIKAN${RESET ? " + reset field" : ""}` : "PEMBUATAN";
  console.log(`Mode: ${mode}`);
  console.log("1/8 Cek login gh");
  const me = gh(["api", "user"]).login;
  console.log(`   Login sebagai ${me}`);
  const org = gql(`query($l:String!){organization(login:$l){id}}`, { l: ORG }).organization;

  console.log("2/8 Label di 6 repo");
  const repoIds = {};
  for (const repo of data.repos) {
    repoIds[repo] = rest("GET", `repos/${ORG}/${repo}`).node_id;
    const existing = new Set(restAll(`repos/${ORG}/${repo}/labels`).map((l) => l.name));
    for (const [name, color, description] of LABELS) {
      if (existing.has(name)) continue;
      if (WRITE) rest("POST", `repos/${ORG}/${repo}/labels`, { name, color, description });
      else note(`Label ${name} tidak ada di ${repo}`);
    }
  }

  console.log("3/8 Baca issue dan PR yang ada");
  const refs = {};
  const outsiders = [];
  for (const repo of data.repos) {
    for (const is of restAll(`repos/${ORG}/${repo}/issues?state=all`)) {
      if (is.user && is.user.login !== me && is.state === "open") {
        outsiders.push(`${is.pull_request ? "PR" : "Issue"} ${repo}#${is.number} oleh ${is.user.login}: ${is.title}`);
      }
      if (is.pull_request) continue;
      const m = /<!-- jejakerja:([A-Z0-9-]+) -->/.exec(is.body || "");
      if (m && is.user?.login === me) {
        refs[m[1]] = { repo, number: is.number, nodeId: is.node_id, url: is.html_url, state: is.state,
          title: is.title, body: is.body, labels: (is.labels || []).map((l) => l.name) };
      } else if (m) {
        outsiders.push(`Issue ${repo}#${is.number} memakai penanda ${m[1]} tapi dibuat ${is.user?.login}`);
      }
    }
  }
  console.log(`   Issue rencana yang ditemukan: ${Object.keys(refs).length} dari ${items.length}`);

  console.log("4/8 Issue: buat yang belum ada, cek judul, isi, label, dan status buka/tutup");
  let created = 0, repaired = 0;
  for (const it of items) {
    const ref = refs[it.id];
    if (!ref) {
      if (!WRITE) { note(`${it.id} belum ada di ${it.repo}`); continue; }
      const payload = { title: it.title, body: it.body(refs), labels: it.labels };
      if (it.kind === "task") payload.assignees = [me];
      const is = rest("POST", `repos/${ORG}/${it.repo}/issues`, payload);
      refs[it.id] = { repo: it.repo, number: is.number, nodeId: is.node_id, url: is.html_url, state: is.state, title: is.title, body: is.body, labels: it.labels };
      created++;
      console.log(`   ${it.id} dibuat -> ${it.repo}#${is.number}`);
      await sleep(1500); // batas pembuatan konten GitHub
    }
  }
  for (const it of items) {
    const ref = refs[it.id];
    if (!ref) continue;
    const patch = {};
    if (ref.title !== it.title) patch.title = it.title;
    if (norm(ref.body) !== norm(it.body(refs))) patch.body = it.body(refs);
    const missingLabels = it.labels.filter((l) => !ref.labels.includes(l));
    if (missingLabels.length) patch.labels = [...new Set([...ref.labels, ...it.labels])];
    const wantClosed = it.kind === "task" && it.src.status === "Done";
    if (wantClosed && ref.state === "open") { patch.state = "closed"; patch.state_reason = "completed"; }
    if (!wantClosed && ref.state === "closed" && (FIX || VERIFY)) patch.state = "open";
    const keys = Object.keys(patch).filter((k) => k !== "state_reason");
    if (!keys.length) continue;
    if (VERIFY) { note(`${it.id} (${ref.repo}#${ref.number}) berbeda dari rencana: ${keys.join(", ")}`); continue; }
    if (!FIX && !patch.state) continue; // mode pembuatan hanya menutup task Done
    rest("PATCH", `repos/${ORG}/${ref.repo}/issues/${ref.number}`, patch);
    repaired++;
    console.log(`   ${it.id} dipulihkan: ${keys.join(", ")}`);
  }
  console.log(`   Dibuat: ${created}, dipulihkan: ${repaired}`);

  console.log("5/8 Project dan field");
  let project = gql(`query($l:String!){organization(login:$l){projectsV2(first:50){nodes{id number title url}}}}`, { l: ORG })
    .organization.projectsV2.nodes.find((p) => p.title === data.projectTitle);
  if (!project) {
    if (!WRITE) { note("Project Jejakerja belum ada"); return finish(null, refs, outsiders); }
    project = gql(`mutation($o:ID!,$t:String!){createProjectV2(input:{ownerId:$o,title:$t}){projectV2{id number title url}}}`,
      { o: org.id, t: data.projectTitle }).createProjectV2.projectV2;
    console.log(`   Project dibuat: ${project.url}`);
  } else console.log(`   Project ditemukan: ${project.url}`);
  if (WRITE) {
    gql(`mutation($p:ID!,$d:String!,$r:String!){updateProjectV2(input:{projectId:$p,shortDescription:$d,readme:$r,public:true}){projectV2{id}}}`, {
      p: project.id,
      d: "Rencana kerja Jejakerja: epic, user story, dan 70 task dari PRODUCT_BACKLOG",
      r: `Board kerja Jejakerja. Sumber data: [PRODUCT_BACKLOG.md](${BLOB}/planning/PRODUCT_BACKLOG.md) dan [REQUIREMENT_COVERAGE.md](${BLOB}/planning/REQUIREMENT_COVERAGE.md).`,
    });
    for (const repo of data.repos) {
      try { gql(`mutation($p:ID!,$r:ID!){linkProjectV2ToRepository(input:{projectId:$p,repositoryId:$r}){repository{id}}}`, { p: project.id, r: repoIds[repo] }); }
      catch (e) { if (!/already/i.test(e.ghOutput)) warnings.push(`Tautkan ${repo}: ${e.ghOutput}`); }
    }
  }

  const FIELDS_Q = `query($p:ID!){node(id:$p){... on ProjectV2{fields(first:50){nodes{
    ... on ProjectV2Field{id name dataType}
    ... on ProjectV2SingleSelectField{id name dataType options{id name}}
    ... on ProjectV2IterationField{id name dataType configuration{iterations{id title startDate}}}}}}}}`;
  const loadFields = () => Object.fromEntries(gql(FIELDS_Q, { p: project.id }).node.fields.nodes.map((f) => [f.name, f]));
  let fields = loadFields();

  const status = fields.Status;
  const wanted = STATUS_OPTIONS.map((o) => {
    const old = status.options.find((x) => o.was.includes(x.name));
    return { ...(old ? { id: old.id } : {}), name: o.name, color: o.color, description: o.description };
  });
  if (status.options.map((o) => o.name).join("|") !== wanted.map((o) => o.name).join("|")) {
    if (WRITE) gql(`mutation($f:ID!,$o:[ProjectV2SingleSelectFieldOptionInput!]){updateProjectV2Field(input:{fieldId:$f,singleSelectOptions:$o}){projectV2Field{... on ProjectV2SingleSelectField{id}}}}`, { f: status.id, o: wanted });
    else note(`Opsi Status berbeda: ${status.options.map((o) => o.name).join(", ")}`);
  }
  const create = (name, dataType, extra = {}) => {
    if (!WRITE) { note(`Field ${name} belum ada`); return; }
    gql(`mutation($i:CreateProjectV2FieldInput!){createProjectV2Field(input:$i){projectV2Field{... on ProjectV2Field{id}}}}`,
      { i: { projectId: project.id, name, dataType, ...extra } });
  };
  if (!fields.Estimate) create("Estimate", "NUMBER");
  for (const name of TEXT_FIELDS) if (!fields[name]) create(name, "TEXT");
  for (const [name, opts] of Object.entries(SELECT_FIELDS)) {
    if (!fields[name]) create(name, "SINGLE_SELECT", { singleSelectOptions: opts.map(([n, c]) => ({ name: n, color: c, description: "" })) });
    else for (const [n] of opts) if (!fields[name].options.some((o) => o.name === n)) note(`Opsi ${n} tidak ada di field ${name}`);
  }
  if (!fields.Sprint) {
    const its = iterations();
    create("Sprint", "ITERATION", { iterationConfiguration: { startDate: its[0].startDate, duration: 7, iterations: its } });
  }
  fields = loadFields();

  console.log("6/8 Item project dan isi field (beberapa menit, jangan ditutup)");
  const VALS = `fieldValues(first:30){nodes{
    ... on ProjectV2ItemFieldTextValue{text field{... on ProjectV2FieldCommon{name}}}
    ... on ProjectV2ItemFieldNumberValue{number field{... on ProjectV2FieldCommon{name}}}
    ... on ProjectV2ItemFieldSingleSelectValue{name field{... on ProjectV2FieldCommon{name}}}
    ... on ProjectV2ItemFieldIterationValue{title field{... on ProjectV2FieldCommon{name}}}}}`;
  const existingItems = {};
  const strangers = [];
  let cursor = null;
  do {
    const page = gql(`query($p:ID!,$c:String){node(id:$p){... on ProjectV2{items(first:100,after:$c){pageInfo{hasNextPage endCursor}
      nodes{id type content{... on Issue{id url} ... on PullRequest{id url}} ${VALS}}}}}}`, { p: project.id, c: cursor }).node.items;
    for (const n of page.nodes) {
      const values = {};
      for (const v of n.fieldValues?.nodes || []) {
        const name = v.field?.name;
        if (name) values[name] = v.text ?? v.number ?? v.name ?? v.title;
      }
      if (n.content) existingItems[n.content.id] = { itemId: n.id, values, url: n.content.url };
      else strangers.push(`Item tanpa issue (draft) di project: ${n.id}`);
    }
    cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (cursor);
  const planned = new Set(items.map((it) => refs[it.id]?.nodeId).filter(Boolean));
  for (const [cid, e] of Object.entries(existingItems)) if (!planned.has(cid)) strangers.push(`Item di luar rencana: ${e.url}`);

  const optionId = (field, name) => {
    const f = fields[field];
    const o = (f.options || []).find((x) => x.name === name) || (f.configuration?.iterations || []).find((x) => x.title === name);
    if (!o) throw new Error(`Opsi "${name}" tidak ada di field ${field}`);
    return o.id;
  };
  let filled = 0, pos = 0;
  for (const it of items) {
    pos++;
    const ref = refs[it.id];
    if (!ref) continue;
    let entry = existingItems[ref.nodeId];
    if (!entry) {
      if (!WRITE) { note(`${it.id} belum ada di project`); continue; }
      const itemId = gql(`mutation($p:ID!,$c:ID!){addProjectV2ItemById(input:{projectId:$p,contentId:$c}){item{id}}}`, { p: project.id, c: ref.nodeId }).addProjectV2ItemById.item.id;
      entry = existingItems[ref.nodeId] = { itemId, values: {} };
    }
    const vals = fieldValues(it);
    const diffs = Object.entries(vals).filter(([k, v]) => String(entry.values[k] ?? "") !== String(v));
    if (!diffs.length) { console.log(`   [${pos}/${items.length}] ${it.id} sesuai rencana`); continue; }
    const missing = diffs.filter(([k]) => entry.values[k] === undefined);
    const changed = diffs.filter(([k]) => entry.values[k] !== undefined);
    if (VERIFY) {
      for (const [k, v] of diffs) note(`${it.id} field ${k}: "${entry.values[k] ?? "(kosong)"}", rencana "${v}"`);
      continue;
    }
    // Default: isi field yang kosong saja. --reset-fields: timpa juga yang sudah berubah.
    const toSet = RESET ? diffs : missing;
    if (changed.length && !RESET) for (const [k, v] of changed) console.log(`   [${pos}/${items.length}] ${it.id} ${k} = "${entry.values[k]}" (rencana "${v}"), dibiarkan`);
    if (!toSet.length) continue;
    const parts = [];
    const vars = { p: project.id, i: entry.itemId };
    let k = 0;
    const ordered = toSet.sort(([a], [b]) => (a === "Task ID") - (b === "Task ID"));
    for (const [name, value] of ordered) {
      const f = fields[name];
      let v;
      if (f.dataType === "SINGLE_SELECT") v = { singleSelectOptionId: optionId(name, value) };
      else if (f.dataType === "ITERATION") v = { iterationId: optionId(name, value) };
      else if (f.dataType === "NUMBER") v = { number: value };
      else v = { text: String(value) };
      vars[`f${k}`] = f.id; vars[`v${k}`] = v;
      parts.push(`u${k}: updateProjectV2ItemFieldValue(input:{projectId:$p,itemId:$i,fieldId:$f${k},value:$v${k}}){clientMutationId}`);
      k++;
    }
    const decl = Object.keys(vars).filter((x) => /^[fv]\d+$/.test(x)).map((x) => `$${x}:${x[0] === "f" ? "ID!" : "ProjectV2FieldValue!"}`).join(",");
    gql(`mutation($p:ID!,$i:ID!,${decl}){${parts.join("\n")}}`, vars);
    filled++;
    console.log(`   [${pos}/${items.length}] ${it.id} field diisi: ${toSet.map(([n]) => n).join(", ")}`);
    sleepSync(700);
  }
  console.log(`   Item yang diisi: ${filled}`);

  console.log("7/8 Relasi: sub-issue dan dependensi (blocked by)");
  const SUB = `mutation($p:ID!,$c:ID!){addSubIssue(input:{issueId:$p,subIssueId:$c,replaceParent:true}){issue{id}}}`;
  const BLOCK = `mutation($i:ID!,$b:ID!){addBlockedBy(input:{issueId:$i,blockingIssueId:$b}){issue{id}}}`;
  const wantParent = {};
  for (const s of data.stories) wantParent[s.id] = s.epic;
  for (const t of data.tasks) if (t.us.length) wantParent[t.id] = t.us[0];
  let rel = 0, relFixed = 0;
  let blockedSupported = true;
  for (const it of items) {
    const ref = refs[it.id];
    if (!ref) continue;
    rel++;
    let actual = { parent: null, blockedBy: [] };
    try {
      const q = blockedSupported
        ? `query($i:ID!){node(id:$i){... on Issue{parent{id} blockedBy(first:30){nodes{id}}}}}`
        : `query($i:ID!){node(id:$i){... on Issue{parent{id}}}}`;
      const n = gql(q, { i: ref.nodeId }).node;
      actual = { parent: n.parent?.id ?? null, blockedBy: (n.blockedBy?.nodes || []).map((x) => x.id) };
    } catch (e) {
      if (blockedSupported && /blockedBy/i.test(e.ghOutput)) { blockedSupported = false; warnings.push("Dependensi blocked-by tidak bisa dibaca lewat API; hanya sub-issue yang dicek."); }
      else warnings.push(`Baca relasi ${it.id}: ${e.ghOutput}`);
    }
    const p = wantParent[it.id];
    if (p && refs[p] && actual.parent !== refs[p].nodeId) {
      if (VERIFY) note(`${it.id} belum menjadi sub-issue ${p}`);
      else { try { gql(SUB, { p: refs[p].nodeId, c: ref.nodeId }); relFixed++; } catch (e) { warnings.push(`${it.id} ke ${p}: ${e.ghOutput}`); } sleepSync(700); }
    }
    const deps = it.kind === "task" ? it.src.deps : [];
    for (const d of deps) {
      if (!refs[d] || (blockedSupported && actual.blockedBy.includes(refs[d].nodeId))) continue;
      if (VERIFY) { if (blockedSupported) note(`${it.id} belum diblokir oleh ${d}`); continue; }
      try { gql(BLOCK, { i: ref.nodeId, b: refs[d].nodeId }); relFixed++; }
      catch (e) { if (!/already|duplicate|exist/i.test(e.ghOutput)) warnings.push(`${it.id} diblokir ${d}: ${e.ghOutput}`); }
      sleepSync(700);
    }
    if (rel % 10 === 0 || rel === items.length) console.log(`   ${rel}/${items.length} issue dicek`);
  }
  if (!VERIFY) console.log(`   Relasi ditambahkan: ${relFixed}`);

  finish(project, refs, outsiders, strangers);
}

function finish(project, refs, outsiders, strangers = []) {
  console.log("8/8 Selesai");
  if (project) console.log(`   Project: ${project.url}`);
  if (refs.RTM) console.log(`   Issue RTM: ${refs.RTM.url}`);
  for (const id of ["T-011", "T-085"]) if (refs[id]) console.log(`   ${id}: ${refs[id].url}`);
  if (outsiders.length) console.log("\nIssue dan PR terbuka dari akun lain (periksa, jangan di-merge tanpa review):\n- " + outsiders.join("\n- "));
  if (strangers.length) console.log("\nItem project di luar rencana:\n- " + strangers.join("\n- "));
  if (VERIFY) console.log(findings.length ? `\nHasil: ${findings.length} perbedaan dari rencana (lihat tanda ! di atas). Jalankan dengan --fix untuk memulihkan.` : "\nHasil: semua sesuai rencana.");
  if (warnings.length) console.log("\nPeringatan (bukan fatal):\n- " + warnings.join("\n- "));
}

main().catch((e) => {
  console.error("\nBerhenti karena error:\n" + (e.ghOutput || e.stack));
  console.error("\nAman dijalankan ulang: item yang sudah dibuat akan dilewati.");
  process.exit(1);
});
