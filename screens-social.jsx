// screens-social.jsx — Social culture layer: Feed, Compose, Leaderboard, Reward shop

// ───────────────── FEED ─────────────────
function ScreenFeed() {
  const posts = [
    {
      author: "Nattaya K.",
      team: "yellow",
      site: "OBK-C2",
      ago: "12 min",
      th: "ทีม OBK-C2 ใช้ Cable Tray ใหม่แทนสายไฟพาดพื้น ลดสะดุดได้เยอะ 👷",
      en: "Cable trays now cover all walkway power. Way fewer trips. Yellow team rolling.",
      img: "site after fix",
      hearts: 24,
      comments: 7,
      cat: { th: "Line Walk", en: "Line Walk" },
      mine: false,
    },
    {
      author: "Somchai P.",
      team: "yellow",
      site: "BPI-04",
      ago: "1h",
      th: "ตรวจ PPE ก่อนกะ · พบหมวกแตก 1 ใบ แจ้ง store เปลี่ยนแล้ว",
      en: "Cracked helmet caught on shift inspection. Swapped at the store immediately.",
      img: "ppe inspection",
      hearts: 18,
      comments: 4,
      cat: { th: "PPE", en: "PPE" },
      mine: true,
    },
    {
      author: "Phongchai R.",
      team: "blue",
      site: "MRT-PS",
      ago: "2h",
      th: "KYT ก่อนงาน Boom Pump วันนี้ — เน้นเรื่องสายไฟแรงสูง 22 kV ระยะปลอดภัย ≥ 4 m",
      en: "Pre-task KYT for boom pump today — emphasis on 22 kV HV clearance ≥ 4 m.",
      img: "kyt board",
      hearts: 31,
      comments: 11,
      cat: { th: "KYT", en: "KYT" },
      mine: false,
    },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%", paddingBottom: 110 }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar
        subtitle={<T th="วัฒนธรรมความปลอดภัย" en="SAFETY CULTURE"/>}
        title={<T th="ฟีดของพวกเรา" en="Our feed"/>}
        right={<button style={{
          width: 36, height: 36, borderRadius: 10, background: "var(--ink)",
          color: "var(--surface)", border: 0, display: "grid", placeItems: "center",
        }}><Icon.plus size={16} c="var(--surface)"/></button>}
      />

      {/* Filter chips */}
      <div style={{ padding: "0 16px", display: "flex", gap: 6, overflowX: "auto" }} className="csh-noscroll">
        <Chip tone="solid"><T th="ทั้งหมด" en="All"/></Chip>
        <Chip><T th="ทีมของฉัน" en="My team"/></Chip>
        <Chip>Line Walk</Chip>
        <Chip>KYT</Chip>
        <Chip>PPE</Chip>
        <Chip>5S</Chip>
      </div>

      {/* Posts */}
      <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        {posts.map((p, i) => (
          <PostCard key={i} {...p}/>
        ))}
      </div>

      <BottomTab active="social"/>
    </div>
  );
}

const TEAM_COLOR = {
  yellow: "var(--team-yellow)", red: "var(--team-red)", blue: "var(--team-blue)", green: "var(--team-green)",
};

function PostCard({ author, team, site, ago, th, en, img, hearts, comments, cat, mine }) {
  return (
    <div className="csh-card-outline" style={{ overflow: "hidden" }}>
      <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 999,
          background: TEAM_COLOR[team], color: "#fff",
          display: "grid", placeItems: "center",
          fontFamily: "var(--font-display)", fontWeight: 700,
        }}>{author[0]}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div className="csh-display" style={{ fontSize: 14, lineHeight: 1.1 }}>{author}</div>
            {mine && <Chip tone="hazard">YOU</Chip>}
          </div>
          <div className="csh-mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 2 }}>{site} · {ago}</div>
        </div>
        <Chip>{typeof cat === "object" ? <T th={cat.th} en={cat.en}/> : cat}</Chip>
      </div>

      <div style={{ padding: "0 14px 12px" }}>
        <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--ink)" }}>
          <T th={th} en={en}/>
        </div>
      </div>

      <ImgPlaceholder label={img} h={180}/>

      <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 16, borderTop: "1px solid var(--line-soft)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--ink-2)" }}>
          <Icon.heart size={18} fill={hearts > 20 ? "var(--danger)" : "none"} c={hearts > 20 ? "var(--danger)" : "var(--ink-2)"}/>
          <span className="csh-mono" style={{ fontSize: 12 }}>{hearts}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--ink-2)" }}>
          <Icon.comment size={18}/>
          <span className="csh-mono" style={{ fontSize: 12 }}>{comments}</span>
        </div>
        <span style={{ flex: 1 }}/>
        <span className="csh-mono" style={{ fontSize: 10, color: "var(--ok)" }}>+{Math.floor(hearts/2 + 5)} pts</span>
      </div>
    </div>
  );
}

