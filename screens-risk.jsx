// screens-risk.jsx — Module 3: Risk Activity Check-in
// Activity picker → Instructions → Supervisor approval (high-risk)

// ───────────────── ACTIVITY PICKER ─────────────────
function ScreenRiskPicker() {
  const acts = [
    { k: "heights",  Icon: Icon.height,  th: "ทำงานบนที่สูง", en: "Work at heights",
      sub: { th: "ความสูง ≥ 2 ม.", en: "Height ≥ 2 m" }, tone: "var(--hazard)", supervisor: false },
    { k: "confine",  Icon: Icon.confine, th: "พื้นที่อับอากาศ", en: "Confined space",
      sub: { th: "ออกซิเจน · ก๊าซพิษ", en: "O₂ · toxic gas" }, tone: "var(--danger)", supervisor: true },
    { k: "pump",     Icon: Icon.pump,    th: "ปฏิบัติงานปั๊มคอนกรีต", en: "Concrete pump op.",
      sub: { th: "Boom · stabilizer", en: "Boom · stabilizer" }, tone: "var(--info)", supervisor: false },
    { k: "site",     Icon: Icon.site,    th: "เข้าหน่วยงานก่อสร้างเสี่ยง", en: "High-risk site entry",
      sub: { th: "ลึก · ไฟฟ้าแรงสูง", en: "Excavation · HV" }, tone: "var(--ink)", supervisor: false },
    { k: "mixer",    Icon: Icon.mixer,   th: "สกัดคอนกรีตใน Mixer", en: "Mixer drum entry",
      sub: { th: "ต้องอนุมัติจากหัวหน้า", en: "Supervisor approval" }, tone: "var(--danger)", supervisor: true, hot: true },
    { k: "afterhrs", Icon: Icon.truck,   th: "ขับรถนอกพื้นที่ / นอกเวลา", en: "Drive off-area / off-hours",
      sub: { th: "ก่อน 06:00 หรือ หลัง 20:00", en: "Before 06 or after 20" }, tone: "var(--warn)", supervisor: true },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={()=>{}} subtitle={<T th="โมดูล 03" en="MODULE 03"/>} title={<T th="Risk Activity Check-in" en="Risk Activity Check-in"/>}/>

      <div style={{ padding: "0 16px 0" }}>
        <div style={{ color: "var(--ink-2)", fontSize: 13, lineHeight: 1.5 }}>
          <T
            th="กิจกรรมที่ต้องเช็คอินก่อนทำงาน · ทุกขั้นจะส่งสรุปไปที่ Safety Control Tower"
            en="Activities you must check in before starting. Everything streams to the Safety Control Tower."
          />
        </div>
      </div>

      <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 8 }}>
        {acts.map(a => (
          <div key={a.k} className="csh-card-outline" style={{
            padding: 14, display: "flex", alignItems: "center", gap: 14,
            borderColor: a.hot ? "var(--ink)" : "var(--line-soft)",
            position: "relative",
          }}>
            {a.hot && (
              <div className="csh-stripe-thin" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, borderRadius: "14px 0 0 14px" }}/>
            )}
            <div style={{
              width: 46, height: 46, borderRadius: 12,
              background: a.tone, opacity: 1,
              color: a.tone === "var(--hazard)" ? "var(--ink)" : "#fff",
              display: "grid", placeItems: "center", flexShrink: 0,
            }}>
              <a.Icon size={22}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="csh-display" style={{ fontSize: 14, lineHeight: 1.2 }}>
                <T th={a.th} en={a.en}/>
              </div>
              <div className="csh-mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 3 }}>
                <T th={a.sub.th} en={a.sub.en}/>
              </div>
            </div>
            {a.supervisor && <Chip tone="danger"><Icon.shield size={11}/> SUP</Chip>}
            <Icon.arrow size={16} c="var(--ink-3)"/>
          </div>
        ))}
      </div>

      <div style={{ padding: "20px 16px 24px", color: "var(--ink-3)", fontSize: 11, lineHeight: 1.5, textAlign: "center" }}>
        <T
          th="หมวด SUP ต้องให้หัวหน้างานอนุมัติเพิ่ม · ทุกการเช็คอินจะมี Instruction Remind ให้อ่านก่อนเริ่ม"
          en="SUP requires supervisor approval. Every check-in shows an instruction reminder before you can start."
        />
      </div>
    </div>
  );
}

