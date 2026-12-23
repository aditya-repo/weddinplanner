import { faCloudDownload, faFileText } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "./_desktop_nav";
import DesktopCities from "./_desktop_cities";
import BlogMegamenu from "./blog-megamenu";
import WeddingCultureMegamenu from "./wedding-culture-megamenu";
import MuhuratCalendarMegamenu from "./muhurat-calendar-megamenu";
import RealWeddingsMegamenu from "./real-weddings-megamenu";
import ShoppingGuideMegamenu from "./shopping-guide-megamenu";
import EInvitesMegamenu from "./e-invites-megamenu";
import BrandMark from "@/ui/brand-mark";
import HeaderBrandText from "./header-brand-text";

const DesktopView: React.FC = () => {
  return (
    <div className="relative">
      <div className="w-full flex items-center bg-main-darker justify-between py-1.5 px-10">
        <div className="flex items-center gap-8">
          <p className="text-sm text-white">
            India&apos;s Favourite Wedding Planning Platform
          </p>
          <DesktopCities />
        </div>
        <div className="flex gap-4">
          <div className="flex text-white items-center gap-2 text-sm">
            <FontAwesomeIcon icon={faFileText} className="h-4" />
            <h4>Write a Review</h4>
          </div>
          <div className="flex text-white items-center gap-2 text-sm">
            <FontAwesomeIcon icon={faCloudDownload} className="h-4" />
            <h4>Download App</h4>
          </div>
        </div>
      </div>

      <div className="w-full bg-main-dark flex justify-between px-4 lg:px-10 gap-x-12 text-white h-[58px]">
        <div className="flex gap-4 xl:gap-10 relative">
          <BrandMark
            size={36}
            priority
            label={<HeaderBrandText />}
            textClassName="leading-none"
          />
          <Navbar
            blogMegamenu={<BlogMegamenu />}
            weddingCultureMegamenu={<WeddingCultureMegamenu />}
            muhuratCalendarMegamenu={<MuhuratCalendarMegamenu />}
            realWeddingsMegamenu={<RealWeddingsMegamenu />}
            shoppingGuideMegamenu={<ShoppingGuideMegamenu />}
            eInvitesMegamenu={<EInvitesMegamenu />}
          />
        </div>
      </div>
    </div>
  );
};

export default DesktopView;
