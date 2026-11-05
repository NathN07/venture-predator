/** Button label with Nova's text roll: the label slides up and a copy rolls in from below. */
export function BtnLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="btn-text-wrap">
      <span className="btn-text-default">{children}</span>
      <span className="btn-text-hover" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
