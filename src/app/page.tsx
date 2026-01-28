type Status = "Backlog" | "Planning" | "Shooting" | "Editing" | "Web build" | "QA" | "Publish";

const projects = [
{
id: "studio-nord",
name: "Studio Nord — Brand launch",
client: "Studio Nord",
status: "Planning" as Status,
deadline: "2026-02-14",
nextAction: "Lukitse shot list + sivuston IA (rakenne)",
},
];

const thisWeek = [
{ project: "Studio Nord", title: "Shot list lukkoon", due: "Pe 16:00", status: "In progress" },
{ project: "Studio Nord", title: "IA luonnos (landing)", due: "La 12:00", status: "Planned" },
{ project: "Studio Nord", title: "Kuvauspäivä", due: "Ma 09:00", status: "Planned" },
];

export default function Home() {
return (
<main style={{ padding: 24, fontFamily: "ui-sans-serif, system-ui" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "baseline" }}>
<h1 style={{ fontSize: 28, fontWeight: 700 }}>Creative Ops Dashboard</h1>
<a href="/projects" style={{ textDecoration: "underline" }}>Projects →</a>
</div>

<section style={{ marginTop: 24 }}>
<h2 style={{ fontSize: 18, fontWeight: 600 }}>This week</h2>
<div style={{ marginTop: 12, display: "grid", gap: 10 }}>
{thisWeek.map((t, i) => (
<div key={i} style={{ border: "1px solid #222", borderRadius: 10, padding: 12 }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
<div>
<div style={{ fontWeight: 600 }}>{t.title}</div>
<div style={{ opacity: 0.8, fontSize: 12 }}>{t.project}</div>
</div>
<div style={{ textAlign: "right", fontSize: 12, opacity: 0.9 }}>
<div>{t.due}</div>
<div>{t.status}</div>
</div>
</div>
</div>
))}
</div>
</section>

<section style={{ marginTop: 28 }}>
<h2 style={{ fontSize: 18, fontWeight: 600 }}>Active projects</h2>
<div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
{projects.map((p) => (
<a key={p.id} href={`/projects#${p.id}`} style={{ color: "inherit", textDecoration: "none" }}>
<div style={{ border: "1px solid #222", borderRadius: 12, padding: 14 }}>
<div style={{ fontWeight: 700 }}>{p.name}</div>
<div style={{ opacity: 0.8, fontSize: 12 }}>{p.client}</div>
<div style={{ marginTop: 10, fontSize: 12 }}>
<div><b>Status:</b> {p.status}</div>
<div><b>Deadline:</b> {p.deadline}</div>
</div>
<div style={{ marginTop: 10, fontSize: 12, opacity: 0.9 }}>
<b>Next:</b> {p.nextAction}
</div>
</div>
</a>
))}
</div>
</section>
</main>
);
}