// ───────────────── COMPOSE ─────────────────
function ScreenCompose() {
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar onBack={()=>{}} subtitle={<T th="โพสต์ใหม่" en="NEW POST"/>} title={<T th="แชร์เรื่องปลอดภัย" en="Share something safe"/>}
        right={<button className="csh-btn" style={{ height: 36, padding: "0 14px", fontSize: 13 }}>
          <T th="โพสต์" en="Post"/>
        </button>}/>

      <div style={{ padding: "4px 16px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 999, background: "var(--team-yellow)",
            display: "grid", placeItems: "center", color: "#fff", fontWeight: 700, fontFamily: "var(--font-display)",
          }}>S</div>
          <div>
            <div className="csh-display" style={{ fontSize: 14 }}>Somchai P.</div>
            <div style={{ display: "flex", gap: 4, marginTop: 2 }}>
              <Chip>TEAM YELLOW</Chip>
              <Chip><Icon.pin size={11}/> BPI-04</Chip>
            </div>
          </div>
        </div>

        <div className="csh-card-outline" style={{ padding: 14, marginTop: 14, minHeight: 90 }}>
          <div style={{ fontSize: 14, lineHeight: 1.5, color: "var(--ink)" }}>
            <T
              th="วันนี้ทีมเราเริ่มใช้ checklist ตรวจรถโม่ก่อนออกทุกเที่ยว เห็นว่ายังลดความเสี่ยงน้ำมันรั่วได้เยอะ — ภูมิใจมาก"
              en="The crew started running the pre-trip mixer checklist on every job. Already caught two leaks. Proud of us."
            />
          </div>
          <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)", textAlign: "right", marginTop: 8 }}>168 / 500</div>
        </div>

        {/* category */}
        <div style={{ marginTop: 14 }}>
          <Eyebrow><T th="หมวด" en="Category"/></Eyebrow>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
            {[
              { l: { th: "Line Walk", en: "Line Walk" } },
              { l: { th: "KYT", en: "KYT" }, on: true },
              { l: { th: "PPE", en: "PPE" } },
              { l: { th: "5S", en: "5S" } },
              { l: { th: "เคล็ดลับ", en: "Tip" } },
            ].map((c, i) => (
              <div key={i} className={c.on ? "csh-chip csh-chip-hazard" : "csh-chip"}>
                <T th={c.l.th} en={c.l.en}/>
              </div>
            ))}
          </div>
        </div>

        {/* photos */}
        <div style={{ marginTop: 14 }}>
          <Eyebrow><T th="รูปภาพ · 1 / 5" en="Photos · 1 / 5"/></Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
            <ImgPlaceholder label="checklist" h={90}/>
            <div style={{
              height: 90, borderRadius: 10, border: "1.25px dashed var(--line-soft)",
              display: "grid", placeItems: "center", color: "var(--ink-3)", background: "var(--surface-2)",
            }}>
              <Icon.camera size={18}/>
            </div>
            <div style={{
              height: 90, borderRadius: 10, border: "1.25px dashed var(--line-soft)",
              display: "grid", placeItems: "center", color: "var(--ink-3)",
            }}>
              <Icon.plus size={18}/>
            </div>
          </div>
        </div>

        {/* point preview */}
        <div className="csh-card" style={{ padding: 12, marginTop: 14, display: "flex", alignItems: "center", gap: 10 }}>
          <Icon.bolt size={18} c="var(--hazard-deep)"/>
          <div style={{ flex: 1, fontSize: 12, color: "var(--ink-2)" }}>
            <T
              th="โพสต์นี้ได้พื้นฐาน +5 แต้ม · ทุกหัวใจ +1 · เพื่อนคอมเมนต์ +1"
              en="Base +5 pts · each heart +1 · each comment +1"
            />
          </div>
        </div>
      </div>
      <div style={{ height: 22 }}/>
    </div>
  );
}

