// screens-effort.jsx — Module 1: Safety Effort flow
// Home → Mode picker → Location → Activity category → Photo+Caption

// ───────────────── HOME ─────────────────
function ScreenHome({ density = "regular", showCards = true }) {
  const lang = React.useContext(LangCtx);
  const role = React.useContext(RoleCtx);
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%", paddingBottom: 110 }}>
      <div style={{ padding: "56px 0 0" }}/>
      {/* Greeting block */}
      <div style={{ padding: "12px 20px 0" }}>
        <div className="csh-eyebrow"><T th="วันพุธ • 09:24" en="WED • 09:24"/></div>
        <div className="csh-display" style={{ fontSize: 26, marginTop: 4, lineHeight: 1.15 }}>
          <T th="สวัสดี, ชัยวัฒน์" en="Hi, Chaiwat"/>
        </div>
        <div style={{ color: "var(--ink-3)", marginTop: 2, fontSize: 13 }}>
          <T th="พร้อมทำงานปลอดภัยวันนี้?" en="Ready to work safe today?"/>
        </div>
      </div>

      {/* Identity / points strip */}
      <div style={{ padding: "14px 16px 0" }}>
        <div className="csh-card-outline" style={{
          display: "flex", alignItems: "stretch", overflow: "hidden",
        }}>
          <div style={{ flex: 1, padding: "12px 14px" }}>
            <Label><T th="ของฉัน · บัญชี" en="My · account"/></Label>
            <div className="csh-display" style={{ fontSize: 17, marginTop: 4 }}>CHAIWAT T.</div>
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <Chip tone="solid"><span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--team-yellow)" }}/> TEAM YELLOW</Chip>
              <Chip><T th={role === "driver" ? "จบส." : role === "supervisor" ? "หัวหน้า" : "พนักงาน"} en={role}/></Chip>
            </div>
          </div>
          <div style={{
            width: 124, padding: "12px 14px",
            borderLeft: "1px solid var(--line-soft)",
            background: "var(--surface-2)",
            display: "flex", flexDirection: "column", justifyContent: "center",
          }}>
            <Label><T th="แต้มของฉัน" en="My points"/></Label>
            <div className="csh-display" style={{ fontSize: 28, lineHeight: 1, marginTop: 6 }}>1,284</div>
            <div className="csh-mono" style={{ fontSize: 10, color: "var(--ok)", marginTop: 4 }}>+42 ↑ this week</div>
          </div>
        </div>
      </div>

      {/* Today's must-do (toggleable) */}
      {showCards && (
        <div style={{ padding: "14px 16px 0" }}>
          <div className="csh-card-outline" style={{ padding: 14, background: "var(--ink)", color: "var(--surface)", borderColor: "var(--ink)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--hazard)" }}/>
              <div className="csh-eyebrow" style={{ color: "rgba(255,255,255,.65)" }}>
                <T th="ต้องทำวันนี้" en="Must-do today"/>
              </div>
            </div>
            <div className="csh-display" style={{ fontSize: 18, marginTop: 10, lineHeight: 1.3 }}>
              <T th="ตรวจความพร้อม We're OK ก่อนรับงานแรก" en="Run We're OK check before first delivery"/>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}>
              <div className="csh-mono" style={{ fontSize: 11, color: "rgba(255,255,255,.55)" }}>DUE BY 10:30</div>
              <button className="csh-btn csh-btn-hazard" style={{ height: 38, padding: "0 14px", fontSize: 13 }}>
                <T th="เริ่มเลย" en="Start now"/> <Icon.arrow size={14}/>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Module quick-tiles */}
      <div style={{ padding: "18px 16px 0" }}>
        <Eyebrow style={{ marginBottom: 8 }}><T th="โมดูล" en="Modules"/></Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <ModuleTile n="01" title={{th: "Safety Effort", en: "Safety Effort"}}
            sub={{th: "Audit · Caring · Post", en: "Audit · Caring · Post"}} icon={<Icon.bolt size={22}/>} accent="var(--hazard)"/>
          <ModuleTile n="02" title={{th: "We're OK", en: "We're OK"}}
            sub={{th: "ก่อนเริ่มขับรถ", en: "Pre-shift check"}} icon={<Icon.truck size={22}/>} accent="var(--ok)"/>
          <ModuleTile n="03" title={{th: "Risk Activity", en: "Risk Activity"}}
            sub={{th: "ที่สูง · อับอากาศ · อื่นๆ", en: "Heights · Confined ·…"}} icon={<Icon.warn size={22}/>} accent="var(--danger)"/>
          <ModuleTile n="04" title={{th: "Reward Shop", en: "Reward Shop"}}
            sub={{th: "แลกของรางวัล", en: "Redeem points"}} icon={<Icon.gift size={22}/>} accent="var(--info)"/>
        </div>
      </div>

      {/* Live pulse */}
      <div style={{ padding: "18px 16px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <Eyebrow><T th="ตอนนี้ในเครือข่าย" en="Across the network"/></Eyebrow>
          <span className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>LIVE</span>
        </div>
        <div className="csh-card" style={{ padding: 14 }}>
          <Pulse label={{th: "Check-in วันนี้", en: "Check-ins today"}} val="842" delta="+12%"/>
          <div style={{ height: 1, background: "var(--line-soft)", margin: "10px 0" }}/>
          <Pulse label={{th: "Audit / Caring", en: "Audit / Caring"}} val="217" delta="+8"/>
          <div style={{ height: 1, background: "var(--line-soft)", margin: "10px 0" }}/>
          <Pulse label={{th: "Risk Activity ที่ยังไม่ปิด", en: "Open risk activities"}} val="14" delta="3 pending" warn/>
        </div>
      </div>

      <BottomTab active="home"/>
    </div>
  );
}

