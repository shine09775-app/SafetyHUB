// screens-driver.jsx — Module 2: We're OK, We're Ready (Driver pre-shift)
// Driver Dashboard → Self readiness → 4 red points → Route briefing → Daily summary

// ───────────────── DRIVER DASHBOARD ─────────────────
function ScreenDriverDash() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%", paddingBottom: 110 }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar
        subtitle={<T th="โมดูล 02 · จบส." en="MODULE 02 · DRIVER"/>}
        title={<T th="We're OK, We're Ready" en="We're OK, We're Ready"/>}
        right={<Chip tone="hazard">ON DUTY</Chip>}
      />

      {/* Big readiness card */}
      <div style={{ padding: "8px 16px 0" }}>
        <div style={{
          position: "relative", overflow: "hidden",
          borderRadius: 16, background: "var(--ink)", color: "var(--surface)",
          padding: 18,
        }}>
          <StripeBand h={4}/>
          <div style={{ paddingTop: 14 }}>
            <div className="csh-eyebrow" style={{ color: "rgba(255,255,255,.6)" }}>
              <T th="พร้อมขับ · 4 / 6 ขั้นตอน" en="Pre-shift · 4 / 6 steps"/>
            </div>
            <div className="csh-display" style={{ fontSize: 24, marginTop: 6, lineHeight: 1.1 }}>
              <T th="ใกล้พร้อมเข้าคิวรับงานแล้ว" en="Almost ready to join queue"/>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{
                  flex: 1, height: 6, borderRadius: 3,
                  background: i <= 4 ? "var(--hazard)" : "rgba(255,255,255,.18)",
                }}/>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Step list */}
      <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 8 }}>
        <StepRow n="01" state="done"
          title={{th: "KYT ก่อนขับรถ", en: "Pre-drive KYT"}}
          meta={{th: "5 หัวข้อ · เสร็จ 09:08", en: "5 items · done 09:08"}}/>
        <StepRow n="02" state="done"
          title={{th: "ตรวจความดันโลหิต", en: "Blood pressure"}}
          meta="124 / 82  ·  Normal range"/>
        <StepRow n="03" state="done"
          title={{th: "ตรวจแอลกอฮอล์", en: "Alcohol breath test"}}
          meta="0.00 mg%  ·  PASS"/>
        <StepRow n="04" state="active"
          title={{th: "ตรวจ 4 จุดแดงของรถโม่", en: "4 red points · mixer truck"}}
          meta={{th: "2 จาก 4", en: "2 of 4"}}/>
        <StepRow n="05" state="todo"
          title={{th: "Route Risk Briefing", en: "Route risk briefing"}}
          meta={{th: "งานแรก · DP-2410", en: "First trip · DP-2410"}}/>
        <StepRow n="06" state="todo"
          title={{th: "Check-in เข้าคิวรับงาน", en: "Check in to job queue"}}
          meta={{th: "เปิดเมื่อครบทุกขั้น", en: "Unlocks when all steps done"}}/>
      </div>

      {/* Rest budget */}
      <div style={{ padding: "16px 16px 0" }}>
        <Eyebrow><T th="งบเวลาทำงานวันนี้" en="Today's working-time budget"/></Eyebrow>
        <div className="csh-card" style={{ marginTop: 6, padding: 14 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <div className="csh-display" style={{ fontSize: 26 }}>2:42 <span className="csh-mono" style={{ fontSize: 13, color: "var(--ink-3)" }}>/ 10:00</span></div>
            <Chip tone="ok"><Icon.check size={11}/> ON TRACK</Chip>
          </div>
          <RestBar used={2.7} cap={10}/>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "var(--ink-3)" }}>
            <span><T th="พักครั้งล่าสุด" en="Last break"/> · 11:24 (32 min)</span>
            <span className="csh-mono">DP-2407 → BPI-04</span>
          </div>
        </div>
      </div>

      <BottomTab active="effort"/>
    </div>
  );
}

