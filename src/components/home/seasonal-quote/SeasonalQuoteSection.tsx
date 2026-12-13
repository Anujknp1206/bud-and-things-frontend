import Link from "next/link";
import "./SeasonalQuoteSection.css";

export default function SeasonalQuoteSection() {
    return (
        <section className="bt-seasonal-section">
            <div className="bt-seasonal-decoration" aria-hidden="true">
                <span className="bt-seasonal-star bt-seasonal-star-one">✧</span>
                <span className="bt-seasonal-star bt-seasonal-star-two">✦</span>
                <span className="bt-seasonal-star bt-seasonal-star-three">✧</span>
                <span className="bt-seasonal-star bt-seasonal-star-four">✦</span>
            </div>

            <div className="bt-seasonal-content">
                <span className="bt-seasonal-eyebrow">◆ CHRISTMAS NOTE</span>
                <h2>Wrapped in ribbon, lit with love: the best gifts glow.</h2>
                <Link
                    href="/shop?collection=christmas"
                    className="bt-seasonal-icon"
                    aria-label="Explore seasonal gifts"
                >
                    ✧
                </Link>
            </div>
        </section>
    );
}
