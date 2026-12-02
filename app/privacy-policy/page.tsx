import type { Metadata } from "next";
import { PrivacyContent } from "@/components/legal/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Wisdomly Privacy Policy covering our offline-first Android app and static informational website.",
  alternates: {
    canonical: "https://www.wisdomly.top/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyContent />;
}
