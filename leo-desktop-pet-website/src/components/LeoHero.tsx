// Hero visual.
// If you add an image named hero.png / hero.webp / hero.jpg / hero.svg to
// src/assets/leo/, it is used automatically instead of the illustration below.
const custom = import.meta.glob<string>('../assets/leo/hero.{png,webp,jpg,jpeg,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const customSrc = Object.values(custom)[0]

export default function LeoHero() {
  return (
    <div className="hero-visual">
      <div className="hero-glow" aria-hidden="true" />
      {customSrc ? (
        <img className="hero-img" src={customSrc} alt="Leo, a cute desktop cat" width={420} height={420} />
      ) : (
        <svg className="leo" viewBox="0 0 400 420" role="img" aria-label="Illustration of Leo, a fluffy cat sitting calmly">
          <ellipse cx="200" cy="392" rx="112" ry="14" fill="#3A332B" opacity=".08" />
          <path className="leo-tail" d="M270 352c64 4 92-50 68-98" fill="none" stroke="#CDB79E" strokeWidth="28" strokeLinecap="round" />
          <path d="M112 392c-14-86 14-160 88-160s102 74 88 160z" fill="#CDB79E" />
          <ellipse cx="200" cy="330" rx="50" ry="64" fill="#F7EEE0" />
          <ellipse cx="168" cy="388" rx="24" ry="14" fill="#F7EEE0" />
          <ellipse cx="232" cy="388" rx="24" ry="14" fill="#F7EEE0" />
          <path d="M112 138 120 56l64 42zM288 138l-8-82-64 42z" fill="#CDB79E" />
          <path d="m128 112 4-34 28 19zM272 112l-4-34-28 19z" fill="#E8B4B0" />
          <ellipse cx="200" cy="170" rx="94" ry="80" fill="#CDB79E" />
          <path d="M200 100v22M178 104l5 18M222 104l-5 18" stroke="#B39B80" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="200" cy="196" rx="46" ry="33" fill="#F7EEE0" />
          <g className="leo-eyes" fill="#3A332B">
            <ellipse cx="160" cy="166" rx="12" ry="14" />
            <ellipse cx="240" cy="166" rx="12" ry="14" />
            <circle cx="164" cy="161" r="4" fill="#fff" />
            <circle cx="244" cy="161" r="4" fill="#fff" />
          </g>
          <path d="M190 184h20l-10 12z" fill="#E8A5A5" />
          <path d="M200 196v8m0 0c-5 6-13 6-17 1m17-1c5 6 13 6 17 1" fill="none" stroke="#8C7662" strokeWidth="3" strokeLinecap="round" />
          <path d="M146 192l-44-6M146 202l-42 8M254 192l44-6M254 202l42 8" stroke="#B39B80" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
    </div>
  )
}
