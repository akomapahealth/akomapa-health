import sharp from "sharp";
import { notFound } from "next/navigation";
import { CARD_SUFFIX, listSocialCardKeys, socialCardFromKey } from "@/lib/social-card";
import { renderSocialCard } from "@/lib/social-card-image";

/**
 * Branded social cards at /og/<kind>/<id>-v2.jpg.
 *
 * Only keys returned by generateStaticParams exist: every card is rendered at
 * build time from route/content data, and anything else is a 404. No request
 * input ever reaches the renderer, so the route cannot be used to mint
 * arbitrary branded images.
 */

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listSocialCardKeys().map((key) => ({
    key: [...key.slice(0, -1), `${key[key.length - 1]}${CARD_SUFFIX}`],
  }));
}

function parseKey(segments: string[]) {
  if (segments.length === 0) return undefined;
  const last = segments[segments.length - 1];
  if (!last.endsWith(CARD_SUFFIX)) return undefined;
  return [...segments.slice(0, -1), last.slice(0, -CARD_SUFFIX.length)];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string[] }> },
) {
  const { key } = await params;
  const parsed = parseKey(key);
  const spec = parsed ? socialCardFromKey(parsed) : undefined;
  if (!spec) notFound();

  const image = await renderSocialCard(spec);
  // The uncompressed photo card is nearly 1 MB. Encode it once at build time.
  const jpeg = await sharp(await image.arrayBuffer())
    .jpeg({ quality: 86, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=0, s-maxage=86400, must-revalidate",
    },
  });
}
