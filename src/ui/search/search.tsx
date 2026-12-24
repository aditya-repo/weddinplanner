"use client"

import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useEffect, useState } from "react";
import { comingSoonPath } from "@/lib/site-routes";

interface WeddingCategory {
    category: string;
    items: { title: string; link: string }[];
}

interface Props {
    filteredCategories: WeddingCategory[]
  }


  const weddingCategories = [
    {
        category: "Wedding Tools",
        items: [
            { title: "Wedding Date Finder", link: "/wedding-date-finder" },
            { title: "Muhurat Calendar", link: "/muhurat" },
            { title: "Kundli Matching", link: "/kundli-matching" },
            { title: "E-Invites", link: "/e-invites" },
            { title: "Shopping Guide", link: "/shopping-guide" },
            { title: "Wedding Culture", link: "/wedding-culture" }
        ]
    },
    {
        category: "Venues",
        items: [
            { title: "Banquet Halls", link: "/venues" },
            { title: "Marriage Garden / Lawns", link: "/venues" },
            { title: "Wedding Resorts", link: "/venues" },
            { title: "Small Function / Party Halls", link: "/venues" },
            { title: "Destination Wedding Venues", link: "/venues" },
            { title: "Kalyana Mandapams", link: "/venues" }
        ]
    },
    {
        category: "Services",
        items: [
            { title: "Photographers", link: "/vendor/photographers" },
            { title: "Pre Wedding Locations", link: comingSoonPath("/pre-wedding-shoot-locations") },
            { title: "Pre Wedding Photographers", link: "/vendor/photographers" },
            { title: "Bridal Makeup", link: "/vendor/bridal-makeup" },
            { title: "Family Makeup", link: "/vendor/bridal-makeup" },
            { title: "Mehendi Artist", link: "/vendor/mehandi" }
        ]
    },
    {
        category: "Vendors",
        items: [
            { title: "Food & Catering Services", link: "/vendor/food-catering" },
            { title: "Wedding Planners", link: "/vendor/planning-decors" },
            { title: "Decorators", link: "/vendor/planning-decors" },
            { title: "DJs", link: comingSoonPath("/djs") },
            { title: "Sangeet Choreographer", link: comingSoonPath("/sangeet-choreographer") },
            { title: "Wedding Entertainment", link: comingSoonPath("/wedding-entertainment") }
        ]
    }
];

const SearchVendor: React.FC = () => {
    const [isDropdownOpen, setDropdownOpen] = useState(false);
    const [searchedKeyword, setSearchedKeyword] = useState<string>("");   
    const [filteredCategories, setFilteredCategories] = useState<WeddingCategory[]>(weddingCategories);

    useEffect(() => {
        const search = () => {
            const filtered = weddingCategories.filter((category) => {
                const lowerCaseKeyword = searchedKeyword.trim().toLowerCase();
                return category.items.some((item) => item.title.toLowerCase().includes(lowerCaseKeyword));
            });
            setFilteredCategories(filtered);
        }
        search()
    }, [searchedKeyword])


    return (
        <div className="relative">
            <div className="flex w-full">
                <div className="bg-white pl-5 rounded-l-full items-center flex p-2  border-1 border-main-dark border-r-0">
                    <FontAwesomeIcon icon={faSearch} className="w-4 h-4 text-main-dark" />
                </div>
                <input
                    className="flex-grow md:w-[600px] h-11 rounded-r-full py-2 bg-white outline-0  text-gray-600  border-1 border-main-dark border-l-0"
                    type="text"
                    placeholder="Search tools and categories"
                    onFocus={() => setDropdownOpen(true)}
                    onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
                    onChange={(e) => setSearchedKeyword(e.target.value)}
                />
            </div>

            {isDropdownOpen && <SearchDropdown filteredCategories={filteredCategories} />}
        </div>
    );
};


const SearchDropdown: React.FC<Props> = ({filteredCategories}) => {

    if (filteredCategories.length === 0) {
        return (
            <div className="absolute w-full mt-[1px] z-100">
                <div className="bg-white text-dark text-sm text-gray-600 py-4 px-3 md:px-5 rounded-2xl shadow-2xl border-2 border-main-dark">
                    <p className="font-semibold text-main-darker text-center mb-1.5">No match. Try another word, such as muhurat or invites.</p>
                </div>
            </div>
        );
        
    }

    return (
        <div className="absolute w-full mt-[1px] z-100">
            <div className="bg-white text-dark text-xs md:text-sm text-gray-600 py-4 px-3 md:px-5 rounded-2xl shadow-2xl border-2 border-main-dark">
                <div className="grid grid-cols-2 md:grid-cols-4">
                    {filteredCategories.map((category, index) => (
                        <div key={index} className="mb-3">
                            <p className="font-semibold text-main-darker mb-1.5">{category.category}</p>
                            {category.items.map((item, index) => (
                                <Link key={index} href={item.link} className="hover:underline hover:text-main-dark">
                                    <p className="mb-2.5">{item.title}</p>
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SearchVendor