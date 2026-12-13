
import fs from "node:fs/promises";
import path from "node:path";
import HeroCarousel, { type HeroSlide } from "./HeroCarousel";
import "./HeroSection.css";

const PLACEHOLDER_DIRECTORY = path.join(
    process.cwd(),
    "public",
    "images",
    "placeholders"
);

const SUPPORTED_IMAGE_EXTENSIONS = [
    ".webp",
    ".jpg",
    ".jpeg",
    ".png",
    ".avif",
];

function createProductName(filename: string): string {
    return path
        .parse(filename)
        .name
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, (character) => character.toUpperCase());
}

async function getPlaceholderSlides(): Promise<HeroSlide[]> {
    try {
        const files = await fs.readdir(PLACEHOLDER_DIRECTORY, {
            withFileTypes: true,
        });

        return files
            .filter((file) => {
                if (!file.isFile()) return false;

                const extension = path.extname(file.name).toLowerCase();

                return SUPPORTED_IMAGE_EXTENSIONS.includes(extension);
            })
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((file, index) => ({
                id: `placeholder-${index + 1}`,
                name: createProductName(file.name),
                image: `/images/placeholders/${encodeURIComponent(file.name)}`,
            }));
    } catch (error) {
        console.error("Unable to read hero placeholder images:", error);
        return [];
    }
}

export default async function HeroSection() {
    const slides = await getPlaceholderSlides();

    return (
        <section className="bt-hero">
            <div className="bt-hero-inner">

                {/* LEFT: PRODUCT IMAGE CAROUSEL */}
                <div className="bt-hero-visual">
                    <HeroCarousel slides={slides} />
                </div>

                {/* RIGHT: HERO CONTENT */}
                <div className="bt-hero-content">
                    <div className="bt-hero-copy">
                        <h1>
                            Made with thought.
                            <span>Given with feeling.</span>
                        </h1>

                        <p>
                            Hand-poured candles and Jesmonite objects,
                            wrapped and ready to give. Made in small
                            batches by Ashi.
                        </p>
                    </div>

                    <div className="bt-hero-actions">
                        <a href="/gifting" className="bt-hero-button bt-hero-button-primary">
                            Shop gifts
                        </a>

                        <a href="/shop" className="bt-hero-button bt-hero-button-outline">
                            Shop all pieces
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}
