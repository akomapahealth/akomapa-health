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
      className="border border-night/12 bg-white px-5 py-6 dark:border-paper/15 dark:bg-night sm:px-8 sm:py-8 lg:px-10"
      data-testid="ghana-mobile-money"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-subheading text-sm font-semibold tracking-normal text-teal-strong dark:text-teal-light">
              Ghana giving
            </p>
            <h4
              id={`ghana-mobile-money-${journey}`}
              className="mt-3 font-heading text-2xl font-medium text-night dark:text-paper sm:text-3xl"
            >
              Donate with {method.label}
            </h4>
            <p className="mt-3 text-sm leading-6 text-ink/80 dark:text-mist/80 sm:text-base">
              {method.description} {method.instructions}
            </p>
          </div>
          <span className="inline-flex w-fit items-center border border-gold/45 bg-gold-light/16 px-3 py-2 font-subheading text-sm font-semibold tracking-normal text-[#8A6508] dark:text-gold-light">
            Available now
          </span>
        </div>

        <dl className="mt-7 grid gap-px overflow-hidden border border-night/12 bg-night/12 dark:border-paper/15 dark:bg-paper/15 sm:grid-cols-3">
          <div className="bg-paper px-4 py-4 dark:bg-night-deep sm:px-5">
            <dt className="text-xs font-medium uppercase tracking-wide text-ink/65 dark:text-mist/65">
              Account name
            </dt>
            <dd className="mt-2 font-semibold text-night dark:text-paper">
              {method.accountName}
            </dd>
          </div>
          <div className="bg-paper px-4 py-4 dark:bg-night-deep sm:px-5">
            <dt className="text-xs font-medium uppercase tracking-wide text-ink/65 dark:text-mist/65">
              Network
            </dt>
            <dd className="mt-2 font-semibold text-night dark:text-paper">
              {method.network}
            </dd>
          </div>
          <div className="bg-paper px-4 py-4 dark:bg-night-deep sm:px-5">
            <dt className="text-xs font-medium uppercase tracking-wide text-ink/65 dark:text-mist/65">
              Mobile Money number
            </dt>
            <dd className="mt-2 text-lg font-bold tabular-nums text-night dark:text-paper">
              {method.phone}
            </dd>
          </div>
        </dl>

        <div className="mt-6 border border-gold/35 bg-gold-light/10 px-4 py-4 sm:px-5">
          <p className="font-semibold leading-6 text-night dark:text-paper">
            {method.verificationNote}
          </p>
          <p className="mt-2 text-sm leading-6 text-ink/75 dark:text-mist/75">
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
