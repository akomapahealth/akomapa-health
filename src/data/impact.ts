import type {
  FutureVisionTarget,
  ImpactCategory,
  MapLocation,
} from "@/lib/types";

/*
 * Sources: hub counts are derived from `mapLocations`, which a test keeps in
 * step with each hub's status in `communityHubs`. The other figures are entered
 * by hand.
 *
 * Last verified with the team: 2026-12-24 (#356), for countries, communities
 * reached, Academy graduates, student leaders and faculty mentors.
 */

export const mapLocations: MapLocation[] = [
  {
    id: "ucc-hub",
    name: "Akomapa–UCC Community Health Hub",
    coordinates: { lat: 5.1036, lng: -1.2825 },
    type: "active-hub",
    description:
      "An active community health and leadership hub serving Abeadze Dominase and Abura in Ghana's Central Region.",
    href: "/community-hubs/ucc",
  },
  {
    id: "ug-hub",
    name: "Akomapa–UG Community Health Hub",
    coordinates: { lat: 5.6505, lng: -0.1862 },
    type: "active-hub",
    description:
      "An active community health and interprofessional learning hub at the University of Ghana, now open and accepting General Training Programme applications.",
    href: "/community-hubs/ug",
  },
  {
    id: "nhp-yale-hub",
    name: "Akomapa–NHP Yale Community Health Hub",
    coordinates: { lat: 41.3083, lng: -72.9279 },
    type: "planned-hub",
    description:
      "A projected New Haven hub that will use trusted barbershops and salons for community-based screening and health education. It is not open yet.",
    href: "/community-hubs/nhp",
  },
  {
    id: "knust-hub",
    name: "Kwame Nkrumah University of Science and Technology",
    coordinates: { lat: 6.6786, lng: -1.5711 },
    type: "planned-hub",
    description:
      "A projected community health hub in Kumasi, in Ghana's Ashanti Region. It is not open yet.",
  },
  {
    id: "uhas-hub",
    name: "University of Health and Allied Sciences",
    coordinates: { lat: 6.6033, lng: 0.4759 },
    type: "planned-hub",
    description:
      "A projected community health hub in Ho, in Ghana's Volta Region. It is not open yet.",
  },
  {
    id: "ucla-partner",
    name: "UCLA — Partner Institution",
    coordinates: { lat: 34.0689, lng: -118.4452 },
    type: "partner",
    description:
      "A university partner supporting research, mentorship, and the exchange of ethical global health leadership.",
  },
];

const countLocations = (type: MapLocation["type"]) =>
  mapLocations.filter((location) => location.type === type).length;

/** Every public hub count reads from here, so it always matches the map. */
export const connectedHubCount = countLocations("active-hub");
export const projectedHubCount = countLocations("planned-hub");

export const healthImpact: ImpactCategory = {
  id: "health-impact",
  title: "Health Impact",
  metrics: [
    {
      id: "communities-reached",
      label: "Communities Reached",
      currentValue: "6+",
      futureValue: "50+",
      futureYear: 2028,
      icon: "MapPinned",
    },
    {
      id: "community-members-screened",
      label: "Community Members Screened",
      currentValue: "3,000+",
      futureValue: "150,000+",
      futureYear: 2028,
      icon: "HeartPulse",
    },
    // Aligned to the homepage figures (canonical, 2026-12-12).
    {
      id: "people-identified",
      label: "People Identified with Undetected or Untreated Hypertension and Diabetes",
      currentValue: "600+",
      icon: "Stethoscope",
    },
    {
      id: "connected-to-care",
      label: "Patients Connected to Ongoing Primary Care",
      currentValue: "75%+",
      icon: "Hospital",
    },
    {
      id: "followed-up",
      label: "Patients Followed Through Outreach and Home Visits",
      currentValue: "80%+",
      icon: "Repeat",
    },
    {
      id: "health-education-sessions",
      label: "Health Education Sessions",
      currentValue: "50+",
      futureValue: "500+",
      futureYear: 2028,
      icon: "Presentation",
    },
  ],
};

export const leadershipImpact: ImpactCategory = {
  id: "leadership-impact",
  title: "Leadership Impact",
  metrics: [
    {
      id: "student-leaders-trained",
      label: "Student Leaders Trained",
      currentValue: "300+",
      futureValue: "3,000+",
      futureYear: 2028,
      icon: "GraduationCap",
    },
    {
      id: "faculty-mentors-engaged",
      label: "Faculty Mentors Engaged",
      currentValue: "10+",
      futureValue: "100+",
      futureYear: 2028,
      icon: "UserRoundCheck",
    },
    {
      id: "academy-graduates",
      label: "Academy Graduates",
      currentValue: "50+",
      futureValue: "500+",
      futureYear: 2028,
      icon: "Award",
    },
    {
      id: "research-scholars-supported",
      label: "Research Scholars Supported",
      currentValue: "5+",
      futureValue: "50+",
      futureYear: 2028,
      icon: "Microscope",
    },
    {
      id: "countries-connected",
      label: "Countries Connected",
      currentValue: "2",
      futureValue: "10+",
      futureYear: 2028,
      icon: "Globe",
    },
  ],
};

export const impactCategories: ImpactCategory[] = [
  healthImpact,
  leadershipImpact,
];

/**
 * Aspirational 2028 targets shown on the Impact page's "By 2028" vision
 * section. Each target pairs a present-day baseline with the future goal to
 * communicate Akomapa's growth trajectory.
 */
export const futureVision: FutureVisionTarget[] = [
  {
    id: "community-members-served",
    label: "Community Members Served",
    value: "150,000+",
    currentValue: "3,000+",
    icon: "HeartPulse",
  },
  {
    id: "connected-hubs",
    label: "Connected Hubs",
    value: "30+",
    currentValue: String(connectedHubCount),
    projectedValue: String(projectedHubCount),
    icon: "Network",
  },
  {
    id: "student-leaders-trained",
    label: "Student Leaders Trained",
    value: "3,000+",
    currentValue: "300+",
    icon: "GraduationCap",
  },
  {
    id: "countries-collaborating",
    label: "Countries Collaborating",
    value: "10+",
    currentValue: "2",
    icon: "Globe",
  },
  {
    id: "institutional-partners",
    label: "Institutional Partners",
    value: "30+",
    currentValue: "5+",
    icon: "Handshake",
  },
];
