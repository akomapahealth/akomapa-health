import ClosingCall from "@/components/shared/ClosingCall";

export default function ImpactCTA() {
  return (
    <ClosingCall
      sectionId="impact-cta"
      id="impact-cta-heading"
      statement="Help us reach our 2028 goals."
      body="Every partnership, gift and student leader moves us closer to healthier communities."
      actions={[
        { label: "Get Involved", href: "/get-involved" },
        { label: "Donate", href: "/donate" },
      ]}
    />
  );
}
