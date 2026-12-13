
import fs from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import CategoryScroller from "./CategoryScroller";
import "./ShopByCategory.css";

export type Category = {
    id: number;
    name: string;
    slug: string;
    productCount: number;
    image: string | null;
};

const categories: Omit<Category, "image">[] = [
    { id: 1, name: "Glass Candles", slug: "glass-candles", productCount: 12 },
    { id: 2, name: "Moulded Candles", slug: "moulded-candles", productCount: 18 },
    { id: 3, name: "Tealight Candles", slug: "tealight-candles", productCount: 6 },
    { id: 4, name: "Urli Candles", slug: "urli-candles", productCount: 5 },
    { id: 5, name: "Handcast Trays", slug: "handcast-trays", productCount: 8 },
];

const PLACEHOLDER_DIRECTORY = path.join(
    process.cwd(),
    "public",
    "images",
    "placeholders"
);

const SUPPORTED_EXTENSIONS = [
    ".webp",
    ".jpg",
    ".jpeg",
    ".png",
    ".avif",
];

async function getPlaceholderImages(): Promise<string[]> {
    try {
        const files = await fs.readdir(PLACEHOLDER_DIRECTORY, {
            withFileTypes: true,
        });

        return files
            .filter(
                (file) =>
                    file.isFile() &&
                    SUPPORTED_EXTENSIONS.includes(
                        path.extname(file.name).toLowerCase()
                    )
            )
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(
                (file) =>
                    `/images/placeholders/${encodeURIComponent(file.name)}`
            );
    } catch (error) {
        console.error("Unable to read category placeholders:", error);
        return [];
    }
}

export default async function ShopByCategory() {
    const placeholderImages = await getPlaceholderImages();

    const categoryItems: Category[] = categories.map((category, index) => ({
        ...category,
        image:
            placeholderImages.length > 0
                ? placeholderImages[index % placeholderImages.length]
                : null,
    }));

    const totalProducts = categories.reduce(
        (total, category) => total + category.productCount,
        0
    );

    return (
        <section className="bt-category-section">
            <div className="bt-category-container">

                <div className="bt-category-heading">
                    <div>
                        <h2>Shop by category</h2>

                        <p>
                            Glass, moulded, tealight and urli candles,
                            and handcast trays, all made by hand in
                            small batches.
                        </p>
                    </div>

                    <Link href="/shop" className="bt-category-view-all">
                        Shop all {totalProducts} →
                    </Link>
                </div>

                <CategoryScroller categories={categoryItems} />

            </div>
        </section>
    );
}
