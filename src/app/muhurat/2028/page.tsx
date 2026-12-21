import MuhuratYearComingSoon, {
  generateMuhuratYearComingSoonMetadata,
} from "@/ui/muhurat/muhurat-year-coming-soon";

export const metadata = generateMuhuratYearComingSoonMetadata("2028");

export default function Muhurat2028Page() {
  return <MuhuratYearComingSoon year="2028" />;
}
