const timeline = [
  {
    era: "태초",
    title: "여행자의 도래",
    copy: "거대한 구체와 함께 인류의 황금기가 시작됐다. 행성은 정원으로 변했고, 수명은 세 배로 늘었다.",
  },
  {
    era: "붕괴",
    title: "어둠이 찾아오다",
    copy: "검은 함대가 태양계에 당도하고 문명은 무너졌다. 여행자의 마지막 빛만이 최후의 도시를 지켰다.",
  },
  {
    era: "부활",
    title: "수호자의 탄생",
    copy: "고스트가 오래된 전사들을 되살렸다. 기억은 잃었지만, 빛을 무기로 인류의 벽 앞에 섰다.",
  },
  {
    era: "계시",
    title: "빛 너머의 진실",
    copy: "우리는 생존을 위해 어둠을 받아들였다. 힘의 근원이 선악을 결정하지 않는다는 사실과 함께.",
  },
  {
    era: "종막",
    title: "최후의 형체",
    copy: "여행자의 창백한 심장 안에서 목격자와 마주했다. 10년에 걸친 빛과 어둠의 전쟁이 끝을 향했다.",
  },
];

const classes = [
  {
    number: "01",
    name: "TITAN",
    ko: "타이탄",
    motto: "벽은 무너지지 않는다.",
    copy: "강철 같은 의지로 전선을 지키는 수호자. 주먹과 방벽, 그리고 압도적인 추진력으로 전장의 중심을 장악한다.",
    tone: "solar",
  },
  {
    number: "02",
    name: "HUNTER",
    ko: "헌터",
    motto: "길은 스스로 만든다.",
    copy: "황야에서 단련된 정찰자. 칼날처럼 빠른 움직임과 한 발의 정밀한 사격으로 전투의 흐름을 뒤집는다.",
    tone: "arc",
  },
  {
    number: "03",
    name: "WARLOCK",
    ko: "워록",
    motto: "우리는 진실을 찾는다.",
    copy: "우주의 비밀을 무기로 바꾸는 학자. 태양의 불꽃과 공허의 중력으로 불가능을 가능하게 만든다.",
    tone: "void",
  },
];

const worlds = [
  {
    index: "01 / EARTH",
    title: "최후의 도시",
    copy: "여행자의 그림자 아래, 인류가 다시 미래를 꿈꾸는 마지막 보루.",
    className: "city",
  },
  {
    index: "02 / NEPTUNE",
    title: "네오무나",
    copy: "네온과 나노 기술로 숨겨진 도시. 초고층 빌딩 사이로 초월의 실이 흐른다.",
    className: "neomuna",
  },
  {
    index: "03 / ASCENDANT PLANE",
    title: "왕좌 세계",
    copy: "거짓과 기억으로 만들어진 사바툰의 영역. 아름다움 아래 음모가 숨 쉰다.",
    className: "throne",
  },
  {
    index: "04 / THE TRAVELER",
    title: "창백한 심장",
    copy: "여행자의 기억이 현실이 되는 곳. 우리가 지나온 모든 길의 종착지.",
    className: "pale",
  },
];

const powers = [
  { name: "SOLAR", ko: "태양", color: "#ff8a3d", symbol: "✦" },
  { name: "ARC", ko: "전기", color: "#6ad7ff", symbol: "ϟ" },
  { name: "VOID", ko: "공허", color: "#a987ff", symbol: "●" },
  { name: "STASIS", ko: "시공", color: "#6b8cff", symbol: "✧" },
  { name: "STRAND", ko: "초월", color: "#54e784", symbol: "∞" },
];

