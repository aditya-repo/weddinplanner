import DesktopView from "./desktop";
import MobileView from "./mobile";
import { getWeddingCultureMenu } from "@/lib/wedding-culture";

/**
 * Both headers are rendered and CSS shows one per screen width (md = 768px).
 * The page HTML is then the same for every visitor, so it can be cached
 * (ISR and Cloudflare) instead of being rendered per request from the user agent.
 */
const Navigation: React.FC = async () => {
  const cultureMenu = await getWeddingCultureMenu();
  return (
    <>
      <div className="hidden md:block">
        <DesktopView />
      </div>
      <div className="md:hidden">
        <MobileView cultureMenu={cultureMenu} />
      </div>
    </>
  );
};

export default Navigation;