function StepRow({ n, title, meta, state }) {
  const isDone = state === "done";
  const isActive = state === "active";
  return (
    <div className="csh-card" style={{
      display: "flex", alignItems: "center", gap: 14, padding: 12,
      border: isActive ? "1.5px solid var(--ink)" : "1px solid var(--line-soft)",
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 10,
        background: isDone ? "var(--ok-soft)" : isActive ? "var(--hazard)" : "var(--surface-2)",
        border: "1px solid var(--line-soft)",
        color: isDone ? "var(--ok)" : "var(--ink)",
        display: "grid", placeItems: "center",
      }}>
        {isDone ? <Icon.check size={16} c="var(--ok)"/> :
          <span className="csh-mono" style={{ fontSize: 11 }}>{n}</span>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="csh-display" style={{ fontSize: 14, lineHeight: 1.2, color: state === "todo" ? "var(--ink-3)" : "var(--ink)" }}>
          {typeof title === "object" ? <T th={title.th} en={title.en}/> : title}
        </div>
        <div className="csh-mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 3 }}>
          {typeof meta === "object" && meta.th ? <T th={meta.th} en={meta.en}/> : meta}
        </div>
      </div>
      {isActive && <Icon.arrow size={16} c="var(--ink)"/>}
    </div>
  );
}

function RestBar({ used, cap }) {
  const pct = Math.min(1, used / cap);
  return (
    <div style={{ position: "relative", height: 10, background: "var(--surface-2)", borderRadius: 5, marginTop: 12 }}>
      <div style={{ position: "absolute", inset: 0, width: `${pct * 100}%`, background: "var(--ink)", borderRadius: 5 }}/>
      {/* mark at 4hr (must-break) */}
      <div style={{ position: "absolute", left: "40%", top: -3, bottom: -3, width: 2, background: "var(--hazard)", borderRadius: 1 }}/>
      <div style={{ position: "absolute", left: "40%", top: -14, transform: "translateX(-50%)", fontSize: 9, color: "var(--hazard-deep)" }} className="csh-mono">BREAK</div>
    </div>
  );
}

// ───────────────── SELF READINESS ─────────────────
function ScreenSelfReadiness() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={()=>{}} subtitle={<T th="STEP 02 · 03" en="STEP 02 · 03"/>} title={<T th="ตรวจความพร้อมตัวเอง" en="Self readiness"/>}
        steps={["done","active","todo"]}/>

      <div style={{ padding: "8px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        {/* BP */}
        <div className="csh-card-outline" style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Eyebrow><T th="ความดันโลหิต" en="Blood pressure"/></Eyebrow>
            <Chip tone="ok"><Icon.check size={11}/> NORMAL</Chip>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 10 }}>
            <div>
              <div className="csh-display" style={{ fontSize: 38, lineHeight: 1 }}>124</div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>SYSTOLIC mmHg</div>
            </div>
            <div style={{ width: 1, height: 38, background: "var(--line-soft)" }}/>
            <div>
              <div className="csh-display" style={{ fontSize: 38, lineHeight: 1 }}>82</div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>DIASTOLIC mmHg</div>
            </div>
            <div style={{ flex: 1 }}/>
            <div>
              <div className="csh-display" style={{ fontSize: 22, color: "var(--ink-2)" }}>72</div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>BPM</div>
            </div>
          </div>
          {/* range bar */}
          <div style={{ marginTop: 14 }}>
            <div style={{ position: "relative", height: 10, borderRadius: 5, overflow: "hidden",
              background: "linear-gradient(90deg, var(--ok) 0% 45%, var(--hazard) 45% 70%, var(--danger) 70% 100%)" }}>
              <div style={{
                position: "absolute", top: -3, height: 16, width: 3,
                left: "38%", background: "var(--ink)", borderRadius: 2,
              }}/>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }} className="csh-mono">
              <span style={{ fontSize: 9, color: "var(--ink-3)" }}>90</span>
              <span style={{ fontSize: 9, color: "var(--ink-3)" }}>120</span>
              <span style={{ fontSize: 9, color: "var(--ink-3)" }}>140</span>
              <span style={{ fontSize: 9, color: "var(--ink-3)" }}>180</span>
            </div>
          </div>
        </div>

        {/* Alcohol */}
        <div className="csh-card-outline" style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Eyebrow><T th="แอลกอฮอล์ในลมหายใจ" en="Alcohol breath"/></Eyebrow>
            <Chip tone="ok">PASS</Chip>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 14 }}>
            {/* circular dial */}
            <svg width="92" height="92" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--surface-2)" strokeWidth="10"/>
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--ok)" strokeWidth="10"
                strokeDasharray="263" strokeDashoffset="263"
                transform="rotate(-90 50 50)"/>
              <text x="50" y="46" textAnchor="middle" className="csh-display" fontSize="20" fontWeight="700" fontFamily="Archivo" fill="var(--ink)">0.00</text>
              <text x="50" y="62" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono" fill="var(--ink-3)">mg%</text>
            </svg>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.5 }}>
                <T
                  th="ไม่มีแอลกอฮอล์ตรวจพบ · เครื่องตรวจสอบเทียบเมื่อ 06:00"
                  en="No alcohol detected · device calibrated 06:00"
                />
              </div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 8 }}>DEV-AL-019 · TS 09:14:22</div>
            </div>
          </div>
          <div style={{ height: 1, background: "var(--line-soft)", margin: "12px 0" }}/>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon.warn c="var(--warn)" size={16}/>
            <div style={{ fontSize: 11.5, color: "var(--ink-2)", flex: 1 }}>
              <T th="เกณฑ์เข้างานต้องไม่เกิน 0 mg% สำหรับ จบส." en="Threshold for drivers is 0 mg%."/>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "18px 16px 24px" }}>
        <button className="csh-btn" style={{ width: "100%" }}>
          <T th="ถัดไป · ตรวจรถ" en="Next · vehicle check"/>
          <Icon.arrow size={16} c="var(--surface)"/>
        </button>
      </div>
    </div>
  );
}

