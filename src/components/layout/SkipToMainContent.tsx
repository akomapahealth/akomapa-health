const skipLinkClassName =
  "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-teal focus:px-4 focus:py-2 focus:font-subheading focus:font-medium focus:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus:bg-gold dark:focus:text-night dark:focus-visible:ring-gold-light dark:focus-visible:ring-offset-night-deep";

export default function SkipToMainContent() {
  return (
    <a href="#main-content" className={skipLinkClassName}>
      Skip to main content
    </a>
  );
}
