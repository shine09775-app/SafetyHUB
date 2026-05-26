// app.jsx — Concrete Safety Hub root: design canvas + tweaks + screen wiring

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "lang": "th",
  "role": "staff",
  "density": "regular",
  "showHomeCards": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const lang = t.lang || "th";
  const role = t.role || "staff";
  const density = t.density || "regular";

  // Apply density to root so tokens.css rules pick it up
  React.useEffect(() => {
    document.documentElement.setAttribute("data-density", density);
  }, [density]);

  return (
    <LangCtx.Provider value={lang}>
      <RoleCtx.Provider value={role}>
        <DesignCanvas>
          <DCSection id="module-1"
            title="Module 01 · Safety Effort"
            subtitle={lang === "th"
              ? "บันทึก Audit/Caring และโพสต์สร้างวัฒนธรรมความปลอดภัย"
              : "Log Audit/Caring activities + post to the safety culture feed"}>
            <DCArtboard id="home" label={lang === "th" ? "Home — บ้าน" : "Home"} width={360} height={760}>
              <Phone><ScreenHome density={density} showCards={t.showHomeCards}/></Phone>
            </DCArtboard>
            <DCArtboard id="mode" label={lang === "th" ? "เลือกหมวด" : "Mode picker"} width={360} height={760}>
              <Phone><ScreenEffortMode/></Phone>
            </DCArtboard>
            <DCArtboard id="loc" label={lang === "th" ? "เช็คอินสถานที่" : "Location check-in"} width={360} height={760}>
              <Phone><ScreenLocation/></Phone>
            </DCArtboard>
            <DCArtboard id="cat" label={lang === "th" ? "หมวดกิจกรรม" : "Activity category"} width={360} height={760}>
              <Phone><ScreenActivity/></Phone>
            </DCArtboard>
            <DCArtboard id="cap" label={lang === "th" ? "ถ่ายรูป + คำบรรยาย" : "Photo + caption"} width={360} height={760}>
              <Phone><ScreenPhotoCaption/></Phone>
            </DCArtboard>
          </DCSection>

          <DCSection id="module-2"
            title="Module 02 · We're OK, We're Ready"
            subtitle={lang === "th"
              ? "พนักงานขับรถ (จบส.) เช็คความพร้อมก่อนรับงาน + สรุปวันและคำแนะนำ"
              : "Driver (จบส.) pre-shift readiness, in-shift tracking, and daily wrap-up"}>
            <DCArtboard id="dr-dash" label={lang === "th" ? "Driver Dashboard" : "Driver Dashboard"} width={360} height={760}>
              <Phone><ScreenDriverDash/></Phone>
            </DCArtboard>
            <DCArtboard id="dr-self" label={lang === "th" ? "ตรวจตัวเอง · BP + แอลกอฮอล์" : "Self · BP + Alcohol"} width={360} height={760}>
              <Phone><ScreenSelfReadiness/></Phone>
            </DCArtboard>
            <DCArtboard id="dr-truck" label={lang === "th" ? "4 จุดแดงของรถโม่" : "4 Red Points · Truck"} width={360} height={760}>
              <Phone><ScreenRedPoints/></Phone>
            </DCArtboard>
            <DCArtboard id="dr-route" label={lang === "th" ? "Route Risk Briefing" : "Route Risk Briefing"} width={360} height={760}>
              <Phone><ScreenRouteBriefing/></Phone>
            </DCArtboard>
            <DCArtboard id="dr-day" label={lang === "th" ? "สรุปวัน + คำแนะนำการนอน" : "Daily summary + sleep advice"} width={360} height={760}>
              <Phone><ScreenDailySummary/></Phone>
            </DCArtboard>
          </DCSection>

          <DCSection id="module-3"
            title="Module 03 · Risk Activity Check-in"
            subtitle={lang === "th"
              ? "กิจกรรมเสี่ยง: ที่สูง · อับอากาศ · ปั๊มคอนกรีต · เข้าหน่วยงาน · สกัด Mixer"
              : "Heights · Confined space · Pump op · Site entry · Mixer drum entry"}>
            <DCArtboard id="rk-list" label={lang === "th" ? "เลือกกิจกรรม" : "Activity picker"} width={360} height={760}>
              <Phone><ScreenRiskPicker/></Phone>
            </DCArtboard>
            <DCArtboard id="rk-instr" label={lang === "th" ? "Instruction · ทำงานบนที่สูง" : "Instruction · Heights"} width={360} height={760}>
              <Phone><ScreenRiskInstructions/></Phone>
            </DCArtboard>
            <DCArtboard id="rk-sup" label={lang === "th" ? "ขออนุมัติ · สกัด Mixer" : "Supervisor approval · Mixer"} width={360} height={760}>
              <Phone><ScreenSupervisorApproval/></Phone>
            </DCArtboard>
          </DCSection>

          <DCSection id="social"
            title="Social Culture · Feed / Leaderboard / Rewards"
            subtitle={lang === "th"
              ? "หมวด B ของ Safety Effort · 4 ทีมกีฬาสีรายปี + แลกของรางวัลรายบุคคล"
              : "The 'B' side of Safety Effort · 4-team annual cup + individual rewards"}>
            <DCArtboard id="so-feed" label={lang === "th" ? "ฟีดวัฒนธรรมความปลอดภัย" : "Culture feed"} width={360} height={760}>
              <Phone><ScreenFeed/></Phone>
            </DCArtboard>
            <DCArtboard id="so-comp" label={lang === "th" ? "เขียนโพสต์" : "Compose post"} width={360} height={760}>
              <Phone><ScreenCompose/></Phone>
            </DCArtboard>
            <DCArtboard id="so-board" label={lang === "th" ? "Leaderboard · 4 ทีม" : "Leaderboard · 4 teams"} width={360} height={760}>
              <Phone><ScreenLeaderboard/></Phone>
            </DCArtboard>
            <DCArtboard id="so-shop" label={lang === "th" ? "ร้านแลกของรางวัล" : "Reward shop"} width={360} height={760}>
              <Phone><ScreenRewardShop/></Phone>
            </DCArtboard>
          </DCSection>

          <DCSection id="tower"
            title="Safety Control Tower · Admin desktop"
            subtitle={lang === "th"
              ? "ปลายทางของทุก check-in · เห็นความเสี่ยงทั้งหมดแบบ live"
              : "Where every check-in lands · live view of all risks across the network"}>
            <DCArtboard id="ct" label={lang === "th" ? "หน้าหลัก Control Tower" : "Control Tower"} width={1280} height={880}>
              <ChromeWindow url="hub.concretesafety.co/tower" width={1280} height={880}
                tabs={[{title:"Safety Control Tower"}, {title:"Drivers"}, {title:"Incidents"}]}>
                <ControlTower/>
              </ChromeWindow>
            </DCArtboard>
          </DCSection>
        </DesignCanvas>

        <TweaksPanel>
          <TweakSection label="Display"/>
          <TweakRadio label="Language" value={t.lang}
            options={[{value:"th", label:"ไทย"}, {value:"en", label:"EN"}]}
            onChange={(v) => setTweak("lang", v)}/>
          <TweakRadio label="Density" value={t.density}
            options={["compact","regular","comfy"]}
            onChange={(v) => setTweak("density", v)}/>
          <TweakToggle label="Home summary cards" value={t.showHomeCards}
            onChange={(v) => setTweak("showHomeCards", v)}/>

          <TweakSection label="Role"/>
          <TweakSelect label="View as" value={t.role}
            options={[
              {value:"staff",      label:"Staff (พนักงานทั่วไป)"},
              {value:"driver",     label:"Driver (จบส.)"},
              {value:"supervisor", label:"Supervisor (หัวหน้างาน)"},
              {value:"admin",      label:"Admin (Control Tower)"},
            ]}
            onChange={(v) => setTweak("role", v)}/>
        </TweaksPanel>
      </RoleCtx.Provider>
    </LangCtx.Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
