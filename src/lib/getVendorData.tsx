const venueData = [
    {
        category: "venues",
        rating: 4.8,
        name: "Royal Orchid Palace",
        location: "South Delhi, New Delhi",
        venueType: "Banquet Hall",
        vegPrice: "₹1,200",
        nonVegPrice: "₹1,500",
        description: "An elegant banquet hall ideal for grand wedding celebrations.",
        image: "/vendor/venues.avif",
        imageAlt: "Royal Orchid Palace exterior"
    },
    {
        category: "venues",
        rating: 4.5,
        name: "The Emerald Garden",
        location: "Gurgaon, Haryana",
        venueType: "Lawn + Hall",
        vegPrice: "₹1,000",
        nonVegPrice: "₹1,300",
        description: "A spacious outdoor garden with a beautiful covered hall for ceremonies.",
        image: "/vendor/venues.avif",
        imageAlt: "Lawn view of The Emerald Garden"
    },
    {
        category: "venues",
        rating: 4.2,
        name: "Moonlight Pavilion",
        location: "Noida Sector 62",
        venueType: "Resort",
        vegPrice: "₹1,400",
        nonVegPrice: "₹1,700",
        description: "Luxurious resort-style venue with overnight stay options for guests.",
        image: "/vendor/venues.avif",
        imageAlt: "Moonlight Pavilion entrance"
    },
    {
        category: "venues",
        rating: 4.7,
        name: "The Grand Lotus",
        location: "Rajouri Garden, Delhi",
        venueType: "Banquet Hall",
        vegPrice: "₹1,250",
        nonVegPrice: "₹1,600",
        description: "Stylish banquet hall with premium decor and full-service catering.",
        image: "/vendor/venues.avif",
        imageAlt: "Grand Lotus decorated hall"
    },
    {
        category: "venues",
        rating: 4.9,
        name: "Green Bliss Farms",
        location: "Chattarpur, Delhi",
        venueType: "Farmhouse",
        vegPrice: "₹1,300",
        nonVegPrice: "₹1,800",
        description: "Serene open-air venue surrounded by lush greenery and rustic charm.",
        image: "/vendor/venues.avif",
        imageAlt: "Green Bliss farmhouse venue"
    },
    {
        category: "venues",
        rating: 3.9,
        name: "Urban Banquets",
        location: "Punjabi Bagh, Delhi",
        venueType: "Banquet Hall",
        vegPrice: "₹1,100",
        nonVegPrice: "₹1,400",
        description: "Conveniently located banquet hall for medium-sized weddings and parties.",
        image: "/vendor/venues.avif",
        imageAlt: "Urban Banquets indoor stage"
    },
    {
        category: "venues",
        rating: 4.0,
        name: "Heritage Haveli",
        location: "Civil Lines, Delhi",
        venueType: "Heritage Property",
        vegPrice: "₹1,600",
        nonVegPrice: "₹1,900",
        description: "A royal-themed heritage venue offering a majestic wedding backdrop.",
        image: "/vendor/venues.avif",
        imageAlt: "Courtyard at Heritage Haveli"
    },
    {
        category: "venues",
        rating: 4.3,
        name: "Vibe Vista",
        location: "Dwarka, Delhi",
        venueType: "Banquet + Rooftop",
        vegPrice: "₹950",
        nonVegPrice: "₹1,200",
        description: "Modern banquet with a rooftop terrace, perfect for intimate events.",
        image: "/vendor/venues.avif",
        imageAlt: "Rooftop of Vibe Vista"
    },
    {
        category: "venues",
        rating: 4.6,
        name: "Silver Spoon Retreat",
        location: "Faridabad, Haryana",
        venueType: "Resort",
        vegPrice: "₹1,100",
        nonVegPrice: "₹1,450",
        description: "Charming resort venue surrounded by greenery, great for day weddings.",
        image: "/vendor/venues.avif",
        imageAlt: "Green garden at Silver Spoon Retreat"
    }
];
export interface IVendorData {
    category: 'photographer' | 'planning-decors' | 'bridal-makeup' | 'food-catering' | 'mehandi';
    name: string;
    location: string;
    venueType: string;
    vegPrice: string;
    nonVegPrice: string;
    description: string;
    image: string;
    imageAlt: string;
    rating: number;
  }
  
