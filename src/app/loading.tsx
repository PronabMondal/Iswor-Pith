import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container as="section" className="py-16">
      <p className="text-sm text-neutral-600">Loading...</p>
    </Container>
  );
}
