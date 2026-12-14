import { ghanaMobileMoneyDonation } from "@/config/donation-provider";

type GhanaMobileMoneyProps = {
  journey: "partner" | "oneTime";
};

export default function GhanaMobileMoney({
  journey,
}: GhanaMobileMoneyProps) {
  const method = ghanaMobileMoneyDonation;

  return (
    <section
      aria-labelledby={`ghana-mobile-money-${journey}`}
      data-testid="ghana-mobile-money"
      className="grid gap-10 lg:grid-cols-12 lg:gap-16"
    >
      <div className="lg:col-span-5">
        <h2
          id={`ghana-mobile-money-${journey}`}
          className="font-heading text-title font-medium"
        >
          Donate with {method.label}
        </h2>
        <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-fg-muted md:text-lg">
          {method.description} {method.instructions}
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1 text-sm font-medium text-gold-deep dark:text-gold-light">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-current"
          />
          Available now
        </p>
      </div>

      <div className="lg:col-span-7">
        <dl className="divide-y divide-hairline border-y border-hairline">
          <div className="grid grid-cols-[minmax(0,10rem)_1fr] items-baseline gap-4 py-4">
            <dt className="text-sm text-fg-muted">Account name</dt>
            <dd className="font-medium">{method.accountName}</dd>
          </div>
          <div className="grid grid-cols-[minmax(0,10rem)_1fr] items-baseline gap-4 py-4">
            <dt className="text-sm text-fg-muted">Network</dt>
            <dd className="font-medium">{method.network}</dd>
          </div>
          <div className="grid grid-cols-[minmax(0,10rem)_1fr] items-baseline gap-4 py-4">
            <dt className="text-sm text-fg-muted">Mobile Money number</dt>
            <dd className="font-heading text-2xl font-medium tabular-nums tracking-wide">
              {method.phone}
            </dd>
          </div>
        </dl>

        <div className="mt-6 rounded-xl border border-gold-deep/30 bg-gold-light/10 px-5 py-4">
          <p className="font-medium leading-6">{method.verificationNote}</p>
          <p className="mt-2 text-sm leading-6 text-fg-muted">
            {journey === "partner"
              ? "This is a manual transfer and does not create an automatic monthly plan. Repeat the transfer each month if you want to give monthly."
              : "This is a manual one-time transfer."}{" "}
            MTN transfers are not confirmed by this website and do not trigger
            Givebutter receipts or automatic thank-you emails.
          </p>
        </div>
      </div>
    </section>
  );
}
