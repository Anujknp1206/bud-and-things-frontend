
import Image from "next/image";
import Link from "next/link";

import "./OurStory.css";
const storyImage =
    "/images/placeholders/Cozy%20Candlelit%20Window%20Still%20Life.png";
export default function OurStory() {
    return (
        <section className="bt-story-section">
            <div className="bt-story-container">

                {/* LEFT: IMAGE COLLAGE */}
                <div className="bt-story-visual">

                    <div className="bt-story-main-image">
                        <Image
                            src={storyImage}
                            alt="Handmade candle from Bud and Things"
                            fill
                            sizes="(max-width: 650px) 90vw, 40vw"
                        />
                    </div>

                    <div className="bt-story-secondary-image">
                        <Image
                            src={storyImage}
                            alt="Handcrafted decorative gift"
                            fill
                            sizes="(max-width: 650px) 45vw, 18vw"
                        />
                    </div>

                </div>

                {/* RIGHT: STORY CONTENT */}
                <div className="bt-story-content">

                    <span className="bt-story-eyebrow">
                        <span>✦</span>
                        OUR STORY
                    </span>

                    <h2>
                        A small studio,
                        <br />
                        <em>a lot of thought.</em>
                    </h2>

                    <p>
                        BUD & THINGS began at home, with Ashi pouring
                        candles and creating little treasures for the
                        people she loves. Every piece is still made by
                        hand, in small batches, and packed with a note.
                    </p>

                    <span className="bt-story-signature">
                        — Ashi
                    </span>

                    <Link
                        href="/our-story"
                        className="bt-story-button"
                    >
                        Read our story
                    </Link>

                </div>

            </div>
        </section>
    );
}
