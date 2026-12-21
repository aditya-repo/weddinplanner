import MuhuratYearComingSoon, {
  generateMuhuratYearComingSoonMetadata,
} from "@/ui/muhurat/muhurat-year-coming-soon";

export const metadata = generateMuhuratYearComingSoonMetadata("2027");

export default function Muhurat2027Page() {
  return <MuhuratYearComingSoon year="2027" />;
}
