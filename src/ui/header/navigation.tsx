import { headers } from "next/headers";
import MobileDetect from "mobile-detect";
import DesktopView from "./desktop";
import MobileView from "./mobile";
import { getWeddingCultureMenu } from "@/lib/wedding-culture";

const getUserAgent = async (): Promise<string> => {
  const headerList = await headers();
  return headerList.get("user-agent") || "";
};

const Navigation: React.FC = async () => {
  const userAgent = await getUserAgent();
  const md = new MobileDetect(userAgent);
  const isMobile = !!md.mobile();
  if (!isMobile) return <DesktopView />;
  const cultureMenu = await getWeddingCultureMenu();
  return <MobileView cultureMenu={cultureMenu} />;
};

export default Navigation;
