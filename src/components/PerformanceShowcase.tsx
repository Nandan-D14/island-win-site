import { LedDotText } from "@/components/LedDotText";

function Gauge() {
  const ticks = Array.from({ length: 23 }, (_, index) => {
    const angle = ((190 + index * 5) * Math.PI) / 180;
    const inner = index % 5 === 0 ? 129 : 133;
    const outer = 142;
    return {
      key: index,
      x1: (163 + Math.cos(angle) * inner).toFixed(2),
      y1: (163 + Math.sin(angle) * inner).toFixed(2),
      x2: (163 + Math.cos(angle) * outer).toFixed(2),
      y2: (163 + Math.sin(angle) * outer).toFixed(2),
      major: index % 5 === 0,
    };
  });

  return (
    <svg className="performance-gauge" viewBox="0 0 326 326" aria-hidden="true">
      <defs>
        <linearGradient id="performanceGaugeArc" gradientUnits="userSpaceOnUse" x1="7" y1="136" x2="312" y2="109">
          <stop offset="0" stopColor="#ff9ab7" stopOpacity=".06" />
          <stop offset=".08" stopColor="#ff8caf" stopOpacity=".44" />
          <stop offset=".34" stopColor="#ff6796" stopOpacity=".94" />
          <stop offset=".58" stopColor="#ff6796" />
          <stop offset=".82" stopColor="#ffe7ed" stopOpacity=".74" />
          <stop offset=".94" stopColor="#fff8fa" stopOpacity=".28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="performanceGaugeShadow" gradientUnits="userSpaceOnUse" x1="11" y1="136" x2="308" y2="110">
          <stop offset="0" stopColor="#6e1639" stopOpacity=".04" />
          <stop offset=".09" stopColor="#6e1639" stopOpacity=".17" />
          <stop offset=".52" stopColor="#72163d" stopOpacity=".18" />
          <stop offset=".78" stopColor="#7b1a43" stopOpacity=".1" />
          <stop offset="1" stopColor="#7b1a43" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="performanceRadarBeam" gradientUnits="userSpaceOnUse" cx="163" cy="163" r="145">
          <stop offset=".3" stopColor="#650f35" stopOpacity="0" />
          <stop offset=".45" stopColor="#650f35" stopOpacity=".025" />
          <stop offset=".7" stopColor="#650f35" stopOpacity=".065" />
          <stop offset=".9" stopColor="#650f35" stopOpacity=".08" />
          <stop offset="1" stopColor="#650f35" stopOpacity=".05" />
        </radialGradient>
        <linearGradient id="performanceRadarEdge" gradientUnits="userSpaceOnUse" x1="238" y1="33" x2="190.5" y2="115.4">
          <stop offset="0" stopColor="#ffe7ef" stopOpacity=".19" />
          <stop offset=".48" stopColor="#ffd1df" stopOpacity=".11" />
          <stop offset=".82" stopColor="#ffc6d7" stopOpacity=".045" />
          <stop offset="1" stopColor="#ffc6d7" stopOpacity="0" />
        </linearGradient>
        <filter id="performanceRadarSoft"><feGaussianBlur stdDeviation="1.35" /></filter>
        <filter id="performanceRadarHalo"><feGaussianBlur stdDeviation="5.2" /></filter>
        <filter id="performanceGaugeBlur"><feGaussianBlur stdDeviation="11" /></filter>
      </defs>
      <path d="M11.34 136.26A154 154 0 0 1 307.71 110.33" fill="none" strokeWidth="3.2" strokeLinecap="round" stroke="url(#performanceGaugeShadow)" />
      <path d="M6.91 135.48A158.5 158.5 0 0 1 311.94 108.79" fill="none" strokeWidth="2.2" strokeLinecap="round" stroke="url(#performanceGaugeArc)" />
      <path d="M19.22 137.65A146 146 0 0 1 236 36.56" fill="none" stroke="rgba(255,166,194,.31)" strokeWidth="1.15" />
      <path d="M238 33.1A150 150 0 0 1 277.9 66.6L199.8 119.5A55 55 0 0 0 190.5 115.4Z" fill="#6a1238" opacity=".022" filter="url(#performanceRadarHalo)" />
      <path d="M238 33.1A150 150 0 0 1 277.9 66.6L199.8 119.5A55 55 0 0 0 190.5 115.4Z" fill="url(#performanceRadarBeam)" filter="url(#performanceRadarSoft)" />
      <path d="M238 33.1L190.5 115.4" fill="none" stroke="url(#performanceRadarEdge)" strokeWidth="1.25" strokeLinecap="round" filter="url(#performanceRadarSoft)" />
      <g className="performance-gauge__ticks">
        {ticks.map((tick) => (
          <line
            key={tick.key}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            strokeWidth={tick.major ? 1.5 : 1}
          />
        ))}
      </g>
      <ellipse cx="225" cy="166" rx="92" ry="76" fill="#fff" opacity=".055" filter="url(#performanceGaugeBlur)" />
    </svg>
  );
}

const getMetrics = (version: string, scenarioCount: number, featureCount: number) => [
  {
    className: "performance-card--speed",
    title: <>Current Release<br />Windows 10 &amp; 11</>,
    value: version,
    unit: "Free",
    caption: <>Latest published<br />Island version</>,
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_130045_1a612b69-4854-4b34-8043-ccb91f2c60af.mp4",
    poster: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/167977c6-8539-46b1-9a15-8dba566f50b8.png",
  },
  {
    className: "performance-card--context",
    title: <>Interactive Demo<br />Live Scenarios</>,
    value: String(scenarioCount),
    unit: "Modes",
    caption: <>Selectable experiences<br />in the live demo</>,
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_130054_dd005674-d693-4d81-80a5-357f7f10b3a3.mp4",
    poster: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0446d1d5-e65e-4db5-8090-3e30d09afc43.png",
  },
  {
    className: "performance-card--connections",
    title: <>Island Capabilities<br />Windows Workflows</>,
    value: String(featureCount),
    unit: "Features",
    caption: <>Capabilities highlighted<br />on this page</>,
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_130103_7550f407-f14b-40a6-9616-7a26d7a8bd9f.mp4",
    poster: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/da8d0242-4dee-4f6d-813f-a5887e86ad77.png",
  },
];