// ───────────────── INSTRUCTIONS (Work at heights) ─────────────────
function ScreenRiskInstructions() {
  const items = [
    { th: "สวมเข็มขัดนิรภัยตลอดเวลา", en: "Wear full body harness", note: { th: "ตรวจรอยขาด สลัก ก่อนสวม", en: "Inspect for damage before donning" } },
    { th: "เกี่ยว lanyard กับจุดยึดที่แข็งแรง", en: "Anchor lanyard to certified point", note: { th: "รับน้ำหนัก ≥ 22 kN", en: "Rated ≥ 22 kN" } },
    { th: "ใช้หมวกพร้อมสายรัดคาง", en: "Helmet with chin strap", note: { th: "ปลดหมวกเมื่อพ้นความสูง", en: "Remove only when clear" } },
    { th: "ห้ามทำงานเดี่ยว · มี Buddy เสมอ", en: "No solo work · always with a buddy", note: { th: "แจ้งวิทยุทุก 15 นาที", en: "Radio check every 15 min" } },
    { th: "งดทำงานเมื่อลม ≥ 40 km/h หรือ ฟ้าผ่า", en: "Stop if wind ≥ 40 km/h or lightning", note: { th: "เช็คสภาพอากาศจากแอปก่อน", en: "Check weather first" } },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={()=>{}} subtitle={<T th="ก่อนเริ่มงาน · อ่านครบทุกข้อ" en="BEFORE YOU START · READ ALL"/>} title={<T th="ทำงานบนที่สูง" en="Work at heights"/>}/>

      <div style={{ padding: "0 16px" }}>
        <div className="csh-card-outline" style={{ padding: 14, background: "var(--ink)", color: "var(--surface)", borderColor: "var(--ink)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div className="csh-display" style={{ fontSize: 44, lineHeight: 1, color: "var(--hazard)" }}>≥ 2m</div>
            <div style={{ flex: 1 }}>
              <div className="csh-eyebrow" style={{ color: "rgba(255,255,255,.6)" }}>
                <T th="เกณฑ์ความสูง" en="Trigger height"/>
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,.78)", marginTop: 6, lineHeight: 1.5 }}>
                <T
                  th="ตามมาตรฐาน OSHA / กฎหมายไทย ความสูงตั้งแต่ 2 ม. ขึ้นไปต้องมี fall-arrest"
                  en="Per OSHA / TH law, fall arrest required ≥ 2 m"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        <Eyebrow><T th="Instruction Reminder · 5 ข้อ" en="Instruction reminder · 5 items"/></Eyebrow>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
          {items.map((it, i) => (
            <div key={i} className="csh-card" style={{ padding: 12, display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: i < 3 ? "var(--ok)" : "var(--surface-2)",
                border: "1px solid var(--line-soft)",
                color: i < 3 ? "#fff" : "var(--ink)",
                display: "grid", placeItems: "center", flexShrink: 0,
                fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600,
              }}>{i < 3 ? "✓" : i + 1}</div>
              <div style={{ flex: 1 }}>
                <div className="csh-display" style={{ fontSize: 13, lineHeight: 1.3 }}>
                  <T th={it.th} en={it.en}/>
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 3, lineHeight: 1.5 }}>
                  <T th={it.note.th} en={it.note.en}/>
                </div>
              </div>
              {i < 3 && <span className="csh-mono" style={{ fontSize: 10, color: "var(--ok)" }}>ACK</span>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        <div className="csh-card" style={{ padding: 14, background: "var(--surface-2)" }}>
          <Eyebrow><T th="แนบหลักฐานก่อนเริ่ม" en="Attach before starting"/></Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
            <ImgPlaceholder label="harness" h={70}/>
            <ImgPlaceholder label="anchor" h={70}/>
            <div style={{
              height: 70, borderRadius: 10, border: "1px dashed var(--line-soft)",
              display: "grid", placeItems: "center", color: "var(--ink-3)",
            }}>
              <Icon.plus size={18}/>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 16px 28px" }}>
        <button className="csh-btn" style={{ width: "100%" }}>
          <T th="เริ่ม Check-in · ตั้ง timer" en="Start check-in · start timer"/>
          <Icon.arrow size={16} c="var(--surface)"/>
        </button>
        <div style={{ textAlign: "center", marginTop: 8, color: "var(--ink-3)", fontSize: 11 }}>
          <T th="ระบบจะส่ง Live status ให้ทีม Control Tower" en="Live status streams to Control Tower"/>
        </div>
      </div>
    </div>
  );
}

// ───────────────── SUPERVISOR APPROVAL (Mixer entry) ─────────────────
function ScreenSupervisorApproval() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={()=>{}} subtitle={<T th="กิจกรรมเสี่ยงสูง" en="HIGH-RISK ACTIVITY"/>} title={<T th="สกัดคอนกรีตใน Mixer" en="Mixer drum entry"/>}
        right={<Chip tone="danger"><Icon.warn size={11}/> SUP</Chip>}/>

      {/* hazard banner */}
      <div style={{ padding: "0 16px" }}>
        <div className="csh-stripe-thin" style={{ height: 12, borderRadius: 6 }}/>
      </div>

      <div style={{ padding: "14px 16px 0" }}>
        <div className="csh-card-outline" style={{ padding: 14, background: "var(--surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <Eyebrow><T th="คำขอเข้าทำงาน" en="Entry request"/></Eyebrow>
              <div className="csh-display" style={{ fontSize: 18, marginTop: 4 }}>
                <T th="ชัยวัฒน์ เทพจันทร์" en="Chaiwat T."/>
              </div>
              <div className="csh-mono" style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>EMP 10241 · BPI-04</div>
            </div>
            <Chip tone="hazard"><Icon.clock size={11}/> 03:42</Chip>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
            <Field label={{th: "รถ", en: "Truck"}} value="MX-1109"/>
            <Field label={{th: "ผู้เฝ้าระวัง", en: "Stand-by"}} value="A. Wongsuk"/>
            <Field label={{th: "O₂ ตรวจวัด", en: "O₂ measured"}} value="20.8 %"/>
            <Field label={{th: "ระยะเวลาคาด", en: "Est. duration"}} value="≤ 25 min"/>
          </div>
        </div>
      </div>

      {/* checklist condensed */}
      <div style={{ padding: "14px 16px 0" }}>
        <Eyebrow><T th="ตรวจครบก่อน · 6 ข้อ" en="Pre-entry checklist · 6"/></Eyebrow>
        <div className="csh-card" style={{ padding: 12, marginTop: 6 }}>
          {[
            "Lock-Out · Tag-Out drum motor",
            "Confined-space permit issued",
            "Atmospheric test O₂ / LEL",
            "Buddy / attendant assigned",
            "Hi-vis + harness donned",
            "Emergency retrieval plan",
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0" }}>
              <Icon.check size={14} c={i < 5 ? "var(--ok)" : "var(--ink-3)"}/>
              <span style={{ fontSize: 12.5, color: i < 5 ? "var(--ink)" : "var(--ink-3)" }}>{item}</span>
              {i === 5 && <span style={{ flex: 1, textAlign: "right" }}><Chip>WAITING</Chip></span>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "14px 16px 0" }}>
        <div className="csh-card-outline" style={{ padding: 14, background: "var(--ink)", color: "var(--surface)", borderColor: "var(--ink)" }}>
          <Eyebrow style={{ color: "rgba(255,255,255,.6)" }}><T th="ส่งถึงหัวหน้างาน" en="To supervisor"/></Eyebrow>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
            <div style={{ width: 38, height: 38, borderRadius: 999, background: "var(--hazard)", color: "var(--ink)", display: "grid", placeItems: "center" }} className="csh-display">P</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14 }}>Phongchai R.</div>
              <div className="csh-mono" style={{ fontSize: 10, color: "rgba(255,255,255,.55)" }}>SUPERVISOR · BPI · ONLINE</div>
            </div>
            <Chip tone="hazard"><Icon.bell size={11}/> notified</Chip>
          </div>
          <div style={{ marginTop: 14, fontSize: 12, lineHeight: 1.5, color: "rgba(255,255,255,.78)" }}>
            <T
              th="กำลังรอการอนุมัติจากหัวหน้างาน · เริ่มทำงานได้เมื่อกด Approve เท่านั้น"
              en="Awaiting supervisor approval · you may start only after Approve."
            />
          </div>
          {/* dual-action approval simulation */}
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <button className="csh-btn csh-btn-danger" style={{ flex: 1, height: 42 }}>
              <Icon.x size={14}/> <T th="ปฏิเสธ" en="Decline"/>
            </button>
            <button className="csh-btn csh-btn-hazard" style={{ flex: 1, height: 42 }}>
              <Icon.shield size={14}/> <T th="อนุมัติ" en="Approve"/>
            </button>
          </div>
        </div>
      </div>

      <div style={{ height: 22 }}/>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <Label>{typeof label === "object" ? <T th={label.th} en={label.en}/> : label}</Label>
      <div className="csh-display" style={{ fontSize: 15, marginTop: 4 }}>{value}</div>
    </div>
  );
}

Object.assign(window, {
  ScreenRiskPicker, ScreenRiskInstructions, ScreenSupervisorApproval,
});