export default function Home() {
  const assetPrefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <main style={{ "--og-image": `url("${assetPrefix}/og.png")` } as React.CSSProperties}>
      <nav className="nav" aria-label="주요 탐색">
        <a className="brand" href="#top" aria-label="Destiny II 처음으로">
          <span>DESTINY</span><i>II</i>
        </a>
        <div className="navLinks">
          <a href="#story">스토리</a>
          <a href="#classes">수호자</a>
          <a href="#worlds">세계</a>
          <a href="#powers">빛과 어둠</a>
        </div>
        <a className="navCta" href="https://www.bungie.net/7/ko/Destiny" target="_blank" rel="noreferrer">
          공식 사이트 <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="heroImage" role="img" aria-label="거대한 여행자와 검은 피라미드를 마주한 한 수호자" />
        <div className="heroShade" />
        <div className="heroCopy">
          <p className="eyebrow"><span /> A GUARDIAN&apos;S JOURNEY</p>
          <h1 id="hero-title">DESTINY <em>II</em></h1>
          <p className="heroKo">빛과 어둠의 연대기</p>
          <p className="heroLead">별들 사이에서 쓰인 전설.<br />그 마지막 장을 펼치다.</p>
        </div>
        <div className="heroMeta">
          <span>SOLAR SYSTEM</span>
          <span>ERA // THE FINAL SHAPE</span>
        </div>
        <a className="scrollCue" href="#intro" aria-label="아래로 이동">
          <span>SCROLL TO EXPLORE</span><i />
        </a>
      </section>

      <section className="intro section" id="intro">
        <div className="sectionIndex">01</div>
        <div className="introKicker">BECOME LEGEND</div>
        <h2>당신은 죽은 자들 가운데서<br /><span>다시 깨어났다.</span></h2>
        <div className="introGrid">
          <p className="introQuote">“과거는 사라졌다.<br />하지만 미래는 아직<br />우리의 것이다.”</p>
          <div className="introBody">
            <p>당신은 <strong>수호자</strong>. 마지막 도시를 지키기 위해 고스트가 되살린 빛의 전사다. 태양계의 폐허를 누비며 잊힌 진실을 찾고, 인류를 위협하는 신과 괴물에 맞선다.</p>
            <p>그러나 이 이야기는 단순한 영웅담이 아니다. 빛과 어둠, 기억과 선택, 그리고 우리가 함께 쌓아 올린 <strong>운명</strong>에 관한 이야기다.</p>
          </div>
          <div className="introStats" aria-label="Destiny 2 주요 정보">
            <div><b>2017</b><span>여정의 시작</span></div>
            <div><b>10Y</b><span>빛과 어둠의 서사</span></div>
            <div><b>∞</b><span>함께 만든 전설</span></div>
          </div>
        </div>
      </section>

      <section className="story section" id="story">
        <div className="sectionHeading">
          <div><span className="sectionIndex">02</span><p>THE LIGHT &amp; DARKNESS SAGA</p></div>
          <h2>하나의 시대가<br /><em>별들 사이에 기록되다.</em></h2>
        </div>
        <div className="timeline">
          {timeline.map((item, index) => (
            <article className="timelineItem" key={item.title}>
              <div className="timelineMark"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
              <p className="timelineEra">{item.era}</p>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="classes section" id="classes">
        <div className="sectionHeading compact">
          <div><span className="sectionIndex">03</span><p>CHOOSE YOUR GUARDIAN</p></div>
          <h2>전설이 되는<br /><em>세 가지 방식.</em></h2>
        </div>
        <div className="classGrid">
          {classes.map((item) => (
            <article className={`classCard ${item.tone}`} key={item.name}>
              <span className="cardNumber">{item.number}</span>
              <div className="classSigil" aria-hidden="true"><i /><i /><i /></div>
              <div className="className"><p>{item.ko}</p><h3>{item.name}</h3></div>
              <p className="motto">{item.motto}</p>
              <p className="classCopy">{item.copy}</p>
              <div className="cardLine" />
            </article>
          ))}
        </div>
      </section>

      <section className="worlds section" id="worlds">
        <div className="sectionHeading worldsHeading">
          <div><span className="sectionIndex">04</span><p>DESTINATIONS</p></div>
          <h2>낯선 세계.<br /><em>익숙한 기억.</em></h2>
          <p className="headingBody">황금기의 폐허에서 여행자의 심장까지.<br />모든 장소에는 우리가 남긴 흔적이 있다.</p>
        </div>
        <div className="worldGrid">
          {worlds.map((world) => (
            <article className={`worldCard ${world.className}`} key={world.title}>
              <div className="worldArt" aria-hidden="true"><i /><i /><i /></div>
              <div className="worldOverlay" />
              <div className="worldCopy">
                <p>{world.index}</p>
                <h3>{world.title}</h3>
                <span>{world.copy}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="powers section" id="powers">
        <div className="powersOrb" aria-hidden="true"><div /><i /><i /></div>
        <div className="powersCopy">
          <span className="sectionIndex">05</span>
          <p className="overline">PARACAUSAL FORCES</p>
          <h2>빛도, 어둠도.<br /><em>당신의 손 안에서.</em></h2>
          <p>힘은 우리를 정의하지 않는다. 그것을 사용하는 선택이 우리를 만든다. 다섯 원소를 엮어 자신만의 전투 방식을 완성하라.</p>
        </div>
        <div className="powerList">
          {powers.map((power, index) => (
            <div className="powerRow" key={power.name} style={{ "--power": power.color } as React.CSSProperties}>
              <span className="powerNum">0{index + 1}</span>
              <i>{power.symbol}</i>
              <b>{power.name}</b>
              <span>{power.ko}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="finale">
        <div className="finaleGlow" />
        <p>THE END IS ONLY THE BEGINNING</p>
        <h2>눈을 들어, 수호자.</h2>
        <span>별들이 당신을 기다리고 있다.</span>
        <a href="https://www.bungie.net/7/ko/Destiny" target="_blank" rel="noreferrer">여정 시작하기 <i>↗</i></a>
      </section>

      <footer>
        <a className="brand footerBrand" href="#top"><span>DESTINY</span><i>II</i></a>
        <p>비공식 팬 프로젝트 · Destiny 2 및 관련 명칭과 이미지는 Bungie, Inc.의 자산입니다.</p>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
