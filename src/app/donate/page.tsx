import type { Metadata } from "next";
import { LocalizedSubpage } from "@/components/layout/LocalizedSubpage";

export const metadata: Metadata = {
  title: "Donate",
};

export default function DonatePage() {
  return <LocalizedSubpage titleKey="donateTitle" />;
}
