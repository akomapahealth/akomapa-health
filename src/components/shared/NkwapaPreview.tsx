import Image from "next/image";

export const screens = [
  {
    label: "Manager",
    file: "manager-dashboard-20261112.png",
    alt: "Nkwapa clinic dashboard showing check-ins and wait times in the demo clinic",
  },
  {
    label: "Station line",
    file: "station-line-20261111.png",
    alt: "Nkwapa demo station line showing where queues need attention",
  },
  {
    label: "Volunteer",
    file: "volunteer-stations-20261112.png",
    alt: "Nkwapa demo volunteer view showing the next person in the queue and other stations",
  },
];
export const phone = "/static/nkwapa/stations-phone-20261112.png";

export default function NkwapaPreview({
  screen = screens[0],
}: {
  screen?: (typeof screens)[number];
}) {
  return (
    <span className="nkwapa-stage">
      <span className="clinic-desktop">
        <Image
          key={screen.file}
          src={"/static/nkwapa/" + screen.file}
          alt={screen.alt}
          width={1920}
          height={1080}
          sizes="(min-width: 1024px) 800px, 77vw"
        />
      </span>
      <span className="clinic-phone">
        <Image
          src={phone}
          alt="Nkwapa demo on a phone at the blood pressure station"
          width={640}
          height={1381}
          sizes="(min-width: 1024px) 210px, 20vw"
        />
      </span>
    </span>
  );
}
