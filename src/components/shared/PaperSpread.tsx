import Image from "next/image";
import { researchPapers } from "@/data/research-papers";

export default function PaperSpread() {
  return (
    <span className="paper-spread" aria-hidden="true">
      {researchPapers.slice(0, 2).map((paper) => (
        <span key={paper.slug}>
          <Image
            src={paper.image}
            fill
            alt=""
            sizes="(min-width: 1024px) 430px, 46vw"
            className="object-contain object-top"
          />
        </span>
      ))}
    </span>
  );
}
