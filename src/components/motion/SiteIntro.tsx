/**
 * First-visit intro: CSS-only, so it finishes without JavaScript and never blocks input
 * (pointer-events: none). The inline script in the root layout marks <html data-intro-seen>
 * for the rest of the session, which removes it. Reduced motion never shows it.
 */
export default function SiteIntro() {
  return (
    <div className="site-intro" aria-hidden="true">
      <div className="site-intro-mark">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, must paint before hydration */}
        <img src="/images/akomapa-logo-dark.png" alt="" width={2000} height={400} />
        <svg viewBox="0 0 420 60" preserveAspectRatio="none">
          <path
            pathLength="1"
            d="M0 32H150Q160 32 165 25T182 32H192L198 43L208 6L216 56L226 32H420"
          />
        </svg>
      </div>
    </div>
  );
}

/** Runs before first paint: the intro plays once per browser session. */
export const SITE_INTRO_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem("ak-intro"))d.setAttribute("data-intro-seen","");else sessionStorage.setItem("ak-intro","1")}catch(e){}`;
