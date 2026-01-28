export default function ProjectsPage() {
const projects = [
{
id: "studio-nord",
name: "Studio Nord — Brand launch",
client: "Studio Nord",
status: "Planning",
deadline: "2026-02-14",
nextAction: "Lukitse shot list + sivuston IA (rakenne)",
},
];

return (
<main style={{ padding: 24, fontFamily: "ui-sans-serif, system-ui" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "baseline" }}>
<h1 style={{ fontSize: 24, fontWeight: 700 }}>Projects</h1>
<a href="/" style={{ textDecoration: "underline" }}>← Overview</a>
</div>

<div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
{projects.map((p) => (
<div key={p.id} id={p.id} style={{ border: "1px solid #222", borderRadius: 12, padding: 14 }}>
<div style={{ fontWeight: 700 }}>{p.name}</div>
<div style={{ opacity: 0.8, fontSize: 12 }}>{p.client}</div>
<div style={{ marginTop: 10, fontSize: 12 }}>
<div><b>Status:</b> {p.status}</div>
<div><b>Deadline:</b> {p.deadline}</div>
<div style={{ marginTop: 8 }}><b>Next:</b> {p.nextAction}</div>
</div>
</div>
))}
</div>
</main>
);
}