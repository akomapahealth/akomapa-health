import PageIntro, { IntroFacts } from "@/components/shared/PageIntro";

type BlogHeroProps = {
  postCount: number;
};

export function BlogHero({ postCount }: BlogHeroProps) {
  return (
    <PageIntro
      id="thought-leadership-heading"
      title="Thought Leadership"
      lead={
        <p>
          Student essays, faculty reflections and community voices on ethical
          global health and the future of care.
        </p>
      }
      footer={
        <IntroFacts
          items={[{ value: postCount, label: `${postCount === 1 ? "Perspective" : "Perspectives"} from across the Akomapa network` }]}
        />
      }
    />
  );
}