function ModuleTile({ n, title, sub, icon, accent }) {
  return (
    <div className="csh-card-outline" style={{
      padding: 14, position: "relative", overflow: "hidden",
      minHeight: 124, display: "flex", flexDirection: "column", justifyContent: "space-between",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10, background: accent, opacity: .14,
        }}/>
        <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{n}</div>
      </div>
      <div style={{
        position: "absolute", top: 18, left: 19, color: accent,
      }}>{icon}</div>
      <div>
        <div className="csh-display" style={{ fontSize: 15, lineHeight: 1.1 }}>
          <T th={title.th} en={title.en}/>
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>
          <T th={sub.th} en={sub.en}/>
        </div>
      </div>
    </div>
  );
}

function Pulse({ label, val, delta, warn }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
      <div style={{ fontSize: 13, color: "var(--ink-2)" }}>
        <T th={label.th} en={label.en}/>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div className="csh-display" style={{ fontSize: 20, lineHeight: 1 }}>{val}</div>
        <div className="csh-mono" style={{ fontSize: 10, color: warn ? "var(--danger)" : "var(--ok)" }}>{delta}</div>
      </div>
    </div>
  );
}

// ───────────────── MODE PICKER ─────────────────
function ScreenEffortMode() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={() => {}} subtitle={<T th="โมดูล 01" en="MODULE 01"/>} title={<T th="Safety Effort" en="Safety Effort"/>}/>
      <div style={{ padding: "8px 16px 0" }}>
        <div style={{ color: "var(--ink-2)", fontSize: 13, lineHeight: 1.5 }}>
          <T th="เลือกหมวดกิจกรรมที่จะบันทึก ทุกครั้งที่ทำคุณจะได้รับแต้มสะสม" en="Pick what you're logging. Every entry earns points for you and your team."/>
        </div>
      </div>

      <div style={{ padding: "18px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        <ModeCard
          tag="A"
          title={{th: "ตรวจ Safety Audit / Caring", en: "Safety Audit / Caring"}}
          sub={{th: "Check-in สถานที่ → กิจกรรม → ถ่ายรูป → คำบรรยาย", en: "Check-in location → activity → photo → caption"}}
          accent="var(--hazard)"
          icon={<Icon.shield size={26}/>}
          points="+10"
        />
        <ModeCard
          tag="B"
          title={{th: "สร้างวัฒนธรรมความปลอดภัย", en: "Build the safety culture"}}
          sub={{th: "Post รูป + caption · เพื่อนกดหัวใจ/คอมเมนต์ก็ได้แต้ม", en: "Post a photo + caption · earn points from hearts & comments"}}
          accent="var(--info)"
          icon={<Icon.heart size={26}/>}
          points="+5"
        />
      </div>

      <div style={{ padding: "24px 20px 0" }}>
        <Eyebrow style={{ marginBottom: 10 }}><T th="ฉันได้แต้มจาก" en="You earn from"/></Eyebrow>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { th: "ทำ Audit/Caring ครบขั้นตอน", en: "Completed audit/caring", p: "+10" },
            { th: "Post ถูกเลือกเข้า Highlight", en: "Post featured to highlight", p: "+15" },
            { th: "ได้หัวใจ · ต่อครั้ง", en: "Received a heart", p: "+1" },
            { th: "คอมเมนต์เพื่อน · ต่อครั้ง", en: "Gave a comment", p: "+1" },
          ].map((r, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: "1px solid var(--line-soft)" }}>
              <span style={{ fontSize: 13, color: "var(--ink-2)" }}><T th={r.th} en={r.en}/></span>
              <span className="csh-mono" style={{ fontSize: 12, color: "var(--ok)" }}>{r.p}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ModeCard({ tag, title, sub, accent, icon, points }) {
  return (
    <div className="csh-card-outline" style={{ padding: 16, display: "flex", gap: 14, alignItems: "stretch" }}>
      <div style={{
        width: 56, borderRadius: 10, background: accent, opacity: 1,
        color: accent === "var(--hazard)" ? "var(--ink)" : "#fff",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      }}>
        <div className="csh-mono" style={{ fontSize: 11, opacity: .75 }}>{tag}</div>
        <div style={{ marginTop: 8 }}>{icon}</div>
      </div>
      <div style={{ flex: 1 }}>
        <div className="csh-display" style={{ fontSize: 16, lineHeight: 1.2 }}>
          <T th={title.th} en={title.en}/>
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 6, lineHeight: 1.5 }}>
          <T th={sub.th} en={sub.en}/>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          <Chip tone="ok">{points} pts</Chip>
          <Icon.arrow size={16} c="var(--ink-3)"/>
        </div>
      </div>
    </div>
  );
}

