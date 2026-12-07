import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://sarmadhussain.dev" },
  title: "Sarmad Hussain | Full-stack Software & AI Engineering",
  description: "Software engineer with 6+ years across enterprise systems, full-stack products, AI workflows, startup development, and technical consulting.",
};

import { DesktopShell } from "@/components/desktop/desktop-shell";

export default function HomePage() {
  return <DesktopShell />;
}
