// Outlined word that fills (ivory or bronze) as it scrolls through the viewport.
// Needs a parent using usePageFx() (attribute data-fill).
export default function FillWord({ children, bronze = false, className = '', static: isStatic = false }) {
  return (
    <span className={`fill-word ${bronze ? 'fill-word--bronze' : ''} ${className}`} data-fill={isStatic ? undefined : ''}>
      <span className={bronze ? 'outline-text-bronze' : 'outline-text'}>{children}</span>
      <span className="fill-word__fill" aria-hidden="true">{children}</span>
    </span>
  )
}
