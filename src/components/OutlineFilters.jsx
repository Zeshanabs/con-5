// SVG filters that turn solid text into a clean outline (used by .outline-text / .outline-text-bronze).
// Change the line colour via flood-color, the thickness via `radius` (in CSS px).
const Def = ({ id, color, radius }) => (
  <filter id={id} x="-2%" y="-5%" width="104%" height="110%" colorInterpolationFilters="sRGB">
    <feMorphology in="SourceAlpha" operator="dilate" radius={radius} result="grown" />
    <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
    <feFlood floodColor={color} />
    <feComposite in2="ring" operator="in" />
  </filter>
)

export default function OutlineFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        <Def id="kv-outline-ivory" color="#F6F1E7" radius={1.6} />
        <Def id="kv-outline-bronze" color="#AA784E" radius={1.6} />
      </defs>
    </svg>
  )
}
