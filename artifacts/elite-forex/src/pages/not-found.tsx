import { Button, Container, usePageTitle } from "@/components/site/ui";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <Container className="py-28 sm:py-40">
      <h1 className="max-w-[14ch] text-5xl font-bold leading-[1.05] sm:text-7xl">This page isn't here</h1>
      <p className="mt-6 text-lg text-soft">The link may be old or mistyped.</p>
      <Button href="/" icon="arrow" className="mt-8">Go to the home page</Button>
    </Container>
  );
}
