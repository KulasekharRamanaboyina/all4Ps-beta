import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Robotics Marketing Agency for B2B & Industrial Automation",

  description:
    "B2B marketing for robotics and industrial automation companies. all4Ps helps clarify positioning, build visibility and generate qualified demand.",

  alternates: {
    canonical:
      "https://www.all4ps.co/industries/robotics-marketing-agency",
  },

  openGraph: {
    title: "Robotics Marketing Agency for B2B & Industrial Automation | all4Ps",

    description:
      "B2B marketing for robotics and industrial automation companies. all4Ps helps clarify positioning, build visibility and generate qualified demand.",

    url: "https://www.all4ps.co/industries/robotics-marketing-agency",

    siteName: "all4Ps",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Robotics Marketing Agency for B2B & Industrial Automation | all4Ps",
    description:
      "B2B marketing for robotics and industrial automation companies. all4Ps helps clarify positioning, build visibility and generate qualified demand.",
  },
};

export default function RoboticsMarketingAgencyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