export function PerformanceShowcase({
  version,
  scenarioCount,
  featureCount,
}: {
  version: string;
  scenarioCount: number;
  featureCount: number;
}) {
  const metrics = getMetrics(version, scenarioCount, featureCount);

  return (
    <section className="performance-section" aria-labelledby="performance-title">
      <video
        className="performance-section__motion performance-section__motion--wide"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5c3ec08f-2dbf-4c0a-8588-f6106a789443.webp"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_125226_45cb4f38-aa7e-47e1-885d-ae0b69745369.mp4"
      />
      <video
        className="performance-section__motion performance-section__motion--narrow"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0f4926a4-e660-4df2-9195-2bfb3e341bdd.webp"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_125242_daae1570-386d-4bd5-8896-80499e2371e0.mp4"
      />

      <div className="performance-section__inner">
        <header className="performance-masthead">
          <h2 id="performance-title" className="performance-headline">
            <span className="performance-headline__line">
              Built for <span className="performance-dot-word"><LedDotText value="Intelligent" word /></span>
            </span>
            <span className="performance-headline__line">Performance</span>
          </h2>
          <p className="performance-intro">
            Get the current release, explore the live demo, and browse<br className="performance-desktop-break" /> the Windows features that make up Island.
          </p>
        </header>

        <div className="performance-cards" role="group" aria-label="Island product overview">
          {metrics.map((metric, index) => (
            <article key={metric.value} className={`performance-card ${metric.className}`}>
              <video
                className="performance-card__media"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                poster={metric.poster}
                src={metric.video}
              />
              <svg className="performance-card__grain" viewBox="0 0 429 554" preserveAspectRatio="none" aria-hidden="true">
                <filter id={`performanceCardNoise${index}`}>
                  <feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="3" seed="27" stitchTiles="stitch" />
                  <feColorMatrix type="saturate" values="0" />
                  <feComponentTransfer>
                    <feFuncR type="linear" slope="1.8" intercept="-.25" />
                    <feFuncG type="linear" slope="1.8" intercept="-.25" />
                    <feFuncB type="linear" slope="1.8" intercept="-.25" />
                    <feFuncA type="table" tableValues="0 .52" />
                  </feComponentTransfer>
                </filter>
                <rect width="429" height="554" filter={`url(#performanceCardNoise${index})`} />
              </svg>

              {metric.className === "performance-card--speed" && <Gauge />}
              {metric.className === "performance-card--context" && (
                <div className="performance-context-window" aria-hidden="true">
                  <div className="performance-context-window__lines"><span /><span /><span /></div>
                </div>
              )}
              {metric.className === "performance-card--connections" && (
                <svg className="performance-connections-map" viewBox="0 0 429 238" preserveAspectRatio="none" aria-hidden="true">
                  <g fill="none" stroke="#fff" strokeWidth="1">
                    <path opacity=".2" d="M0 5H128c27 0 36 7 39 26 2 16 9 22 24 22h106c16 0 23-8 25-25 2-16 10-23 31-23h76" />
                    <path opacity=".3" d="M0 117h46c15 0 22 8 26 25 5 23 12 31 31 31h174c18 0 25-8 30-31 4-17 11-25 26-25h96" />
                    <path opacity=".34" d="M0 173h87c15 0 22 7 27 25 4 15 11 22 28 22h140c17 0 25-7 29-22 5-18 12-25 28-25h90" />
                    <path opacity=".16" d="M0 228h120c17 0 25-5 28-18 4-15 10-20 28-20h81c18 0 25 6 28 20 4 13 11 18 28 18h116" />
                    <path opacity=".26" d="M0 5H429M0 61H429M0 117H429" />
                    <path opacity=".09" d="M0 173H429" />
                  </g>
                  <g fill="none" stroke="#fff8dd" strokeWidth="1.15">
                    <path opacity=".52" d="M0 61h95c14 0 22-6 27-20 4-13 12-20 27-20h115c15 0 23 6 27 20 5 14 13 20 28 20h110" />
                    <path opacity=".94" d="M0 117h88c15 0 22-8 25-25 4-24 12-31 31-31h129c20 0 27 7 31 31 3 17 10 25 26 25h99" />
                  </g>
                  <g>
                    <circle cx="45" cy="117" r="6.5" fill="#fff" />
                    <circle cx="133" cy="61" r="6.5" fill="#fff4a7" />
                    <circle cx="189" cy="61" r="6.5" fill="#fff1a4" />
                    <circle cx="319" cy="61" r="6.5" fill="#fff4a6" />
                    <circle cx="319" cy="117" r="6.5" fill="#fff2a0" />
                  </g>
                </svg>
              )}

              <div className="performance-card__content">
                <h3 className="performance-card__title">{metric.title}</h3>
                <div className="performance-metric" role="img" aria-label={`${metric.value} ${metric.unit}`}>
                  <LedDotText value={metric.value} className="performance-metric__dots" />
                  <span className="performance-metric__unit">{metric.unit}</span>
                </div>
                <p className="performance-card__caption">{metric.caption}</p>
                <button className="performance-card__button" type="button">Learn More</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