// ───────────────── LOCATION CHECK-IN ─────────────────
function ScreenLocation() {
  const places = [
    { name: { th: "โรงงานบางปะอิน", en: "Bang Pa-in Plant" }, type: { th: "โรงงาน", en: "Plant" }, dist: "0.4 km", code: "BPI-04" },
    { name: { th: "หน่วยงาน · One Bangkok C2", en: "Site · One Bangkok C2" }, type: { th: "ก่อสร้าง", en: "Construction" }, dist: "1.2 km", code: "OBK-C2" },
    { name: { th: "หน่วยงาน · MRT สายสีม่วงใต้", en: "Site · MRT Purple S." }, type: { th: "ก่อสร้าง", en: "Construction" }, dist: "2.8 km", code: "MRT-PS" },
    { name: { th: "โรงงานนวนคร", en: "Nava Nakorn Plant" }, type: { th: "โรงงาน", en: "Plant" }, dist: "4.1 km", code: "NVN-02" },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={() => {}} subtitle={<T th="Safety Audit · 1 / 4" en="SAFETY AUDIT · 1 / 4"/>} title={<T th="เช็คอินสถานที่" en="Check-in location"/>}
        steps={["active","todo","todo","todo"]}/>

      {/* "Map" placeholder */}
      <div style={{ padding: "8px 16px 0" }}>
        <div style={{
          height: 144, borderRadius: 14, position: "relative", overflow: "hidden",
          background: "linear-gradient(180deg, #E5E3D8 0%, #DAD7C8 100%)",
          border: "1px solid var(--line-soft)",
        }}>
          {/* Grid lines */}
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <defs>
              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(28,29,32,0.08)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)"/>
            <path d="M 0 60 Q 80 40 160 70 T 320 50" stroke="rgba(28,29,32,0.18)" strokeWidth="1" fill="none"/>
            <path d="M 0 110 Q 100 90 200 110 T 320 100" stroke="rgba(28,29,32,0.12)" strokeWidth="1" fill="none"/>
          </svg>
          {/* "you" pin */}
          <div style={{ position: "absolute", left: "32%", top: "42%" }}>
            <div style={{ width: 14, height: 14, borderRadius: "50%", background: "var(--hazard)", border: "2.5px solid var(--ink)" }}/>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,196,0,.25)", position: "absolute", left: -11, top: -11 }}/>
          </div>
          {/* place pin */}
          <div style={{ position: "absolute", left: "60%", top: "30%", color: "var(--ink)" }}>
            <Icon.pin size={24}/>
          </div>
          <div className="csh-mono" style={{
            position: "absolute", left: 12, bottom: 10,
            fontSize: 10, color: "var(--ink-3)", background: "rgba(251,247,235,.85)",
            padding: "4px 8px", borderRadius: 6,
          }}>LAT 13.9211°  LNG 100.5772°</div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        <Eyebrow><T th="ใกล้คุณที่สุด" en="Closest to you"/></Eyebrow>
      </div>

      <div style={{ padding: "8px 16px 0", display: "flex", flexDirection: "column", gap: 8 }}>
        {places.map((p, i) => (
          <div key={i} className={i === 0 ? "csh-card-outline" : "csh-card"} style={{
            padding: 14, display: "flex", alignItems: "center", gap: 12,
            borderColor: i === 0 ? "var(--ink)" : undefined,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: i === 0 ? "var(--hazard)" : "var(--surface-2)",
              border: "1px solid var(--line-soft)",
              display: "grid", placeItems: "center",
            }}>
              <Icon.pin size={16}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="csh-display" style={{ fontSize: 14, lineHeight: 1.2 }}><T th={p.name.th} en={p.name.en}/></div>
              <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                <Chip>{p.code}</Chip>
                <span style={{ fontSize: 11, color: "var(--ink-3)", alignSelf: "center" }}>
                  <T th={p.type.th} en={p.type.en}/> · {p.dist}
                </span>
              </div>
            </div>
            {i === 0 && <Icon.check c="var(--ok)"/>}
          </div>
        ))}
        <button className="csh-btn csh-btn-ghost" style={{ marginTop: 4, height: 44 }}>
          <Icon.plus size={14}/> <T th="ระบุสถานที่อื่น" en="Enter other location"/>
        </button>
      </div>

      <div style={{ padding: "20px 16px 32px" }}>
        <button className="csh-btn" style={{ width: "100%" }}>
          <T th="ถัดไป · เลือกกิจกรรม" en="Next · pick activity"/>
          <Icon.arrow size={16} c="var(--surface)"/>
        </button>
      </div>
    </div>
  );
}

