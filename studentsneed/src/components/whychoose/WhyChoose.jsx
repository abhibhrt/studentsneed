import React from "react";

const WhyChoose = () => {
    return (
        <section className="home-why-choose">
            <h2 className="home-section-title">Why Choose StudentNeeds?</h2>
            <div className="home-why-choose-grid">
                {/* Wide Range of Colleges */}
                <div className="home-why-choose-item">
                    <svg className="home-why-choose-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0118 20.944H6a12.083 12.083 0 01-.16-10.366L12 14z" />
                    </svg>
                    <h3 className="home-why-choose-title">Wide Range of Colleges</h3>
                    <p className="home-why-choose-text">
                        Access a curated list of top colleges across India tailored for 12th-pass students.
                    </p>
                </div>

                {/* Affordable Application */}
                <div className="home-why-choose-item">
                    <svg className="home-why-choose-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.79-4 4h8c0-2.21-1.79-4-4-4z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12c0-3.31 2.69-6 6-6s6 2.69 6 6c0 4-6 10-6 10S6 16 6 12z" />
                    </svg>
                    <h3 className="home-why-choose-title">Affordable Application</h3>
                    <p className="home-why-choose-text">
                        Apply to your dream college with a minimal fee, making the process hassle-free.
                    </p>
                </div>

                <div className="home-why-choose-item">
                    <svg className="home-why-choose-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14c-4.418 0-8 1.79-8 4v2h16v-2c0-2.21-3.582-4-8-4z" />
                    </svg>
                    <h3 className="home-why-choose-title">Expert Support</h3>
                    <p className="home-why-choose-text">
                        Get guidance from our team to navigate the admission process with ease.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;