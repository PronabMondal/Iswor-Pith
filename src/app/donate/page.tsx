import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Donate",
};

export default function DonatePage() {
  return (
    <Container as="section" className="py-16">
      <SectionHeading title="Donate" />
    </Container>
  );
}
