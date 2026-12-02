import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container as="section" className="py-24">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-950">
          Page Not Found
        </h1>
        <p className="text-base text-neutral-600">
          The page you are looking for could not be found.
        </p>
        <div>
          <Button href="/" variant="primary">
            Back to Home
          </Button>
        </div>
      </div>
    </Container>
  );
}
