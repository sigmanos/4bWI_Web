import { useMemo, useState } from "react";
import { Activity, AlertTriangle, ArrowUpRight, Bell, Check, CheckCircle2, ChevronDown, Clock3, Command, Cpu, Filter, LayoutDashboard, Plus, Search, Server, ShieldCheck, X } from "lucide-react";

type Incident = { id: string; title: string; service: string; severity: "Critical" | "High" | "Medium"; status: "Investigating" | "Monitoring" | "Resolved"; owner: string; age: string };
const seed: Incident[] = [
  { id: "INC-2048", title: "Elevated API latency in EU-West", service: "API Gateway", severity: "Critical", status: "Investigating", owner: "Maya Chen", age: "4m ago" },
  { id: "INC-2047", title: "Background jobs processing slowly", service: "Worker Cluster", severity: "High", status: "Monitoring", owner: "Alex Rivera", age: "18m ago" },
  { id: "INC-2046", title: "Intermittent checkout timeouts", service: "Payments", severity: "High", status: "Investigating", owner: "Sam Patel", age: "32m ago" },
  { id: "INC-2045", title: "Cache hit ratio below target", service: "Redis Cache", severity: "Medium", status: "Monitoring", owner: "Jordan Lee", age: "1h ago" },
  { id: "INC-2044", title: "Webhook delivery retries increased", service: "Event Bus", severity: "Medium", status: "Resolved", owner: "Taylor Kim", age: "2h ago" }
];
const serviceData = [
  { name: "API Gateway", uptime: "99.98%", latency: "84 ms", state: "Operational" },
  { name: "Payments", uptime: "99.95%", latency: "126 ms", state: "Degraded" },
  { name: "Worker Cluster", uptime: "99.91%", latency: "210 ms", state: "Degraded" },
  { name: "Redis Cache", uptime: "99.99%", latency: "8 ms", state: "Operational" }
];
const feed = [
  ["deploy", "Production deployment completed", "web-app v2.8.1 · main", "8 min ago"],
  ["resolve", "INC-2044 marked as resolved", "Event Bus · Taylor Kim", "24 min ago"],
  ["alert", "Latency threshold exceeded", "API Gateway · EU-West", "41 min ago"],
  ["deploy", "Staging deployment completed", "payments-api v1.14.0", "1 hr ago"]
];
function load(): Incident[] { try { return JSON.parse(localStorage.getItem("nova-incidents") || "null") || seed; } catch { return seed; } }

