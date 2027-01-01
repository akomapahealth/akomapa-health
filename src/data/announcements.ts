import {
  IMMERSION_APPLICATION_FORM_URL,
  IMMERSION_INFO_SESSION_FORM_URL,
  NKWAPA_URL,
  UG_TRAINING_FORM_URL,
} from "@/config/links";
import type {
  AnnouncementCampaign,
  DatedAnnouncement,
} from "@/lib/types";
import { formatDate } from "@/lib/utils";

export const ANNOUNCEMENT_LIFETIME_DAYS = 14;
const ANNOUNCEMENT_LIFETIME_MS =
  ANNOUNCEMENT_LIFETIME_DAYS * 24 * 60 * 60 * 1000;

export const announcementCampaign: AnnouncementCampaign = {
  version: "2026-12-rebrand-launch-v1",
  slides: [
    {
      id: "rebrand-launch",
      // The day the redesign goes live; the slide stays hidden until then and
      // shows for 14 days.
      publishedAt: "2027-01-01T00:00:00.000Z",
      tag: "New website",
      tagColor: "skobeloff",
      title: "Akomapa has a new look",
      description:
        "We’ve redesigned our website to show more clearly how community care, ethical leadership and research come together at Akomapa. Take a look around, meet our community health hubs and find where you fit in.",
      image: "/static/rebrand/new-look.webp",
      ctaText: "Take a look",
      ctaLink: "/",
      isExternal: false,
      secondaryCtaText: "Meet our hubs",
      secondaryCtaLink: "/community-hubs",
      secondaryCtaIsExternal: false,
      celebration: "confetti",
    },
    {
      id: "nkwapa-emr-launch",
      publishedAt: "2026-10-14T00:00:00.000Z",
      tag: "Now Live",
      tagColor: "skobeloff",
      title: "Nkwapa is live! Meet the future of community health records.",
      titleHighlights: ["Nkwapa is live!"],
      description:
        "The wait is over—Nkwapa Beta is now fully launched at nkwapa.app! Built by Akomapa for real-world care in resource-limited settings, Nkwapa brings offline-first digital records to the work of our clinics. This is a major milestone in building more resilient, community-centered care. Explore Nkwapa and see what’s possible.",
      image: "/static/nkwapa/volunteer-stations-20261112.png",
      imageFit: "contain",
      ctaText: "Explore Nkwapa",
      ctaLink: NKWAPA_URL,
      isExternal: true,
      celebration: "confetti",
    },
    {
      id: "plos-global-public-health-publication",
      publishedAt: "2026-10-16T00:00:00.000Z",
      tag: "Publication",
      tagColor: "amber",
      title: "Akomapa research published in PLOS Global Public Health",
      titleHighlights: ["PLOS Global Public Health"],
      description:
        "A proud milestone for Akomapa and student-led health research in Ghana: our study, “Exploring stakeholder support for student-run free clinics to address gaps in non-communicable disease care in Ghana,” is now published in PLOS Global Public Health. The paper explores stakeholder support for student-run free clinics as one response to gaps in non-communicable disease care. Read the open-access research and share the work.",
      image: "/static/plos-global-health.png",
      imageFit: "contain",
      ctaText: "Read the open-access paper",
      ctaLink:
        "https://journals.plos.org/globalpublichealth/article?id=10.1371/journal.pgph.0005092",
      isExternal: true,
      celebration: "confetti",
    },
    {
      id: "support-akomapa-care",
      publishedAt: "2026-10-14T00:00:00.000Z",
      tag: "With Gratitude",
      tagColor: "amber",
      title: "Thank you for walking alongside our communities",
      titleHighlights: ["walking alongside"],
      description:
        "From community screenings to tools like Nkwapa, everything we build is powered by people who believe good care should reach everyone. If our work speaks to you, a gift of any size helps student-led teams keep showing up for patients across Ghana. We’re so grateful you’re here.",
      image: "/highlights/Akomapa-73.jpg",
      ctaText: "Support our work",
      ctaLink: "/donate",
      isExternal: false,
    },
    {
      id: "global-health-immersion-applications",
      publishedAt: "2026-09-03T00:00:00.000Z",
      tag: "Applications Open",
      tagColor: "amber",
      title: "Global Health Immersion Program applications are open",
      titleHighlights: ["applications are open"],
      description:
        "Apply for Akomapa's two-week Global Health Immersion Program in Ghana, or RSVP for the upcoming information session to learn about the experience before submitting your application.",
      image: "/elimina-castle.webp",
      ctaText: "Apply Now",
      ctaLink: IMMERSION_APPLICATION_FORM_URL,
      isExternal: true,
      secondaryCtaText: "RSVP for the Info Session",
      secondaryCtaLink: IMMERSION_INFO_SESSION_FORM_URL,
      secondaryCtaIsExternal: true,
    },
    {
      id: "ug-hub-launch",
      publishedAt: "2026-08-12T00:00:00.000Z",
      tag: "Now Open",
      tagColor: "amber",
      title: "The wait is finally over!",
      titleHighlights: ["wait is finally over"],
      description:
        "Akomapa Health University of Ghana Community Health Hub is officially open and now accepting applications for the General Training Programme. Students from the University of Ghana across all campuses are invited to apply and be part of this impactful healthcare initiative. Ready to serve, learn, and make a difference?",
      image: "/highlights/ug.jpg",
      ctaText: "Apply now",
      ctaLink: UG_TRAINING_FORM_URL,
      isExternal: true,
    },
    {
      id: "yale-khanal-award",
      publishedAt: "2026-04-30T00:00:00.000Z",
      tag: "Award",
      tagColor: "amber",
      title: "Yale Global Health Yogesh Khanal Award",
      titleHighlights: ["Global Health", "Yogesh Khanal"],
      description:
        "Akomapa Health received the Yogesh Khanal Award to support the development of our Ethical Leadership Program, Akomapa Academy.",
      image: "/images/akomapa-yale.JPG",
      ctaText: "Explore the recognition",
      ctaLink: "https://medicine.yale.edu/news-article/global-health-and-equity-distinction-pathway-news-update-for-january-6-2025/",
      isExternal: true,
    },
    {
      id: "startup-yale-finalist",
      publishedAt: "2026-04-30T00:00:00.000Z",
      tag: "Recognition",
      tagColor: "amber",
      title: "Startup Yale Finalist powered by Tsai City",
      titleHighlights: ["Startup Yale", "Finalist", "Tsai City"],
      description:
        "We were selected as a finalist at Startup Yale, pitching our vision for scalable, student-powered healthcare delivery across West Africa.",
      image: "/images/partners/tsai-city.png",
      videoUrl: "https://www.youtube.com/watch?v=zg8LbyzqYt0",
      thumbnail: "/images/partners/tsai-city.png",
      ctaText: "Watch the Pitch",
      ctaLink: "https://ysph.yale.edu/future-of-health-innovation-hub/",
      isExternal: true,
    },
    {
      id: "ethical-leadership-launch",
      publishedAt: "2026-04-29T00:00:00.000Z",
      tag: "New Program",
      tagColor: "lapis",
      title: "Akomapa Ethical Leadership Program",
      titleHighlights: ["Ethical Leadership"],
      description:
        "Launching our flagship program to develop the next generation of ethical health leaders — combining clinical training with governance, equity, and community engagement.",
      image: "/highlights/Akomapa-68.jpg",
      ctaText: "Learn More",
      ctaLink: "/academy",
      isExternal: false,
    },
    {
      id: "mastercard-momentum",
      publishedAt: "2026-04-30T00:00:00.000Z",
      tag: "Recognition",
      tagColor: "amber",
      title: "African Impact Initiative - Momentum Track",
      titleHighlights: ["African Impact Initiative", "Momentum Track"],
      description:
        "Akomapa has been promoted to the momentum track in the African Impact Initiative, run by Africa Health Collaborative, for our innovative approach to scaling healthcare access across Ghana.",
      image: "/images/partners/AII-logo.png",
      ctaText: "Discover the initiative",
      ctaLink: "https://www.africanimpact.ca/our-initiatives",
      isExternal: true,
    },
    {
      id: "ucc-expansion",
      publishedAt: "2026-04-26T00:00:00.000Z",
      tag: "Growth",
      tagColor: "skobeloff",
      title: "UCC Expansion to 4 Communities",
      titleHighlights: ["UCC", "4 Communities"],
      description:
        "Our University of Cape Coast partnership has expanded to serve four surrounding communities with regular health screenings and education programs.",
      image: "/highlights/ucc.jpg",
      ctaText: "See Communities",
      ctaLink: "/community-hubs",
      isExternal: false,
    },
    {
      id: "yale-african-symposium",
      publishedAt: "2026-04-30T00:00:00.000Z",
      tag: "Partnership",
      tagColor: "lapis",
      title: "Yale African Innovation Symposium",
      titleHighlights: ["African Innovation", "Symposium"],
      description:
        "Akomapa is partnering with Yale for the African Innovation Symposium, bringing together health innovators from across the continent to share solutions.",
      image: "/images/akomapa-pitch-1.JPG",
      ctaText: "Learn More",
      ctaLink: "https://ventures.yale.edu/yale-innovation-summit-yale-ventures",
      isExternal: true,
    },
  ],
};

export function isAnnouncementActive(
  announcement: DatedAnnouncement,
  now: Date = new Date(),
): boolean {
  const publishedAt = Date.parse(announcement.publishedAt);
  const nowTime = now.getTime();

  if (!Number.isFinite(publishedAt) || !Number.isFinite(nowTime)) return false;

  return (
    publishedAt <= nowTime &&
    nowTime < publishedAt + ANNOUNCEMENT_LIFETIME_MS
  );
}

export function getActiveAnnouncementCampaign(
  now: Date = new Date(),
): AnnouncementCampaign {
  return {
    ...announcementCampaign,
    slides: announcementCampaign.slides.filter((slide) =>
      isAnnouncementActive(slide, now),
    ),
  };
}

export function formatAnnouncementDate(publishedAt: string): string {
  return Number.isFinite(Date.parse(publishedAt)) ? formatDate(publishedAt) : "";
}
