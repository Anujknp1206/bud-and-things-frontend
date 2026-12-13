
import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
export type DemoProduct = {
    id: number;
    name: string;
    slug: string;
    category: string;
    categoryLabel: string;
    price: number;
    image: string | null;
    swatchColor?: string | null;
    isNewArrival: boolean;
    isBestSeller: boolean;
};

const demoProductDetails: Omit<DemoProduct, "image">[] = [
    {
        id: 1,
        name: "Holi Bloom",
        slug: "holi-bloom",
        category: "handcast-trays",
        categoryLabel: "Jesmonite Dish",
        price: 199,
        isNewArrival: true,
        isBestSeller: false,
    },
    {
        id: 2,
        name: "Cloud Marble",
        slug: "cloud-marble",
        category: "handcast-trays",
        categoryLabel: "Jesmonite Dish",
        price: 199,
        isNewArrival: true,
        isBestSeller: false,
    },
    {
        id: 3,
        name: "Sunflower Glow - Pack of 6",
        slug: "sunflower-glow-pack-of-6",
        category: "tealight-candles",
        categoryLabel: "Tealight Candle",
        price: 149,
        isNewArrival: true,
        isBestSeller: false,
    },
    {
        id: 4,
        name: "Midnight Sunflower - Pack of 6",
        slug: "midnight-sunflower-pack-of-6",
        category: "tealight-candles",
        categoryLabel: "Tealight Candle",
        price: 149,
        isNewArrival: true,
        isBestSeller: false,
    },
    {
        id: 5,
        name: "BlueBerry Swirl",
        slug: "blueberry-swirl",
        category: "glass-candles",
        categoryLabel: "Glass Candle",
        price: 329,
        isNewArrival: false,
        isBestSeller: true,
    },
    {
        id: 6,
        name: "Strawberry Cream",
        slug: "strawberry-cream",
        category: "glass-candles",
        categoryLabel: "Glass Candle",
        price: 329,
        isNewArrival: false,
        isBestSeller: true,
    },
    {
        id: 7,
        name: "Cocoa Bites",
        slug: "cocoa-bites",
        category: "glass-candles",
        categoryLabel: "Glass Candle",
        price: 329,
        isNewArrival: false,
        isBestSeller: true,
    },
    {
        id: 8,
        name: "Angel & Amber",
        slug: "angel-and-amber",
        category: "glass-candles",
        categoryLabel: "Glass Candle",
        price: 329,
        isNewArrival: false,
        isBestSeller: true,
    },
    {
        id: 9,
        name: "Golden Wax Seal",
        slug: "golden-wax-seal",
        category: "moulded-candles",
        categoryLabel: "Moulded Candle",
        price: 249,
        isNewArrival: true,
        isBestSeller: false,
    },
    {
        id: 10,
        name: "Rose Urli",
        slug: "rose-urli",
        category: "urli-candles",
        categoryLabel: "Urli Candle",
        price: 399,
        isNewArrival: false,
        isBestSeller: true,
    },
];

const placeholderDirectory = path.join(
    process.cwd(),
    "public",
    "images",
    "placeholders"
);

const supportedExtensions = [
    ".webp",
    ".jpg",
    ".jpeg",
    ".png",
    ".avif",
];

async function getPlaceholderImages(): Promise<string[]> {
    "use cache";

    cacheLife("hours");

    try {
        const files = await fs.readdir(placeholderDirectory, {
            withFileTypes: true,
        });

        return files
            .filter(
                (file) =>
                    file.isFile() &&
                    supportedExtensions.includes(
                        path.extname(file.name).toLowerCase()
                    )
            )
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(
                (file) =>
                    `/images/placeholders/${encodeURIComponent(file.name)}`
            );
    } catch (error) {
        console.error("Unable to load product placeholder images:", error);
        return [];
    }
}

export async function getDemoProducts(): Promise<DemoProduct[]> {
    const images = await getPlaceholderImages();

    return demoProductDetails.map((product, index) => ({
        ...product,
        image: images.length > 0 ? images[index % images.length] : null,
    }));
}
