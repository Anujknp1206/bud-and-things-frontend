import Image from "next/image";
import Link from "next/link";
import "./JournalSection.css";

const journalImage =
    "/images/placeholders/Cozy%20Candlelit%20Window%20Still%20Life.png";

const articles = [
    {
        id: 1,
        category: "CANDLE CARE",
        readTime: "3 MIN READ",
        title: "The first burn, and why it matters",
        description:
            "A candle remembers its first burn. Get it right and it burns evenly to the end.",
        slug: "the-first-burn-and-why-it-matters",
    },
    {
        id: 2,
        category: "MATERIALS",
        readTime: "4 MIN READ",
        title: "What is Jesmonite, and why we cast with it",
        description:
            "Our trays, dishes and forms are cast in Jesmonite. Here is what that is, and how to look after it.",
        slug: "what-is-jesmonite",
    },
    {
        id: 3,
        category: "FROM THE STUDIO",
        readTime: "2 MIN READ",
        title: "Inside the studio: how a batch is made",
        description:
            "From a sketch to a parcel at your door, every piece passes through Ashi's hands.",
        slug: "inside-the-studio",
    },
];

export default function JournalSection() {
    return (
        <section className="bt-journal-section">
            <div className="bt-journal-container">
                <div className="bt-journal-heading-row">
                    <h2 className="bt-journal-heading">From the journal</h2>
                    <Link href="/journal" className="bt-journal-all-link">
                        All stories →
                    </Link>
                </div>

                <p className="bt-journal-intro">
                    Care guides, gifting ideas and notes from the studio.
                </p>

                <div className="bt-journal-grid">
                    {articles.map((article) => (
                        <article className="bt-journal-card" key={article.id}>
                            <Link
                                href={`/journal/${article.slug}`}
                                className="bt-journal-image"
                            >
                                <Image
                                    src={journalImage}
                                    alt={article.title}
                                    fill
                                    sizes="(max-width: 650px) 100vw, 33vw"
                                />
                                <span className="bt-journal-photo-label">
                                    <span aria-hidden="true">◎</span>
                                    Photo coming soon
                                </span>
                            </Link>

                            <div className="bt-journal-meta">
                                <span aria-hidden="true">◆</span>
                                {article.category}
                                <span>·</span>
                                {article.readTime}
                            </div>

                            <h3 className="bt-journal-title">
                                <Link href={`/journal/${article.slug}`}>
                                    {article.title}
                                </Link>
                            </h3>
                            <p className="bt-journal-description">
                                {article.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
