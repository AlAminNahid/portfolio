import Container from "@/components/ui/Container";
import { SITE_NAME } from "@/constants/site";

export default function Footer() {
  return (
    <footer className="pt-7 pb-10 text-sm text-fg-muted">
      <Container className="flex flex-wrap justify-between gap-3">
        <p>
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
        <p>Dhaka, Bangladesh</p>
      </Container>
    </footer>
  );
}
