// screen-control-tower.jsx — Desktop Safety Control Tower dashboard

function ControlTower() {
  return (
    <div className="csh" style={{
      background: "var(--bg)", width: "100%", minHeight: 900,
      padding: "20px 24px 28px",
      display: "flex", flexDirection: "column", gap: 14,
    }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--ink)", display: "grid", placeItems: "center" }}>
          <Icon.shield size={22} c="var(--hazard)"/>
        </div>
        <div>
          <Eyebrow style={{ margin: 0 }}>CONCRETE SAFETY HUB</Eyebrow>
          <div className="csh-display" style={{ fontSize: 22, lineHeight: 1 }}>Safety Control Tower</div>
        </div>
        <div style={{ flex: 1 }}/>
        <Chip tone="ok"><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ok)" }}/> LIVE</Chip>
        <Chip><Icon.clock size={11}/> 14:38 ICT</Chip>
        <Chip><T th="วันพุธ · 27 พ.ค." en="WED · MAY 27"/></Chip>
        <div style={{
          width: 36, height: 36, borderRadius: 999, background: "var(--ink)", color: "var(--hazard)",
          display: "grid", placeItems: "center", fontWeight: 700, fontFamily: "var(--font-display)",
        }}>A</div>
      </div>

      {/* KPI strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        <KPI label={{th: "Check-in วันนี้", en: "Check-ins today"}} value="842" delta="+12% vs avg" tone="ok"/>
        <KPI label={{th: "Audit / Caring", en: "Audit / Caring"}} value="217" delta="+8 in last hr"/>
        <KPI label={{th: "Driver พร้อมขับ", en: "Drivers ready"}} value="386 / 412" delta="93.7%" tone="ok"/>
        <KPI label={{th: "Risk Activity เปิดอยู่", en: "Open risk activities"}} value="14" delta="3 awaiting SUP" tone="hazard"/>
        <KPI label={{th: "Incident เปิด", en: "Open incidents"}} value="2" delta={{th:"ทั้งคู่ลำดับ Watch", en:"both at Watch"}} tone="danger"/>
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 0.9fr", gap: 14, flex: 1 }}>
        {/* MAP */}
        <section className="csh-card-outline" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <PanelHead title={{th: "แผนที่กิจกรรมเสี่ยง", en: "Live risk map"}} sub={{th: "ทั่วประเทศ", en: "Nationwide"}}/>
          <div style={{ flex: 1, position: "relative", background: "var(--surface-2)", minHeight: 420 }}>
            {/* Map grid */}
            <svg viewBox="0 0 600 400" width="100%" height="100%" style={{ display: "block" }}>
              <defs>
                <pattern id="ctgrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M30 0L0 0 0 30" fill="none" stroke="rgba(28,29,32,.07)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="600" height="400" fill="url(#ctgrid)"/>
              {/* abstract Thailand outline */}
              <path d="M300 30 Q330 60 320 110 Q335 145 305 175 Q325 210 300 235 Q310 285 285 320 Q260 355 260 380"
                stroke="rgba(28,29,32,.35)" strokeWidth="1.5" fill="none"/>
              <path d="M300 30 Q255 50 240 95 Q200 135 235 180 Q255 220 285 235"
                stroke="rgba(28,29,32,.35)" strokeWidth="1.5" fill="none"/>
              <path d="M260 380 Q230 365 230 320 Q205 295 215 260"
                stroke="rgba(28,29,32,.35)" strokeWidth="1.5" fill="none"/>
            </svg>
            {/* Pins */}
            {[
              { x: 38, y: 64, tone: "danger", label: "Mixer entry · MX-1109", site: "BPI-04" },
              { x: 44, y: 62, tone: "hazard", label: "Heights · 14 m", site: "OBK-C2" },
              { x: 42, y: 60, tone: "ok",     label: "Line walk", site: "BPI-04" },
              { x: 52, y: 28, tone: "hazard", label: "Confined", site: "LP-01" },
              { x: 30, y: 38, tone: "ok",     label: "Caring", site: "CR-NV" },
              { x: 56, y: 78, tone: "danger", label: "Pump op", site: "PH-12" },
              { x: 64, y: 50, tone: "hazard", label: "Heights", site: "RAYO-3" },
              { x: 47, y: 82, tone: "ok",     label: "Audit", site: "HY-02" },
            ].map((p, i) => {
              const c = p.tone === "danger" ? "var(--danger)" : p.tone === "hazard" ? "var(--hazard)" : "var(--ok)";
              return (
                <div key={i} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%` }}>
                  {p.tone === "danger" && <div style={{ position: "absolute", inset: -8, borderRadius: "50%", background: "rgba(213,48,26,.18)" }}/>}
                  <div style={{ width: 14, height: 14, borderRadius: "50%", background: c, border: "2px solid var(--ink)" }}/>
                </div>
              );
            })}
            {/* Legend */}
            <div style={{ position: "absolute", left: 14, top: 14, display: "flex", flexDirection: "column", gap: 6 }}>
              <Chip><span style={{ width:8, height:8, borderRadius:"50%", background:"var(--danger)" }}/> Critical · 4</Chip>
              <Chip><span style={{ width:8, height:8, borderRadius:"50%", background:"var(--hazard)" }}/> Active · 17</Chip>
              <Chip><span style={{ width:8, height:8, borderRadius:"50%", background:"var(--ok)" }}/> Routine · 821</Chip>
            </div>
            <div style={{ position: "absolute", right: 14, bottom: 14 }}>
              <Chip tone="solid"><Icon.search size={11}/> SEARCH SITE</Chip>
            </div>
          </div>
        </section>

        {/* LIVE ACTIVITY */}
        <section className="csh-card-outline" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <PanelHead title={{th: "ไทม์ไลน์สด", en: "Live activity stream"}} sub={{th: "ทุก check-in", en: "every check-in"}}
            right={<Chip tone="hazard"><Icon.bell size={11}/> 14 alerts</Chip>}/>
          <div style={{ flex: 1, padding: "0 14px 12px", overflow: "hidden" }}>
            {[
              { t: "14:38", tone: "danger", title: "Mixer drum entry — awaiting SUP", who: "Somchai P.", site: "BPI-04", sup: true },
              { t: "14:34", tone: "hazard", title: "Heights · 14 m · started", who: "Anand T.", site: "OBK-C2" },
              { t: "14:31", tone: "ok",     title: "PPE audit completed +10", who: "Nattaya K.", site: "BPI-04" },
              { t: "14:28", tone: "hazard", title: "Off-hours driving · approved", who: "Phongchai R.", site: "MRT-PS" },
              { t: "14:22", tone: "ok",     title: "Daily summary submitted", who: "Anan W.", site: "NVN-02" },
              { t: "14:18", tone: "danger", title: "BP high · driver re-tested OK", who: "Suchart K.", site: "PH-12" },
              { t: "14:14", tone: "ok",     title: "Line walk +10", who: "Pim S.", site: "OBK-C2" },
              { t: "14:09", tone: "hazard", title: "Route alert KM 12.4 · ack", who: "Krit P.", site: "OBK-C2" },
            ].map((r, i) => {
              const c = r.tone === "danger" ? "var(--danger)" : r.tone === "hazard" ? "var(--hazard-deep)" : "var(--ok)";
              return (
                <div key={i} style={{
                  display: "flex", gap: 10, padding: "9px 0",
                  borderBottom: "1px solid var(--line-softer)",
                  alignItems: "center",
                }}>
                  <span className="csh-mono" style={{ fontSize: 10.5, color: "var(--ink-3)", width: 38 }}>{r.t}</span>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: c }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="csh-display" style={{ fontSize: 12.5, lineHeight: 1.2 }}>{r.title}</div>
                    <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 2 }}>{r.who} · {r.site}</div>
                  </div>
                  {r.sup && <Chip tone="danger"><Icon.shield size={11}/>SUP</Chip>}
                </div>
              );
            })}
          </div>
        </section>

        {/* RIGHT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Pending approvals */}
          <section className="csh-card-outline" style={{ overflow: "hidden" }}>
            <PanelHead title={{th: "รออนุมัติ", en: "Pending approval"}} sub="3 items"/>
            <div style={{ padding: "0 12px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { who: "Somchai P.", act: "Mixer entry", site: "BPI-04 · MX-1109", min: 3, hot: true },
                { who: "Krit P.",    act: "Confined", site: "LP-01 · tank-3", min: 7 },
                { who: "Pim S.",     act: "Off-hours drive", site: "OBK-C2 → BPI", min: 11 },
              ].map((p, i) => (
                <div key={i} className="csh-card" style={{
                  padding: 10, display: "flex", alignItems: "center", gap: 10,
                  borderColor: p.hot ? "var(--ink)" : "var(--line-soft)",
                  background: p.hot ? "var(--hazard)" : "var(--surface)",
                  borderWidth: p.hot ? 1.5 : 1,
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, background: p.hot ? "var(--ink)" : "var(--surface-2)",
                    color: p.hot ? "var(--hazard)" : "var(--ink-2)",
                    display: "grid", placeItems: "center",
                  }}>
                    <Icon.shield size={14}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="csh-display" style={{ fontSize: 12.5, lineHeight: 1.1 }}>{p.act}</div>
                    <div className="csh-mono" style={{ fontSize: 10, color: p.hot ? "var(--ink)" : "var(--ink-3)", marginTop: 2 }}>
                      {p.who} · {p.site}
                    </div>
                  </div>
                  <div className="csh-mono" style={{ fontSize: 11, color: p.hot ? "var(--ink)" : "var(--ink-3)" }}>{p.min}m</div>
                </div>
              ))}
            </div>
          </section>

          {/* Driver readiness */}
          <section className="csh-card-outline" style={{ overflow: "hidden", flex: 1 }}>
            <PanelHead title={{th: "Driver readiness", en: "Driver readiness"}} sub="412 active"/>
            <div style={{ padding: "0 14px 14px" }}>
              {/* doughnut-ish */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <svg width="80" height="80" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--surface-2)" strokeWidth="14"/>
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--ok)" strokeWidth="14"
                    strokeDasharray="251" strokeDashoffset="63"
                    transform="rotate(-90 50 50)" strokeLinecap="butt"/>
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--hazard)" strokeWidth="14"
                    strokeDasharray="251" strokeDashoffset="226"
                    transform="rotate(50 50 50)" strokeLinecap="butt"/>
                  <text x="50" y="48" textAnchor="middle" fontSize="20" fontFamily="Archivo" fontWeight="700">93.7</text>
                  <text x="50" y="62" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono" fill="var(--ink-3)">% READY</text>
                </svg>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <Row k={{th:"พร้อมขับ", en:"Ready"}} v="386" c="var(--ok)"/>
                  <Row k={{th:"กำลังตรวจ", en:"In check"}} v="17" c="var(--hazard)"/>
                  <Row k={{th:"พักตามเกณฑ์", en:"On break"}} v="6" c="var(--ink-3)"/>
                  <Row k={{th:"ติดข้อตรวจ", en:"Blocked"}} v="3" c="var(--danger)"/>
                </div>
              </div>
              <div style={{ height: 1, background: "var(--line-softer)", margin: "12px 0" }}/>
              {/* Rest-clock warning list */}
              <Eyebrow><T th="ใกล้ครบ 10 ชม." en="Near 10h cap"/></Eyebrow>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
                {[
                  { who: "Suchart K.", used: 9.2, dp: "DP-2418" },
                  { who: "Wandee P.",  used: 8.8, dp: "DP-2422" },
                  { who: "Boon J.",    used: 8.4, dp: "DP-2419" },
                ].map((d, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12 }}>{d.who}</div>
                      <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{d.dp}</div>
                    </div>
                    <div style={{ width: 70, height: 6, borderRadius: 3, background: "var(--surface-2)", position: "relative", overflow: "hidden" }}>
                      <div style={{ width: `${(d.used/10)*100}%`, height: "100%", background: d.used > 9 ? "var(--danger)" : "var(--hazard)" }}/>
                    </div>
                    <span className="csh-mono" style={{ fontSize: 11, color: d.used > 9 ? "var(--danger)" : "var(--ink-2)", width: 36, textAlign: "right" }}>{d.used}h</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 14 }}>
        {/* Effort trend chart */}
        <section className="csh-card-outline" style={{ padding: 14 }}>
          <PanelHead inline title={{th: "Safety Effort · 14 วัน", en: "Safety Effort · 14d"}} sub={{th: "Audit + Posts", en: "Audit + Posts"}}/>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 6 }}>
            <div>
              <div className="csh-display" style={{ fontSize: 28 }}>3,128</div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>TOTAL · LAST 14D</div>
            </div>
            <Chip tone="ok">+24%</Chip>
          </div>
          {/* bar chart */}
          <svg viewBox="0 0 300 90" width="100%" height="90" style={{ marginTop: 10 }}>
            {[40,58,52,70,62,80,55,90,72,84,76,95,88,100].map((h,i)=>(
              <g key={i}>
                <rect x={i*21+4} y={100-h*0.75} width="14" height={h*0.75} fill={i===13?"var(--hazard)":"var(--ink)"} rx="2"/>
                <rect x={i*21+4} y={100-h*0.75-h*0.20} width="14" height={h*0.20} fill={i===13?"var(--hazard-deep)":"#454650"} rx="2"/>
              </g>
            ))}
          </svg>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <span className="csh-mono" style={{ fontSize: 9, color: "var(--ink-3)" }}>MAY 14</span>
            <span className="csh-mono" style={{ fontSize: 9, color: "var(--ink-3)" }}>TODAY</span>
          </div>
        </section>

        {/* Team standings */}
        <section className="csh-card-outline" style={{ padding: 14 }}>
          <PanelHead inline title={{th: "Safety Cup · 4 ทีม", en: "Safety Cup · 4 teams"}} sub="YTD"/>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
            {[
              { k: "yellow", name: "Yellow", score: 84200, share: 100 },
              { k: "blue",   name: "Blue",   score: 79850, share: 95 },
              { k: "green",  name: "Green",  score: 71400, share: 85 },
              { k: "red",    name: "Red",    score: 64210, share: 76 },
            ].map(t => (
              <div key={t.k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, background: TEAM_COLOR[t.k] }}/>
                <div style={{ flex: 1, fontSize: 12 }}>Team {t.name}</div>
                <div className="csh-mono" style={{ fontSize: 11, color: "var(--ink-2)" }}>{t.score.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Incident drill */}
        <section className="csh-card-outline" style={{ padding: 14, background: "var(--ink)", color: "var(--surface)", borderColor: "var(--ink)" }}>
          <Eyebrow style={{ color: "rgba(255,255,255,.55)" }}><T th="เคสที่ต้องดูเอง" en="Open incidents"/></Eyebrow>
          <div className="csh-display" style={{ fontSize: 18, marginTop: 6, lineHeight: 1.25 }}>
            <T th="2 รายการกำลังจัดการ · ลำดับ Watch" en="2 incidents · Watch level"/>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
            {[
              { c: "INC-2026-0118", t: "Walkway cabling · OBK-C2", a: "open · day 1" },
              { c: "INC-2026-0117", t: "Helmet defect lot · BPI-04", a: "investigating" },
            ].map((x, i) => (
              <div key={i} style={{
                padding: 10, borderRadius: 10, background: "rgba(255,255,255,.06)",
                display: "flex", flexDirection: "column", gap: 4,
              }}>
                <div className="csh-mono" style={{ fontSize: 10, color: "var(--hazard)" }}>{x.c}</div>
                <div style={{ fontSize: 12 }}>{x.t}</div>
                <div className="csh-mono" style={{ fontSize: 10, color: "rgba(255,255,255,.55)" }}>{x.a}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function KPI({ label, value, delta, tone }) {
  const accent = tone === "danger" ? "var(--danger)" : tone === "hazard" ? "var(--hazard-deep)" : tone === "ok" ? "var(--ok)" : "var(--ink-3)";
  return (
    <div className="csh-card-outline" style={{ padding: 14, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60,
        background: tone ? `radial-gradient(circle at top right, ${accent}, transparent 70%)` : "transparent", opacity: .12 }}/>
      <Label><T th={label.th} en={label.en}/></Label>
      <div className="csh-display" style={{ fontSize: 28, lineHeight: 1, marginTop: 8 }}>{value}</div>
      <div className="csh-mono" style={{ fontSize: 10.5, color: accent, marginTop: 6 }}>
        {typeof delta === "object" ? <T th={delta.th} en={delta.en}/> : delta}
      </div>
    </div>
  );
}

function PanelHead({ title, sub, right, inline }) {
  return (
    <div style={{
      padding: inline ? "0 0 6px" : "14px 14px 10px",
      display: "flex", alignItems: "flex-end", gap: 10,
      borderBottom: inline ? "none" : "1px solid var(--line-softer)",
      marginBottom: inline ? 0 : 12,
    }}>
      <div style={{ flex: 1 }}>
        <Eyebrow style={{ margin: 0 }}>{typeof title === "object" ? <T th={title.th} en={title.en}/> : title}</Eyebrow>
        {sub && <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 2 }}>
          {typeof sub === "object" && sub.th ? <T th={sub.th} en={sub.en}/> : sub}
        </div>}
      </div>
      {right}
    </div>
  );
}

function Row({ k, v, c }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c }}/>
      <span style={{ flex: 1, fontSize: 12 }}>{typeof k === "object" ? <T th={k.th} en={k.en}/> : k}</span>
      <span className="csh-display" style={{ fontSize: 14 }}>{v}</span>
    </div>
  );
}

Object.assign(window, { ControlTower });