export default function App() {
  const [incidents, setIncidents] = useState<Incident[]>(load);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All incidents");
  const [selected, setSelected] = useState<Incident | null>(null);
  const [toast, setToast] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const active = incidents.filter(i => i.status !== "Resolved").length;
  const rows = useMemo(() => incidents.filter(i => {
    const text = (i.id + i.title + i.service + i.owner).toLowerCase();
    return text.includes(query.toLowerCase()) && (filter === "All incidents" || (filter === "Open" ? i.status !== "Resolved" : i.severity === filter));
  }), [incidents, query, filter]);
  function notify(message: string) { setToast(message); window.setTimeout(() => setToast(""), 2500); }
  function save(next: Incident[]) { setIncidents(next); localStorage.setItem("nova-incidents", JSON.stringify(next)); }
  function update(id: string, status: Incident["status"]) {
    const next = incidents.map(i => i.id === id ? { ...i, status } : i);
    save(next); setSelected(next.find(i => i.id === id) || null); notify(id + " moved to " + status.toLowerCase());
  }
  function create() {
    const item: Incident = { id: "INC-" + (2050 + incidents.length), title: "New service investigation", service: "API Gateway", severity: "Medium", status: "Investigating", owner: "You", age: "Just now" };
    save([item, ...incidents]); setCreateOpen(false); notify("Demo incident created");
  }
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><Command size={19}/></span>NOVA<span className="brand-light">OPS</span><em>BETA</em></div>
      <div className="workspace"><b>A</b><span><strong>Acme Engineering</strong><small>Pro workspace</small></span><ChevronDown size={14}/></div>
      <label>WORKSPACE</label>
      <nav><a className="active"><LayoutDashboard/> Overview</a><a><AlertTriangle/> Incidents <i>{active}</i></a><a><Server/> Services</a><a><Activity/> Deployments</a></nav>
      <label className="manage">MANAGE</label><nav><a><ShieldCheck/> On-call & security</a><a><Cpu/> Developer tools</a></nav>
      <div className="side-bottom"><div className="status-card"><span>● ALL SYSTEMS NORMAL</span><p>Your services are being monitored.</p>View status page ↗</div><div className="user"><b>JD</b><span><strong>Jamie Davis</strong><small>Workspace admin</small></span></div></div>
    </aside>
    <main>
      <header><div>Workspace <span>/</span> <b>Overview</b></div><section><small>● Live updates</small><Bell/><b className="avatar">JD</b></section></header>
      <div className="page">
        <div className="welcome"><div><small className="eyebrow">✦ THURSDAY, DECEMBER 17, 2026</small><h1>Good afternoon, Jamie <i>✦</i></h1><p>Here’s what’s happening across your infrastructure today.</p></div><button className="primary" onClick={() => setCreateOpen(true)}><Plus size={16}/> Create incident</button></div>
        <section className="metrics">
          <Metric title="Active incidents" value={String(active)} note="Compared to last 24 hours" icon={<AlertTriangle/>} trend="↑ 2" tone="purple"/>
          <Metric title="Service availability" value="99.96%" note="Across all production services" icon={<ShieldCheck/>} trend="↑ 0.04%" tone="green"/>
          <Metric title="Mean time to resolve" value="18m" note="Down from 21 min last week" icon={<Clock3/>} trend="↓ 12%" tone="blue"/>
          <Metric title="Deployments today" value="24" note="96% successful deployments" icon={<Cpu/>} trend="↑ 8" tone="orange"/>
        </section>
        <section className="columns">
          <article className="panel"><div className="panel-head"><div><small>NEEDS ATTENTION</small><h2>Incident overview <sup>{active}</sup></h2></div><button className="link" onClick={() => {setFilter("All incidents");setQuery("");}}>View all ↗</button></div>
            <div className="toolbar"><div className="search"><Search size={15}/><input placeholder="Search incidents..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="filter"><Filter size={14}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All incidents</option><option>Open</option><option>Critical</option><option>High</option><option>Medium</option></select></div></div>
            <div className="incident-list">{rows.map(item=><button className="incident" key={item.id} onClick={()=>setSelected(item)}><i className={"dot "+item.severity.toLowerCase()}/><span className="incident-title"><strong>{item.title}</strong><small>{item.id} · {item.service}</small></span><span className={"severity "+item.severity.toLowerCase()}>{item.severity}</span><span className={"state "+item.status.toLowerCase()}>{item.status}</span><time>{item.age}</time><ChevronDown className="chevron"/></button>)}{!rows.length&&<p className="empty">No incidents match your search.</p>}</div>
            <div className="panel-foot">Showing {rows.length} of {incidents.length} incidents <span>● Synced just now</span></div>
          </article>
          <article className="panel"><div className="panel-head"><div><small>INFRASTRUCTURE</small><h2>Service health</h2></div><button className="dots">···</button></div><div className="health-score">99.96<span>%</span><small>● Overall uptime<br/>Last 30 days</small></div>
            <div className="services">{serviceData.map(s=><div className="service" key={s.name}><b className={s.state==="Operational"?"ok":"warn"}>{s.state==="Operational"?"✓":"!"}</b><span><strong>{s.name}</strong><small>{s.uptime} uptime</small></span><span className="latency"><strong>{s.latency}</strong><small>latency</small></span><i className={s.state==="Operational"?"good":"degraded"}>{s.state}</i></div>)}</div><div className="legend">● Operational　 <i>●</i> Degraded</div>
          </article>
        </section>
        <section className="columns lower">
          <article className="panel"><div className="panel-head"><div><small>PERFORMANCE</small><h2>Request throughput</h2></div><span className="period">Last 24 hours⌄</span></div><div className="traffic">24.8k <small>req/min</small><b>↗ 14.2%</b></div><div className="chart"><div className="axis"><span>120k</span><span>90k</span><span>60k</span><span>30k</span><span>0</span></div><div className="plot"><div className="gridlines"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9b8cff" stopOpacity=".3"/><stop offset="100%" stopColor="#9b8cff" stopOpacity="0"/></linearGradient></defs><polygon points="0,75 8,65 16,70 24,55 32,62 40,43 48,50 56,34 64,39 72,22 80,28 88,10 100,4 100,100 0,100" fill="url(#area)"/><polyline points="0,75 8,65 16,70 24,55 32,62 40,43 48,50 56,34 64,39 72,22 80,28 88,10 100,4" fill="none" stroke="#9b8cff" strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg><div className="xaxis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span></div></div></div></article>
          <article className="panel"><div className="panel-head"><div><small>LIVE FEED</small><h2>Recent activity</h2></div><button className="dots">···</button></div><div className="feed">{feed.map((f,i)=><div className="feed-row" key={f[1]}><b className={"feed-icon "+f[0]}>{f[0]==="deploy"?"⌘":f[0]==="resolve"?"✓":"!"}</b><span><strong>{f[1]}</strong><small>{f[2]}</small></span><time>{f[3]}</time></div>)}</div><button className="link">View activity log ↗</button></article>
        </section>
        <footer>© 2026 NOVA Ops · Built for better uptime. <span>● All systems operational</span></footer>
      </div>
    </main>
    {selected&&<div className="backdrop" onClick={()=>setSelected(null)}><section className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><small>INCIDENT DETAILS · {selected.id}</small><h2>{selected.title}</h2><p>Review this incident and update its workflow state. Changes are saved in this browser.</p><div className="details"><span>SERVICE<strong>{selected.service}</strong></span><span>SEVERITY<strong>{selected.severity}</strong></span><span>OWNER<strong>{selected.owner}</strong></span><span>OPENED<strong>{selected.age}</strong></span></div><div className="modal-actions">{selected.status!=="Resolved"&&<><button className="secondary" onClick={()=>update(selected.id,"Monitoring")}>Move to monitoring</button><button className="primary" onClick={()=>update(selected.id,"Resolved")}><Check size={15}/> Resolve incident</button></>}{selected.status==="Resolved"&&<strong className="resolved"><CheckCircle2/> Resolved</strong>}</div></section></div>}
    {createOpen&&<div className="backdrop" onClick={()=>setCreateOpen(false)}><section className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setCreateOpen(false)}><X/></button><small>INCIDENT MANAGEMENT</small><h2>Create a demo incident?</h2><p>A sample investigation will be added to your queue and saved locally in this browser.</p><div className="modal-actions"><button className="secondary" onClick={()=>setCreateOpen(false)}>Cancel</button><button className="primary" onClick={create}><Plus size={15}/> Create incident</button></div></section></div>}
    {toast&&<div className="toast"><CheckCircle2 size={16}/>{toast}</div>}
  </div>;
}
function Metric({title,value,note,icon,trend,tone}:{title:string;value:string;note:string;icon:React.ReactNode;trend:string;tone:string}) { return <article className="metric"><div className="metric-top">{title}<b className={tone}>{icon}</b></div><div className="metric-value">{value}<i>{trend}</i></div><small>{note}</small><div className={"bar "+tone}><span/></div></article>; }
