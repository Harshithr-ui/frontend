import { useState } from "react";
import SEOHead from "../Components/SEO/SEOHead";
import { SEO_METADATA, generateBreadcrumbSchema } from "../utils/seoHelpers";
import { CinematicHeader } from "./CinematicLayout";
import WhatsAppModal from "../Components/Support/WhatsAppModal";
import "./Support.css";

function Support() {
    const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
    const metadata = SEO_METADATA.support;
    const breadcrumbs = [
        { name: "Home", url: "/home" },
        { name: "Support", url: "/support" },
    ];

    return (
        <>
            <SEOHead
        title={metadata.title}
        description={metadata.description}
        keywords={metadata.keywords}
        url="/support"
        image={metadata.image}
        structuredData={generateBreadcrumbSchema(breadcrumbs)}
            />

            <main role="main" aria-label="Main content" className="cinematic-page support-cinematic-page">
                <CinematicHeader />
                <section className="support-split-layout">
                    <div className="support-cinematic-visual">
                        <div className="support-visual-overlay" />
                        <div className="support-visual-content">
                            <div className="support-hero-signature">
                                <h1>LET&apos;S</h1>
                                <p>Go Together</p>
                            </div>

                            <div className="support-contact-lines">
                                <div>
                                    <small>Headquarters</small>
                                    <strong>123 Adventure Way, Mountain View, CA 94043</strong>
                                </div>
                                <div>
                                    <small>Direct Line</small>
                                    <strong>+1 (555) 123-4567</strong>
                                </div>
                                <div>
                                    <small>Electronic Mail</small>
                                    <strong>hello@advagadholidays.inc</strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="support-cinematic-form-pane">
                        <div className="support-form-shell">
                            <h2>Booking Inquiry</h2>
                            <p>
                                Tell us where you want to go, and we will craft the perfect cinematic
                                journey for you.
                            </p>

                            <form onSubmit={(event) => event.preventDefault()}>
                                <label htmlFor="supportFullName">Full Name</label>
                                <input id="supportFullName" type="text" placeholder="John Doe" />

                                <div className="support-form-grid">
                                    <div>
                                        <label htmlFor="supportEmail">Email Address</label>
                                        <input id="supportEmail" type="email" placeholder="john@example.com" />
                                    </div>
                                    <div>
                                        <label htmlFor="supportPhone">Phone Number</label>
                                        <input id="supportPhone" type="tel" placeholder="+1 (555) 000-0000" />
                                    </div>
                                </div>

                                <label htmlFor="supportDestination">Dream Destination</label>
                                <input id="supportDestination" type="text" placeholder="The Swiss Alps" />

                                <div className="support-form-grid">
                                    <div>
                                        <label htmlFor="supportDates">Travel Dates</label>
                                        <input id="supportDates" type="text" placeholder="MM/YYYY" />
                                    </div>
                                    <div>
                                        <label htmlFor="supportTravelers">No. of Travelers</label>
                                        <input id="supportTravelers" type="number" min="1" placeholder="2" />
                                    </div>
                                </div>

                                <label htmlFor="supportMessage">Message (Optional)</label>
                                <textarea
                                    id="supportMessage"
                                    rows="3"
                                    placeholder="Any specific requirements..."
                                />

                                <div className="support-form-actions">
                                    <button type="submit">Plan My Adventure</button>
                                    <button
                                        type="button"
                                        className="support-whatsapp-btn"
                                        onClick={() => setIsWhatsAppOpen(true)}
                                    >
                                        Chat on WhatsApp
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <WhatsAppModal
                isOpen={isWhatsAppOpen}
                onClose={() => setIsWhatsAppOpen(false)}
            />
        </>
    );
}

export default Support;