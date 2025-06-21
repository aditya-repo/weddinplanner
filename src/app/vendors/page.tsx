import VenueSearch from "@/ui/reusable/venue-search";
import Carousel from "@/ui/reusable/carousel";
import VendorCatalog from "@/ui/reusable/vendor-catalog";
import isMobileDevice from "@/util/isMobileScreen";
import Link from "next/link";
import PhotographerSearch from "@/ui/reusable/photographer-search";
import componentWrapper from "@/ui/hoc/carousel";

export interface ICompType {
    key: string;
    title: string;
    carousel: {
        desktop: number;
        mobile: number;
        initialSize: number;
    };
}

export interface IVenueData {
    name: string;
    location: string;
    priceRange: string;
    image: string;
    link: string;
}


export interface IPhotographerData {
    name: string;
    location: string;
    priceRange: string;
    image: string;
    link: string;
}

const choreographerData = [
    {
        name: "Dance Aura",
        location: "Rajouri Garden, New Delhi",
        priceRange: "8,000-15,000",
        image: "/vendor/dance.avif",
        link: "/choreographers/dance-aura"
    },
    {
        name: "Rhythm Moves",
        location: "Saket, New Delhi",
        priceRange: "10,000-18,000",
        image: "/vendor/dance.avif",
        link: "/choreographers/rhythm-moves"
    },
    {
        name: "Step Nation",
        location: "Lajpat Nagar, Delhi",
        priceRange: "12,000-20,000",
        image: "/vendor/dance.avif",
        link: "/choreographers/step-nation"
    },
    {
        name: "Groove Studio",
        location: "Connaught Place, Delhi",
        priceRange: "9,000-16,000",
        image: "/vendor/dance.avif",
        link: "/choreographers/groove-studio"
    },
    {
        name: "BeatBreakers",
        location: "Karol Bagh, New Delhi",
        priceRange: "11,000-22,000",
        image: "/vendor/dance.avif",
        link: "/choreographers/beatbreakers"
    }
];

const venueData = [
    {
        name: "Govind Garden",
        location: "Patliputra Colony, New Delhi",
        priceRange: "10,000-20,000",
        image: "/vendor/venues.avif",
        link: "/venues/govind-garden"
    },
    {
        name: "Royal Palace Banquet",
        location: "Lajpat Nagar, New Delhi",
        priceRange: "15,000-25,000",
        image: "/vendor/venues.avif",
        link: "/venues/royal-palace"
    },
    {
        name: "The Wedding Lounge",
        location: "Rajouri Garden, Delhi",
        priceRange: "12,000-22,000",
        image: "/vendor/venues.avif",
        link: "/venues/wedding-lounge"
    },
    {
        name: "Paradise Hall",
        location: "Connaught Place, Delhi",
        priceRange: "18,000-28,000",
        image: "/vendor/venues.avif",
        link: "/venues/paradise-hall"
    },
    {
        name: "Heaven Banquet",
        location: "Karol Bagh, New Delhi",
        priceRange: "9,000-19,000",
        image: "/vendor/venues.avif",
        link: "/venues/heaven-banquet"
    }
];
const photographerData = [
    {
        name: "Lens Craft Studios",
        location: "Patliputra Colony, New Delhi",
        priceRange: "10,000-20,000",
        image: "/vendor/pre-wedding.avif",
        link: "/photographers/lens-craft"
    },
    {
        name: "Pixel Shots",
        location: "Connaught Place, Delhi",
        priceRange: "15,000-30,000",
        image: "/vendor/pre-wedding.avif",
        link: "/photographers/pixel-shots"
    },
    {
        name: "Candid Moments",
        location: "Rajouri Garden, Delhi",
        priceRange: "12,000-22,000",
        image: "/vendor/pre-wedding.avif",
        link: "/photographers/candid-moments"
    },
    {
        name: "Wedding Vibes",
        location: "Lajpat Nagar, New Delhi",
        priceRange: "8,000-18,000",
        image: "/vendor/pre-wedding.avif",
        link: "/photographers/wedding-vibes"
    },
    {
        name: "Shutter Frame",
        location: "Karol Bagh, New Delhi",
        priceRange: "20,000-35,000",
        image: "/vendor/pre-wedding.avif",
        link: "/photographers/shutter-frame"
    }
];
const makeupArtistData = [
    {
        name: "Blush & Brush",
        location: "South Extension, New Delhi",
        priceRange: "12,000-25,000",
        image: "/vendor/makeup.avif",
        link: "/makeup/blush-brush"
    },
    {
        name: "GlamUp Studio",
        location: "Lajpat Nagar, New Delhi",
        priceRange: "10,000-20,000",
        image: "/vendor/makeup.avif",
        link: "/makeup/glamup-studio"
    },
    {
        name: "Makeover Magic",
        location: "Rajouri Garden, Delhi",
        priceRange: "15,000-30,000",
        image: "/vendor/makeup.avif",
        link: "/makeup/makeover-magic"
    },
    {
        name: "Radiance Touch",
        location: "Karol Bagh, New Delhi",
        priceRange: "9,000-18,000",
        image: "/vendor/makeup.avif",
        link: "/makeup/radiance-touch"
    },
    {
        name: "Bridal Glow Studio",
        location: "Connaught Place, Delhi",
        priceRange: "14,000-28,000",
        image: "/vendor/makeup.avif",
        link: "/makeup/bridal-glow-studio"
    }
];


const VenueSearchWrapper = componentWrapper(VenueSearch)
const PhotographerSearchWrapper = componentWrapper(PhotographerSearch)

const VendorPage: React.FC = async () => {


    const isMobile = await isMobileDevice();
    const venuecount = isMobile ? 1.8 : 3.6
    const photosearch = isMobile ? 2.18 : 4.6

    const compType: ICompType[] = [
        {
            key: "photographer",
            title: "Top Pre Wedding Photographers",
            carousel: {
                desktop: 4.3,
                mobile: 2.18,
                initialSize: photosearch
            }
        },
        {
            key: "makeup",
            title: "Wedding Makeup Artists",
            carousel: {
                desktop: 3.6,
                mobile: 1.8,
                initialSize: venuecount
            }
        },
        {
            key: "choreographer",
            title: "Trending Wedding Choreographers",
            carousel: {
                desktop: 4.3,
                mobile: 2.18,
                initialSize: photosearch
            }
        },
        {
            key: "venue",
            title: "Venues Near You",
            carousel: {
                desktop: 3.6,
                mobile: 1.8,
                initialSize: venuecount
            }
        },
    ]

    return (
        <div className="pb-10">
            <div className="mx-auto max-w-[1300px]">
                <div className="md:px-1">
                    <div className="header px-4">
                        <div className="text-gray-400  text-xs md:text-sm flex gap-2 pb-3 pt-5">
                            <p><Link href={'/'} className="hover:text-main-dark">Home </Link></p><span>{">"}</span>
                            <p><Link href={'/vendors'} className="hover:text-main-dark">Vendors </Link></p>
                        </div>
                    </div>

                    <div className="px-4 mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-lg text-main-dark font-semibold">Popular Searches</h4>
                        </div>
                        <VendorCatalog />
                    </div>

                    <PhotographerSearchWrapper photographers={photographerData} componentInfo={compType[0]} />

                    <VenueSearchWrapper vendors={makeupArtistData} componentInfo={compType[1]} />

                    <PhotographerSearchWrapper photographers={choreographerData} componentInfo={compType[2]} />

                    <VenueSearchWrapper vendors={venueData} componentInfo={compType[3]} />

                </div>
            </div>
        </div>
    );
};

export default VendorPage;