// ───────────────── 4 RED POINTS ─────────────────
function ScreenRedPoints() {
  const points = [
    { i: 1, x: 22, y: 38, state: "done", th: "ห้องโดยสาร · เบรกมือ ลมยาง", en: "Cabin · handbrake & tires" },
    { i: 2, x: 52, y: 30, state: "done", th: "โม่หลัง · สลักนิรภัย", en: "Drum · safety latch" },
    { i: 3, x: 35, y: 62, state: "active", th: "ใต้ท้องรถ · จุดรั่ว", en: "Chassis · leaks" },
    { i: 4, x: 72, y: 50, state: "todo", th: "รางน้ำ / Hopper", en: "Chute / hopper" },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={()=>{}} subtitle={<T th="STEP 03 · 4 จุดแดง" en="STEP 03 · 4 RED POINTS"/>} title={<T th="ตรวจรถโม่ก่อนออก" en="Mixer truck pre-trip"/>}
        steps={["done","done","active","todo"]}/>

      {/* truck silhouette */}
      <div style={{ padding: "0 16px" }}>
        <div style={{
          position: "relative", height: 200, borderRadius: 14,
          background: "var(--surface-2)", border: "1px solid var(--line-soft)",
          overflow: "hidden",
        }}>
          {/* dot grid */}
          <div style={{ position: "absolute", inset: 0,
            backgroundImage: "radial-gradient(circle, rgba(28,29,32,.1) 1px, transparent 1px)",
            backgroundSize: "12px 12px" }}/>
          {/* truck SVG */}
          <svg viewBox="0 0 300 160" style={{ position: "absolute", inset: "10% 5%", width: "90%", height: "80%" }}>
            <g fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
              <rect x="20" y="60" width="50" height="48" rx="4"/>
              <path d="M70 60 L260 60 L275 80 L275 108 L70 108Z"/>
              <ellipse cx="165" cy="84" rx="80" ry="22" />
              <path d="M260 60 L275 80"/>
              <circle cx="50" cy="125" r="14"/>
              <circle cx="50" cy="125" r="6"/>
              <circle cx="220" cy="125" r="14"/>
              <circle cx="220" cy="125" r="6"/>
              <circle cx="245" cy="125" r="14"/>
              <circle cx="245" cy="125" r="6"/>
              <rect x="30" y="68" width="28" height="16" fill="var(--ink)" opacity=".08"/>
            </g>
          </svg>
          {/* hot-spot pins */}
          {points.map(p => {
            const color = p.state === "done" ? "var(--ok)" : p.state === "active" ? "var(--hazard)" : "var(--danger)";
            const fill = p.state === "done" ? "var(--ok)" : p.state === "active" ? "var(--hazard)" : "transparent";
            return (
              <div key={p.i} style={{
                position: "absolute", left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%,-50%)",
              }}>
                {p.state === "active" && (
                  <div style={{ position: "absolute", inset: -8, borderRadius: "50%", background: "rgba(255,196,0,.25)", animation: "" }}/>
                )}
                <div style={{
                  position: "relative",
                  width: 26, height: 26, borderRadius: "50%",
                  background: fill,
                  border: `2px solid ${color === "var(--hazard)" ? "var(--ink)" : color}`,
                  color: p.state === "active" ? "var(--ink)" : p.state === "done" ? "#fff" : "var(--danger)",
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600,
                }}>{p.state === "done" ? "✓" : p.i}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* List of 4 points */}
      <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 8 }}>
        {points.map(p => {
          const isDone = p.state === "done";
          const isActive = p.state === "active";
          return (
            <div key={p.i} className="csh-card" style={{
              padding: 12, display: "flex", alignItems: "center", gap: 12,
              border: isActive ? "1.5px solid var(--ink)" : "1px solid var(--line-soft)",
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: isDone ? "var(--ok-soft)" : isActive ? "var(--hazard)" : "var(--surface-2)",
                color: isDone ? "var(--ok)" : "var(--ink)",
                display: "grid", placeItems: "center",
                fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 11,
              }}>{isDone ? "✓" : p.i}</div>
              <div style={{ flex: 1, fontSize: 13 }}>
                <div style={{ color: p.state === "todo" ? "var(--ink-3)" : "var(--ink)" }}>
                  <T th={p.th} en={p.en}/>
                </div>
              </div>
              {isActive && <Icon.camera size={16} c="var(--ink)"/>}
            </div>
          );
        })}
      </div>

      {/* Current red point detail */}
      <div style={{ padding: "16px 16px 0" }}>
        <div className="csh-card-outline" style={{ padding: 14, background: "var(--ink)", color: "var(--surface)", borderColor: "var(--ink)" }}>
          <div className="csh-eyebrow" style={{ color: "rgba(255,255,255,.55)" }}>
            <T th="จุดที่ 3 · ใต้ท้องรถ" en="Point 3 · Chassis"/>
          </div>
          <div className="csh-display" style={{ fontSize: 16, marginTop: 6 }}>
            <T th="ตรวจรอยรั่วน้ำมัน · จุดที่ระบาย" en="Check oil leaks · drain valves"/>
          </div>
          <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,.78)" }}>
            <li><T th="ส่องไฟใต้ท้องรถ ดูคราบน้ำมัน" en="Torch under chassis, look for stains"/></li>
            <li><T th="ตรวจวาล์วระบายน้ำของโม่" en="Check the drum drain valve"/></li>
          </ul>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button className="csh-btn csh-btn-hazard" style={{ flex: 1, height: 42 }}>
              <Icon.camera size={14}/> <T th="ถ่าย · ผ่าน" en="Photo · pass"/>
            </button>
            <button className="csh-btn csh-btn-danger" style={{ flex: 1, height: 42 }}>
              <Icon.warn size={14} c="#fff"/> <T th="แจ้งซ่อม" en="Report"/>
            </button>
          </div>
        </div>
      </div>

      <div style={{ height: 24 }}/>
    </div>
  );
}

