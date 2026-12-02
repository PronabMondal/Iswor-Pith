import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Media & Darshan",
};

export default function MediaDarshanPage() {
  return (
    <Container as="section" className="py-16">
      <SectionHeading title="Media & Darshan" />
    </Container>
  );
}