// ───────────────── ACTIVITY CATEGORY ─────────────────
function ScreenActivity() {
  const cats = [
    { k: "linewalk", th: "Line Walk", en: "Line Walk", desc: { th: "เดินตรวจสายการผลิต/หน่วยงาน", en: "Walking the line/site" }, icon: <Icon.site size={20}/>, hot: true },
    { k: "assess", th: "ประเมินความปลอดภัย", en: "Safety Assessment", desc: { th: "ใช้แบบฟอร์มประเมินจุดเสี่ยง", en: "Risk assessment form" }, icon: <Icon.shield size={20}/> },
    { k: "kyt", th: "KYT · Kiken Yochi", en: "KYT · Hazard Forecast", desc: { th: "วิเคราะห์อันตรายก่อนทำงาน", en: "Pre-task hazard review" }, icon: <Icon.warn size={20}/> },
    { k: "5s", th: "5ส · ความเป็นระเบียบ", en: "5S · Housekeeping", desc: { th: "สะสาง สะดวก สะอาด สุขลักษณะ สร้างนิสัย", en: "Sort · Set · Shine · Standardize · Sustain" }, icon: <Icon.bolt size={20}/> },
    { k: "ppe", th: "ตรวจ PPE", en: "PPE Inspection", desc: { th: "ตรวจอุปกรณ์คุ้มครองส่วนบุคคล", en: "Personal protective equipment" }, icon: <Icon.shield size={20}/> },
    { k: "other", th: "อื่น ๆ", en: "Other", desc: { th: "ระบุหมวดด้วยตัวเอง", en: "Custom category" }, icon: <Icon.plus size={20}/> },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={() => {}} subtitle={<T th="Safety Audit · 2 / 4" en="SAFETY AUDIT · 2 / 4"/>} title={<T th="เลือกหมวดกิจกรรม" en="Activity category"/>}
        steps={["done","active","todo","todo"]}/>

      <div style={{ padding: "0 16px" }}>
        <div className="csh-card" style={{ padding: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <Icon.pin size={14} c="var(--ink-3)"/>
          <div style={{ fontSize: 12, color: "var(--ink-2)" }}>
            <T th="โรงงานบางปะอิน · BPI-04" en="Bang Pa-in Plant · BPI-04"/>
          </div>
          <span style={{ flex: 1 }}/>
          <Chip tone="ok"><Icon.check size={11}/> CHECKED IN</Chip>
        </div>
      </div>

      <div style={{ padding: "14px 16px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {cats.map((c, i) => (
          <div key={c.k} className={c.hot ? "csh-card-outline" : "csh-card"} style={{
            padding: 12, minHeight: 100, display: "flex", flexDirection: "column", justifyContent: "space-between",
            borderColor: c.hot ? "var(--ink)" : undefined,
            background: c.hot ? "var(--surface)" : undefined,
            position: "relative",
          }}>
            {c.hot && <div style={{ position: "absolute", top: 8, right: 8, width: 6, height: 6, borderRadius: "50%", background: "var(--hazard)" }}/>}
            <div style={{ color: "var(--ink-2)" }}>{c.icon}</div>
            <div>
              <div className="csh-display" style={{ fontSize: 13, lineHeight: 1.2 }}>
                <T th={c.th} en={c.en}/>
              </div>
              <div style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 3, lineHeight: 1.4 }}>
                <T th={c.desc.th} en={c.desc.en}/>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: "20px 16px" }}>
        <button className="csh-btn" style={{ width: "100%" }}>
          <T th="ถัดไป · ถ่ายรูป" en="Next · take photo"/>
          <Icon.arrow size={16} c="var(--surface)"/>
        </button>
      </div>
    </div>
  );
}