// ───────────────── ROUTE BRIEFING ─────────────────
function ScreenRouteBriefing() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={()=>{}} subtitle={<T th="งานแรก · DP-2410" en="FIRST TRIP · DP-2410"/>} title={<T th="Route Risk Briefing" en="Route Risk Briefing"/>}/>

      <div style={{ padding: "4px 16px 0" }}>
        <div className="csh-card-outline" style={{ padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ok)" }}/>
            <div className="csh-mono" style={{ fontSize: 11 }}>BPI-04</div>
            <div style={{ flex: 1, height: 1, background: "var(--line-soft)" }}/>
            <Icon.truck c="var(--ink-2)" size={18}/>
            <div style={{ flex: 1, height: 1, background: "var(--line-soft)" }}/>
            <div className="csh-mono" style={{ fontSize: 11 }}>OBK-C2</div>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--danger)" }}/>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            <div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>DISTANCE</div>
              <div className="csh-display" style={{ fontSize: 18 }}>38.4 <span style={{ fontSize: 11, color: "var(--ink-3)" }}>km</span></div>
            </div>
            <div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>EST. TIME</div>
              <div className="csh-display" style={{ fontSize: 18 }}>62 <span style={{ fontSize: 11, color: "var(--ink-3)" }}>min</span></div>
            </div>
            <div>
              <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>SLUMP</div>
              <div className="csh-display" style={{ fontSize: 18 }}>10±2</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        <Eyebrow><T th="คำเตือนเส้นทาง · 3 รายการ" en="Route alerts · 3 items"/></Eyebrow>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
          <RouteAlert tone="danger" km="12.4" icon={<Icon.warn size={16} c="var(--danger)"/>}
            title={{th: "จุดเกิดเหตุซ้ำ · ทางโค้งหักศอก", en: "Repeat incident · sharp turn"}}
            note={{th: "3 ครั้งใน 6 เดือน · ใช้ความเร็วไม่เกิน 30 km/h", en: "3 incidents in 6 months · keep below 30 km/h"}}/>
          <RouteAlert tone="hazard" km="22.0" icon={<Icon.warn size={16} c="var(--ink)"/>}
            title={{th: "ก่อสร้างทาง · ช่องจราจร 2 → 1", en: "Roadwork · 2 lanes → 1"}}
            note={{th: "08:00 – 17:00 · เลี่ยงเส้นทางหากเป็นไปได้", en: "08:00 – 17:00 · detour if possible"}}/>
          <RouteAlert tone="info" km="34.2" icon={<Icon.warn size={16} c="var(--info)"/>}
            title={{th: "เข้าหน่วยงานต้องสวมเสื้อสะท้อนแสง", en: "Site entry · hi-vis required"}}
            note={{th: "เซ็นชื่อที่จุดรักษาความปลอดภัย", en: "Sign in at guard post"}}/>
        </div>
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        <Eyebrow><T th="ประเมินการพักผ่อน" en="Rest evaluation"/></Eyebrow>
        <div className="csh-card" style={{ padding: 14, marginTop: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div className="csh-display" style={{ fontSize: 16 }}>
                <T th="คุณนอน 7 ชม. 12 น." en="You slept 7h 12m"/>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 4 }}>
                <T th="พักผ่อนเพียงพอ · แนะนำดื่มน้ำให้พอ" en="Adequate · stay hydrated"/>
              </div>
            </div>
            <div style={{ display: "flex", gap: 2 }}>
              {[60,80,72,90,82,70,86].map((h,i)=>(
                <div key={i} style={{
                  width: 8, height: 32, borderRadius: 2,
                  background: "var(--surface-2)", border: "1px solid var(--line-soft)",
                  position: "relative", overflow: "hidden",
                }}>
                  <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${h}%`, background: i === 6 ? "var(--hazard)" : "var(--ink)" }}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 16px 28px" }}>
        <button className="csh-btn" style={{ width: "100%" }}>
          <T th="รับทราบ · เข้าคิวรับงาน" en="Acknowledge · join queue"/>
          <Icon.check size={16} c="var(--surface)"/>
        </button>
      </div>
    </div>
  );
}

function RouteAlert({ tone, km, icon, title, note }) {
  const ring = tone === "danger" ? "var(--danger)" : tone === "hazard" ? "var(--hazard-deep)" : "var(--info)";
  return (
    <div className="csh-card" style={{
      padding: 12, display: "flex", gap: 12, alignItems: "flex-start",
      borderLeft: `4px solid ${ring}`,
    }}>
      <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--surface-2)", display: "grid", placeItems: "center", flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div className="csh-display" style={{ fontSize: 13, lineHeight: 1.25, marginRight: 8 }}>
            <T th={title.th} en={title.en}/>
          </div>
          <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)", flexShrink: 0 }}>KM {km}</div>
        </div>
        <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 3, lineHeight: 1.5 }}>
          <T th={note.th} en={note.en}/>
        </div>
      </div>
    </div>
  );
}

// ───────────────── DAILY SUMMARY ─────────────────
function ScreenDailySummary() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%", paddingBottom: 30 }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar
        subtitle={<T th="สรุปวันนี้ · 27 พ.ค." en="DAILY · MAY 27"/>}
        title={<T th="ทำงานเสร็จ — ขอบคุณ" en="Day done — thanks"/>}
        right={<Chip tone="ok"><Icon.check size={11}/> OK</Chip>}
      />

      <div style={{ padding: "4px 16px 0" }}>
        <div className="csh-card-outline" style={{ padding: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Stat label={{th: "เวลาทำงาน", en: "Drive time"}} value="9:42" hint={{th: "เพดาน 10:00", en: "Cap 10:00"}}/>
            <Stat label={{th: "เที่ยวส่ง", en: "Deliveries"}} value="6" hint="DP-2410 → 2415"/>
            <Stat label={{th: "ระยะรวม", en: "Distance"}} value="218 km" hint=""/>
            <Stat label={{th: "พักรวม", en: "Total rest"}} value="58 min" hint={{th: "ครบเกณฑ์", en: "All breaks ok"}}/>
          </div>
        </div>
      </div>

      <div style={{ padding: "14px 16px 0" }}>
        <Eyebrow><T th="ไทม์ไลน์" en="Timeline"/></Eyebrow>
        <div className="csh-card" style={{ padding: 14, marginTop: 6 }}>
          {[
            { t: "07:30", th: "Check-in · พร้อมขับ", en: "Check-in · ready", tone: "var(--ok)" },
            { t: "08:12", th: "DP-2410 → One Bangkok", en: "DP-2410 → One Bangkok", tone: "var(--ink)" },
            { t: "11:24", th: "พัก 32 นาที", en: "Break 32 min", tone: "var(--hazard)" },
            { t: "12:10", th: "DP-2412 → MRT Site", en: "DP-2412 → MRT Site", tone: "var(--ink)" },
            { t: "15:42", th: "Alert — ทางโค้ง KM 12.4 ผ่านปลอดภัย", en: "Alert KM 12.4 cleared", tone: "var(--info)" },
            { t: "17:12", th: "Check-out · กลับโรงงาน", en: "Check-out · returned", tone: "var(--ok)" },
          ].map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "6px 0", alignItems: "flex-start" }}>
              <div className="csh-mono" style={{ fontSize: 11, color: "var(--ink-3)", width: 46 }}>{r.t}</div>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.tone, marginTop: 5 }}/>
              <div style={{ flex: 1, fontSize: 12.5 }}><T th={r.th} en={r.en}/></div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "14px 16px 0" }}>
        <div className="csh-card-outline" style={{ padding: 16, background: "var(--surface)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon.clock c="var(--ink)" size={18}/>
            <Eyebrow style={{ margin: 0 }}><T th="แนะนำการนอน · คืนนี้" en="Sleep advice · tonight"/></Eyebrow>
          </div>
          <div className="csh-display" style={{ fontSize: 22, marginTop: 10 }}>
            <T th="เข้านอนภายใน 22:30" en="Be in bed by 22:30"/>
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 4, lineHeight: 1.5 }}>
            <T
              th="คุณทำงานถึง 17:12 และพรุ่งนี้รับเที่ยวแรก 06:30 · ตั้งเป้านอน 8 ชม."
              en="You finished at 17:12 and your first trip is 06:30 — target 8 hours sleep."
            />
          </div>
          <div className="csh-card" style={{
            padding: 12, marginTop: 12, display: "flex", alignItems: "center", gap: 12,
            background: "var(--hazard)", borderColor: "var(--hazard-deep)",
          }}>
            <Icon.warn size={18}/>
            <div style={{ flex: 1, fontSize: 12, lineHeight: 1.5 }}>
              <T
                th="ทำงานดึก · เลื่อน Check-in พรุ่งนี้ได้ถึง 07:30"
                en="Late shift · tomorrow's check-in is delayed to 07:30"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, hint }) {
  return (
    <div>
      <Label>{typeof label === "object" ? <T th={label.th} en={label.en}/> : label}</Label>
      <div className="csh-display" style={{ fontSize: 26, lineHeight: 1.1, marginTop: 4 }}>{value}</div>
      <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 4 }}>
        {typeof hint === "object" && hint.th ? <T th={hint.th} en={hint.en}/> : hint}
      </div>
    </div>
  );
}

Object.assign(window, {
  ScreenDriverDash, ScreenSelfReadiness, ScreenRedPoints, ScreenRouteBriefing, ScreenDailySummary,
});