const vendorData: IVendorData[] = [
    // Photographers
    {
      category: "photographer",
      name: "Lens & Lights",
      location: "South Delhi",
      venueType: "Studio",
      vegPrice: "₹5,000",
      nonVegPrice: "₹6,000",
      description: "Capturing timeless wedding moments with style.",
      image: "/searched/photography.webp",
      imageAlt: "Lens & Lights Studio",
      rating: 4.8,
    },
    {
      category: "photographer",
      name: "The Wedding Clicks",
      location: "Gurgaon",
      venueType: "Freelance",
      vegPrice: "₹7,000",
      nonVegPrice: "₹8,000",
      description: "Creative wedding shoots and cinematic edits.",
      image: "/searched/photography.webp",
      imageAlt: "Photographer capturing bride",
      rating: 4.5,
    },
    {
      category: "photographer",
      name: "Picture Perfect Studio",
      location: "Noida",
      venueType: "Studio",
      vegPrice: "₹6,000",
      nonVegPrice: "₹7,000",
      description: "From pre-wedding to reception with full coverage.",
      image: "/searched/photography.webp",
      imageAlt: "Picture Perfect wedding shoot",
      rating: 4.7,
    },
    {
      category: "photographer",
      name: "Flash Moments",
      location: "Rohini, Delhi",
      venueType: "Freelance",
      vegPrice: "₹4,500",
      nonVegPrice: "₹5,000",
      description: "Affordable wedding and candid photography.",
      image: "/searched/photography.webp",
      imageAlt: "Candid wedding shoot",
      rating: 4.2,
    },
    {
      category: "photographer",
      name: "The Shutter Hub",
      location: "Janakpuri, Delhi",
      venueType: "Studio",
      vegPrice: "₹5,800",
      nonVegPrice: "₹6,500",
      description: "Wedding photography with storytelling elegance.",
      image: "/searched/photography.webp",
      imageAlt: "Shutter Hub camera setup",
      rating: 4.6,
    },
  
    // Decor
    {
      category: "planning-decors",
      name: "Blossom Decorators",
      location: "South Extension",
      venueType: "Banquet",
      vegPrice: "₹10,000",
      nonVegPrice: "₹12,000",
      description: "Flower arrangements and luxury décor styling.",
      image: "/searched/decorators.webp",
      imageAlt: "Blossom Decor setup",
      rating: 4.7,
    },
    {
      category: "planning-decors",
      name: "Elegant Weddings",
      location: "Pitampura",
      venueType: "Indoor/Outdoor",
      vegPrice: "₹9,000",
      nonVegPrice: "₹11,000",
      description: "Theme-based wedding decorations for all cultures.",
      image: "/searched/decorators.webp",
      imageAlt: "Stage decor setup",
      rating: 4.5,
    },
    {
      category: "planning-decors",
      name: "The Floral Knot",
      location: "Noida",
      venueType: "Lawn",
      vegPrice: "₹8,500",
      nonVegPrice: "₹10,500",
      description: "Whimsical floral designs for fairytale weddings.",
      image: "/searched/decorators.webp",
      imageAlt: "Floral Knot wedding decor",
      rating: 4.8,
    },
    {
      category: "planning-decors",
      name: "Crafted Celebrations",
      location: "Karol Bagh",
      venueType: "Hall",
      vegPrice: "₹7,000",
      nonVegPrice: "₹9,000",
      description: "Expert lighting, props, and backdrops for wedding functions.",
      image: "/searched/decorators.webp",
      imageAlt: "Wedding stage decor",
      rating: 4.4,
    },
    {
      category: "planning-decors",
      name: "Shaadi Designs",
      location: "Saket",
      venueType: "Resort",
      vegPrice: "₹12,000",
      nonVegPrice: "₹14,000",
      description: "Luxury event styling for high-end ceremonies.",
      image: "/searched/decorators.webp",
      imageAlt: "Decor setup in open garden",
      rating: 4.9,
    },
  
    // Makeup
    {
      category: "bridal-makeup",
      name: "Bridal Glow Studio",
      location: "Chattarpur",
      venueType: "Studio",
      vegPrice: "₹6,000",
      nonVegPrice: "₹7,500",
      description: "Specialized in natural bridal and HD makeup.",
      image: "/vendor/makeup.avif",
      imageAlt: "Bridal makeup studio",
      rating: 4.6,
    },
    {
      category: "bridal-makeup",
      name: "Glow by Neha",
      location: "Rajouri Garden",
      venueType: "Freelance",
      vegPrice: "₹5,000",
      nonVegPrice: "₹6,000",
      description: "Affordable yet glamorous bridal packages.",
      image: "/vendor/makeup.avif",
      imageAlt: "Freelance makeup artist",
      rating: 4.4,
    },
    {
      category: "bridal-makeup",
      name: "Makeup Tales",
      location: "Connaught Place",
      venueType: "Studio",
      vegPrice: "₹7,000",
      nonVegPrice: "₹8,000",
      description: "Contemporary bridal styles and airbrush makeup.",
      image: "/vendor/makeup.avif",
      imageAlt: "Airbrush makeup kit",
      rating: 4.7,
    },
    {
      category: "bridal-makeup",
      name: "Beauty Sutra",
      location: "Dwarka",
      venueType: "Salon",
      vegPrice: "₹4,500",
      nonVegPrice: "₹5,500",
      description: "Complete wedding makeup and hair styling packages.",
      image: "/vendor/makeup.avif",
      imageAlt: "Makeup artist applying blush",
      rating: 4.3,
    },
    {
      category: "bridal-makeup",
      name: "Faces by Riya",
      location: "Lajpat Nagar",
      venueType: "Freelance",
      vegPrice: "₹5,500",
      nonVegPrice: "₹6,500",
      description: "Trendy bridal looks with personalized touch.",
      image: "/vendor/makeup.avif",
      imageAlt: "Bridal getting ready",
      rating: 4.5,
    },
  
    // Catering
    {
      category: "food-catering",
      name: "Tandoori Tadka",
      location: "Janakpuri",
      venueType: "Catering Service",
      vegPrice: "₹800",
      nonVegPrice: "₹1,000",
      description: "Delicious North Indian catering for weddings.",
      image: "/searched/caterers.avif",
      imageAlt: "Buffet setup by Tandoori Tadka",
      rating: 4.6,
    },
    {
      category: "food-catering",
      name: "Global Taste Caterers",
      location: "South Delhi",
      venueType: "Event Caterer",
      vegPrice: "₹1,000",
      nonVegPrice: "₹1,300",
      description: "Multi-cuisine live counters and buffet spreads.",
      image: "/searched/caterers.avif",
      imageAlt: "Live food station",
      rating: 4.7,
    },
    {
      category: "food-catering",
      name: "Royal Platter",
      location: "Faridabad",
      venueType: "Wedding Catering",
      vegPrice: "₹900",
      nonVegPrice: "₹1,200",
      description: "Traditional Indian dishes with rich flavors.",
      image: "/searched/caterers.avif",
      imageAlt: "Catering buffet layout",
      rating: 4.5,
    },
    {
      category: "food-catering",
      name: "Zayka Caterers",
      location: "Noida",
      venueType: "Outdoor Catering",
      vegPrice: "₹850",
      nonVegPrice: "₹1,100",
      description: "Spicy starters and lavish wedding dinners.",
      image: "/searched/caterers.avif",
      imageAlt: "Indian starters table",
      rating: 4.3,
    },
    {
      category: "food-catering",
      name: "Taste Fiesta",
      location: "Gurgaon",
      venueType: "Luxury Catering",
      vegPrice: "₹1,200",
      nonVegPrice: "₹1,500",
      description: "Fusion cuisine and 5-star presentation.",
      image: "/searched/caterers.avif",
      imageAlt: "Dessert section of buffet",
      rating: 4.9,
    },
  
    // Mehandi
    {
      category: "mehandi",
      name: "Mehandi by Ritu",
      location: "Rohini",
      venueType: "Home Service",
      vegPrice: "₹2,000",
      nonVegPrice: "₹2,000",
      description: "Bridal and party mehndi with intricate designs.",
      image: "/bridal-mehandi.webp",
      imageAlt: "Bridal mehndi design",
      rating: 4.8,
    },
    {
      category: "mehandi",
      name: "Henna by Aman",
      location: "Karol Bagh",
      venueType: "Freelance",
      vegPrice: "₹1,800",
      nonVegPrice: "₹1,800",
      description: "Contemporary mehndi styles with cultural touch.",
      image: "/bridal-mehandi.webp",
      imageAlt: "Henna application in progress",
      rating: 4.5,
    },
    {
      category: "mehandi",
      name: "ColorLeaf Mehandi",
      location: "Lajpat Nagar",
      venueType: "Studio",
      vegPrice: "₹2,200",
      nonVegPrice: "₹2,200",
      description: "Dark stain mehandi with fast application.",
      image: "/bridal-mehandi.webp",
      imageAlt: "Bridal hand with henna",
      rating: 4.7,
    },
    {
      category: "mehandi",
      name: "Golden Leaf Mehendi",
      location: "Saket",
      venueType: "Freelance",
      vegPrice: "₹1,500",
      nonVegPrice: "₹1,500",
      description: "Affordable bridal mehndi with custom motifs.",
      image: "/bridal-mehandi.webp",
      imageAlt: "Bride’s feet mehendi",
      rating: 4.4,
    },
    {
      category: "mehandi",
      name: "The Mehendi Art",
      location: "Dwarka",
      venueType: "Home Service",
      vegPrice: "₹2,500",
      nonVegPrice: "₹2,500",
      description: "Artistic and premium mehndi services.",
      image: "/bridal-mehandi.webp",
      imageAlt: "Intricate mehendi design",
      rating: 4.9,
    },
  
    // (Add ~15 more as needed)
  ];
  

export function getVendorData(type: string) {
    console.log(type);
    
    switch (type) {
        case 'venues':
            return venueData
        case 'mehandi':
           return vendorData.filter((data) => data.category === 'mehandi');
        case 'food-catering':
            return vendorData.filter((data) => data.category === 'food-catering');
        case 'planning-decors':
            return vendorData.filter((data) => data.category === 'planning-decors');
        case 'bridal-makeup':
            return vendorData.filter((data) => data.category === 'bridal-makeup');
        case 'photographers':
            return vendorData.filter((data) => data.category === 'photographer');
        default:
            return [];
    }
}