// ───────────────── PHOTO & CAPTION ─────────────────
function ScreenPhotoCaption() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={() => {}} subtitle={<T th="Safety Audit · 3 / 4" en="SAFETY AUDIT · 3 / 4"/>} title={<T th="ถ่ายรูป + คำบรรยาย" en="Photo + caption"/>}
        steps={["done","done","active","todo"]}/>

      <div style={{ padding: "0 16px" }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
          <Chip><Icon.pin size={11}/> BPI-04</Chip>
          <Chip tone="hazard">LINE WALK</Chip>
          <Chip>09:41</Chip>
        </div>

        {/* Photo area */}
        <div style={{ position: "relative" }}>
          <ImgPlaceholder label="line walk · station 3" h={220} accent="var(--hazard)"/>
          <button style={{
            position: "absolute", right: 12, bottom: 12,
            width: 42, height: 42, borderRadius: "50%",
            background: "var(--ink)", color: "var(--surface)",
            border: 0, display: "grid", placeItems: "center",
            boxShadow: "0 6px 18px rgba(0,0,0,.18)",
          }}>
            <Icon.camera size={18}/>
          </button>
        </div>

        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          <Chip><Icon.plus size={11}/><T th="เพิ่มรูป" en="Add photo"/></Chip>
          <Chip>2 / 5</Chip>
        </div>
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        <Eyebrow><T th="คำบรรยาย" en="Caption"/></Eyebrow>
        <div className="csh-card-outline" style={{ padding: 14, marginTop: 6 }}>
          <div style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink)" }}>
            <T
              th="พบสายไฟพาดผ่านทางเดิน บริเวณ Station 3 ได้แจ้งทีม Maintenance ติดตั้งราง Cable Tray แล้ว · ฝากตรวจซ้ำพรุ่งนี้เช้า"
              en="Loose cabling crossing the walkway at Station 3. Asked maintenance to add a cable tray. Worth a re-check tomorrow AM."
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            <span className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>128 / 300</span>
            <div style={{ display: "flex", gap: 6 }}>
              <Chip>#cabletray</Chip>
              <Chip>#station3</Chip>
            </div>
          </div>
        </div>

        <Eyebrow style={{ marginTop: 14 }}><T th="ความรุนแรง" en="Severity"/></Eyebrow>
        <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
          {[
            { k: "ok", th: "ปกติ", en: "Normal", tone: "ok" },
            { k: "watch", th: "เฝ้าระวัง", en: "Watch", tone: "hazard", on: true },
            { k: "stop", th: "หยุดงาน", en: "Stop work", tone: "danger" },
          ].map(s => (
            <div key={s.k} style={{
              flex: 1, textAlign: "center", padding: "10px 8px",
              borderRadius: 10,
              border: `1.25px solid ${s.on ? "var(--ink)" : "var(--line-soft)"}`,
              background: s.on ? "var(--hazard)" : "var(--surface)",
              fontSize: 12,
            }}>
              <div className="csh-display" style={{ fontSize: 13 }}>
                <T th={s.th} en={s.en}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "22px 16px 24px" }}>
        <button className="csh-btn" style={{ width: "100%" }}>
          <T th="ส่ง · รับ +10 แต้ม" en="Submit · earn +10 pts"/>
          <Icon.check size={16} c="var(--surface)"/>
        </button>
        <div style={{ textAlign: "center", marginTop: 10, fontSize: 11, color: "var(--ink-3)" }}>
          <T th="ส่งไป Safety Control Tower โดยอัตโนมัติ" en="Auto-syncs to the Safety Control Tower"/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  ScreenHome, ScreenEffortMode, ScreenLocation, ScreenActivity, ScreenPhotoCaption,
});
