import Link from "next/link";
import "./BenefitsSection.css";

const benefits = [
    {
        id: 1,
        icon: "♧",
        title: "Made by hand",
        description:
            "Poured and cast in small batches in our studio, never mass-produced.",
    },
    {
        id: 2,
        icon: "♢",
        title: "Free replacement",
        description:
            "If anything arrives damaged, send a photo and we send a new one.",
    },
    {
        id: 3,
        icon: "▤",
        title: "Easy payments",
        description:
            "Pay by UPI, card or net banking through Razorpay, or by UPI QR code at checkout.",
    },
    {
        id: 4,
        icon: "♧",
        title: "Delivered across India",
        description:
            "Wrapped by hand and delivered in 4 to 7 days.",
    },
    {
        id: 5,
        icon: "♙",
        title: "Gift-ready",
        description:
            "Free note on every gift, wrapping on request, no prices in the parcel.",
    },
    {
        id: 6,
        icon: "☆",
        title: "Bud Points",
        description:
            "Earn 5% back on every order to use on the next one.",
    },
];

export default function BenefitsSection() {
    return (
        <section className="bt-benefits-section">
            <div className="bt-benefits-container">
                <div className="bt-benefits-heading-row">
                    <h2 className="bt-benefits-heading">Why people buy from us</h2>
                    <Link href="/why-shop-with-us" className="bt-benefits-link">
                        More about us →
                    </Link>
                </div>

                <div className="bt-benefits-grid">
                    {benefits.map((benefit) => (
                        <article className="bt-benefit-card" key={benefit.id}>
                            <div className="bt-benefit-icon" aria-hidden="true">
                                {benefit.icon}
                            </div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