// ───────────────── LEADERBOARD ─────────────────
function ScreenLeaderboard() {
  const teams = [
    { k: "yellow", name: "Yellow", score: 84200, share: 100, members: 348, lead: true },
    { k: "blue",   name: "Blue",   score: 79850, share: 95,  members: 352 },
    { k: "green",  name: "Green",  score: 71400, share: 85,  members: 350 },
    { k: "red",    name: "Red",    score: 64210, share: 76,  members: 350 },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%", paddingBottom: 110 }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar
        subtitle={<T th="แข่งประจำปี · กีฬาสี 4 ทีม" en="ANNUAL · 4-TEAM SAFETY CUP"/>}
        title={<T th="ตารางคะแนน" en="Leaderboard"/>}
        right={<Chip>2026</Chip>}
      />

      {/* trophy hero */}
      <div style={{ padding: "0 16px" }}>
        <div className="csh-card-outline" style={{
          padding: 16, background: "var(--ink)", color: "var(--surface)", borderColor: "var(--ink)",
          overflow: "hidden", position: "relative",
        }}>
          <div className="csh-stripe-thin" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4 }}/>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: "var(--team-yellow)", display: "grid", placeItems: "center" }}>
              <Icon.trophy size={32} c="var(--ink)"/>
            </div>
            <div style={{ flex: 1 }}>
              <div className="csh-eyebrow" style={{ color: "rgba(255,255,255,.6)" }}>
                <T th="นำอยู่ตอนนี้" en="Currently leading"/>
              </div>
              <div className="csh-display" style={{ fontSize: 24, marginTop: 4 }}>Team Yellow</div>
              <div className="csh-mono" style={{ fontSize: 11, color: "rgba(255,255,255,.55)", marginTop: 4 }}>+ 4,350 over Blue</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "14px 16px 0" }}>
        <Eyebrow><T th="ลำดับทีม · YTD" en="Team rank · YTD"/></Eyebrow>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
          {teams.map((t, i) => (
            <div key={t.k} className="csh-card" style={{ padding: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="csh-display" style={{ fontSize: 18, width: 22 }}>{i+1}</div>
                <div style={{
                  width: 30, height: 30, borderRadius: 8, background: TEAM_COLOR[t.k],
                }}/>
                <div style={{ flex: 1 }}>
                  <div className="csh-display" style={{ fontSize: 14 }}>Team {t.name}</div>
                  <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{t.members} members</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="csh-display" style={{ fontSize: 16 }}>{t.score.toLocaleString()}</div>
                  <div className="csh-mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>POINTS</div>
                </div>
              </div>
              <div style={{ height: 6, background: "var(--surface-2)", borderRadius: 3, marginTop: 10, overflow: "hidden" }}>
                <div style={{ width: `${t.share}%`, height: "100%", background: TEAM_COLOR[t.k] }}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* individual rank inside team */}
      <div style={{ padding: "16px 16px 0" }}>
        <Eyebrow><T th="ในทีมของฉัน · เดือนนี้" en="Inside your team · this month"/></Eyebrow>
        <div className="csh-card-outline" style={{ marginTop: 8, padding: 4 }}>
          {[
            { rank: 1, name: "Nattaya K.", pts: 412 },
            { rank: 2, name: "Anand T.",   pts: 388 },
            { rank: 3, name: "Sirintra N.",pts: 360 },
            { rank: 8, name: "Somchai P. (คุณ)", pts: 254, me: true },
          ].map(r => (
            <div key={r.rank} style={{
              display: "flex", alignItems: "center", padding: "10px 12px",
              borderRadius: 10,
              background: r.me ? "var(--hazard)" : "transparent",
            }}>
              <div className="csh-mono" style={{ width: 28, fontSize: 12, color: r.me ? "var(--ink)" : "var(--ink-3)" }}>#{r.rank}</div>
              <div style={{ flex: 1, fontSize: 13 }}>{r.name}</div>
              <div className="csh-display" style={{ fontSize: 14 }}>{r.pts}</div>
            </div>
          ))}
        </div>
      </div>

      <BottomTab active="me"/>
    </div>
  );
}

// ───────────────── REWARD SHOP ─────────────────
function ScreenRewardShop() {
  const items = [
    { th: "บัตร Tesco Lotus", en: "Tesco Lotus voucher", pts: 500, tag: "voucher" },
    { th: "ผ้าขนหนู Safety", en: "Safety towel", pts: 320, tag: "merch" },
    { th: "หมวกกันน็อก premium", en: "Premium helmet", pts: 1200, tag: "ppe", hot: true },
    { th: "เสื้อ Safety Cup", en: "Safety Cup tee", pts: 850, tag: "merch" },
    { th: "ตั๋วหนัง SF · 1 ที่นั่ง", en: "Movie ticket · SF", pts: 350, tag: "voucher" },
    { th: "ชุดบาบีคิวทีม", en: "Team BBQ kit", pts: 6000, tag: "team" },
  ];
  return (
    <div className="csh" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ padding: "56px 0 0" }}/>
      <MobileTopBar
        subtitle={<T th="แต้มของฉัน · 1,284" en="MY POINTS · 1,284"/>}
        title={<T th="ร้านแลกของรางวัล" en="Reward shop"/>}
        right={<Chip tone="hazard"><Icon.bolt size={11}/> 1,284</Chip>}
      />

      <div style={{ padding: "0 16px" }}>
        <div className="csh-card-outline" style={{ padding: 12, display: "flex", alignItems: "center", gap: 10, background: "var(--ink)", color: "var(--surface)", borderColor: "var(--ink)" }}>
          <Icon.gift c="var(--hazard)" size={18}/>
          <div style={{ flex: 1, fontSize: 12, lineHeight: 1.5 }}>
            <T th="ใกล้พอแลก · หมวกกันน็อก premium ต้องการอีก 916 แต้ม" en="Almost there · Premium helmet needs 916 more pts"/>
          </div>
        </div>
      </div>

      <div style={{ padding: "12px 16px 0", display: "flex", gap: 6, overflowX: "auto" }} className="csh-noscroll">
        <Chip tone="solid"><T th="ทั้งหมด" en="All"/></Chip>
        <Chip><T th="บัตรของขวัญ" en="Vouchers"/></Chip>
        <Chip><T th="สินค้า" en="Merch"/></Chip>
        <Chip><T th="PPE" en="PPE"/></Chip>
        <Chip><T th="ของขวัญทีม" en="Team gifts"/></Chip>
      </div>

      <div style={{ padding: "12px 16px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {items.map((it, i) => (
          <div key={i} className="csh-card-outline" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ height: 100, background: "var(--surface-2)", position: "relative" }}>
              <div className="csh-stripe-thin" style={{ height: 4, position: "absolute", top: 0, left: 0, right: 0 }}/>
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "var(--ink-3)" }} className="csh-mono">
                // {it.tag}
              </div>
              {it.hot && (
                <Chip tone="hazard" style={{ position: "absolute", top: 8, right: 8 }}>HOT</Chip>
              )}
            </div>
            <div style={{ padding: 10, flex: 1, display: "flex", flexDirection: "column" }}>
              <div className="csh-display" style={{ fontSize: 12.5, lineHeight: 1.2 }}>
                <T th={it.th} en={it.en}/>
              </div>
              <div style={{ flex: 1 }}/>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 8 }}>
                <div>
                  <div className="csh-display" style={{ fontSize: 16 }}>{it.pts}</div>
                  <div className="csh-mono" style={{ fontSize: 9, color: "var(--ink-3)" }}>POINTS</div>
                </div>
                <button style={{
                  border: 0, background: it.pts <= 1284 ? "var(--ink)" : "var(--surface-2)",
                  color: it.pts <= 1284 ? "var(--surface)" : "var(--ink-3)",
                  padding: "6px 10px", borderRadius: 8,
                  fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11,
                }}>
                  {it.pts <= 1284 ? <T th="แลก" en="Redeem"/> : <T th="ยังไม่พอ" en="Locked"/>}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 24 }}/>
    </div>
  );
}

Object.assign(window, {
  ScreenFeed, ScreenCompose, ScreenLeaderboard, ScreenRewardShop,
});
