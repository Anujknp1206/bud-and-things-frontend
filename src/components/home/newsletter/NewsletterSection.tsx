"use client";

import { useState, type FormEvent } from "react";
import "./NewsletterSection.css";

export default function NewsletterSection() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!email.trim()) {
            setMessage("Please enter your email address.");
            return;
        }

        setMessage("Thank you! Newsletter signup is currently a demo.");
        setEmail("");
    }

    return (
        <section className="bt-newsletter-section">
            <div className="bt-newsletter-container">
                <h2>Hear about new pieces first</h2>
                <p>
                    Early access to every new batch, and 10% off your first
                    order. One email a month; leave any time.
                </p>

                <form className="bt-newsletter-form" onSubmit={handleSubmit}>
                    <label htmlFor="bt-newsletter-email">Email</label>
                    <div className="bt-newsletter-fields">
                        <input
                            id="bt-newsletter-email"
                            type="email"
                            autoComplete="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                setMessage("");
                            }}
                            required
                        />
                        <button type="submit">Join the list</button>
                    </div>
                    {message && (
                        <p className="bt-newsletter-message" role="status">
                            {message}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
