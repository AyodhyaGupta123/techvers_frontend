export default function Preloader({ exiting, onExit }) {
  return (
    <div
      className={`brand-preloader${exiting ? " brand-preloader--exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading TechVers"
      onAnimationEnd={exiting ? onExit : undefined}
    >
      <div className="brand-preloader__glow" aria-hidden="true" />
      <div className="brand-preloader__content">
        <div className="brand-preloader__mark">
          <span className="brand-preloader__orbit" aria-hidden="true" />
          <span className="brand-preloader__orbit brand-preloader__orbit--inner" aria-hidden="true" />
          <img src="/favicon.png" alt="" className="brand-preloader__icon" />
        </div>
        <p className="brand-preloader__name">Tech<span>Vers</span></p>
        <p className="brand-preloader__caption">Building what&apos;s next</p>
        <div className="brand-preloader__track" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
