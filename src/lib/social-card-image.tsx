import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { SocialCardSpec } from "@/lib/social-card";
import { SOCIAL_IMAGE_HEIGHT, SOCIAL_IMAGE_WIDTH } from "@/lib/social-image";

/**
 * Renders a branded 1200×630 card. Deterministic: same spec → same pixels, so
 * the output is safe to cache at build time.
 */

const FONT_DIR = join(process.cwd(), "src/fonts/social-cards");
const LOGO_PATH = join(process.cwd(), "public/images/akomapa-logo-dark.png");

const palette = {
  teal: "#0F4C5C",
  cream: "#FCFAEF",
  gold: "#F5C94D",
};

let logoPromise: Promise<string> | null = null;

function loadLogo() {
  logoPromise ??= readFile(LOGO_PATH).then(
    (data) => `data:image/png;base64,${data.toString("base64")}`,
  );
  return logoPromise;
}

let fontsPromise: Promise<
  { name: string; data: Buffer; weight: 400 | 500 | 600; style: "normal" }[]
> | null = null;

function loadFonts() {
  fontsPromise ??= Promise.all([
    readFile(join(FONT_DIR, "BricolageGrotesque-Medium.ttf")).then((data) => ({
      name: "Bricolage Grotesque",
      data,
      weight: 500 as const,
      style: "normal" as const,
    })),
    readFile(join(FONT_DIR, "PlusJakartaSans-Regular.ttf")).then((data) => ({
      name: "Plus Jakarta Sans",
      data,
      weight: 400 as const,
      style: "normal" as const,
    })),
    readFile(join(FONT_DIR, "PlusJakartaSans-SemiBold.ttf")).then((data) => ({
      name: "Plus Jakarta Sans",
      data,
      weight: 600 as const,
      style: "normal" as const,
    })),
  ]);
  return fontsPromise;
}

function clamp(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).trimEnd()}…`;
}

// 720px square crops from the site's ImageKit /highlights collection.
const crops = new Set(["Akomapa-2", "Akomapa-10", "Akomapa-20", "Akomapa-40",
  "Akomapa-47", "Akomapa-61", "Akomapa-62", "Akomapa-68", "Akomapa-69",
  "Akomapa-73", "ucc", "ug"]);

function photoFor(spec: SocialCardSpec) {
  const crop = spec.photo?.match(/^\/highlights\/([a-zA-Z0-9-]+)\.jpg$/)?.[1];
  if (crop && crops.has(crop)) return crop;
  if (spec.kind === "research") return "Akomapa-61";
  if (spec.kind === "blog" || spec.key[1] === "contact") return "Akomapa-47";
  if (spec.key[1] === "about--team") return "Akomapa-69";
  if (spec.key[1]?.startsWith("programs")) return "Akomapa-73";
  return "Akomapa-10";
}

export async function renderSocialCard(spec: SocialCardSpec) {
  const [fonts, logo, photo] = await Promise.all([
    loadFonts(),
    loadLogo(),
    readFile(join(process.cwd(), "src/assets/social", `${photoFor(spec)}.jpg`)),
  ]);
  const title = clamp(spec.headline ?? spec.title, 85);
  const isBrand = spec.kind === "default" || spec.key[1] === "home";
  const fontSize = isBrand ? 54 : title.length <= 26 ? 76 : title.length <= 44 ? 66 : title.length <= 60 ? 54 : 46;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: palette.teal, color: palette.cream, fontFamily: "Plus Jakarta Sans" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 620, padding: "54px 50px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse embeds local bytes. */}
          <img src={logo} alt="" width={260} height={52} />
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize, lineHeight: 1.05, letterSpacing: "-0.035em", textWrap: "balance" }}>
            {isBrand ? title.split(/(?<=\.) /).map((line) => <span key={line}>{line}</span>) : title}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 23, fontWeight: 600, color: palette.gold }}>
            <div style={{ width: 64, height: 4, background: palette.gold }} />
            akomapa.org
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse embeds local bytes. */}
        <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} alt="" width={580} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    { width: SOCIAL_IMAGE_WIDTH, height: SOCIAL_IMAGE_HEIGHT, fonts },
  );
}
