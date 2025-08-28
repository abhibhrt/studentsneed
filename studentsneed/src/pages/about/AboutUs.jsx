import React from "react";
import "./AboutUs.css";
import Stats from "../../components/stats/Stats";

const AboutUs = () => {
    return (
        <div className="aboutus-container">
            <p className="aboutus-paragraph">
                StudentsNeed is a trusted platform designed for 12th pass students who
                dream of getting admission into top colleges across multiple cities.
                With just ₹499, students can apply to numerous colleges and find the
                best fit by filtering options based on budget, city, placement rate,
                average package, and scholarship availability. We aim to make higher
                education accessible, transparent, and hassle-free for every student.
            </p>

            <div className="aboutus-images">
                <img
                    className="aboutus-image"
                    src="students01.png"
                    alt="Students holding degrees"
                />
                <img
                    className="aboutus-image"
                    src="students02.png"
                    alt="Group of students"
                />
            </div>

            {/* Features Section */}
            <div className="aboutus-features">
                <div className="aboutus-feature">
                    <span className="aboutus-feature-icon">🎯</span>
                    <h3 className="aboutus-feature-title">Easy College Discovery</h3>
                    <p className="aboutus-feature-desc">
                        Find your perfect college with advanced filters based on your preferences
                        and requirements.
                    </p>
                </div>

                <div className="aboutus-feature">
                    <span className="aboutus-feature-icon">💰</span>
                    <h3 className="aboutus-feature-title">Affordable Applications</h3>
                    <p className="aboutus-feature-desc">
                        Apply to multiple colleges with just one payment of ₹499, saving you
                        time and money.
                    </p>
                </div>

                <div className="aboutus-feature">
                    <span className="aboutus-feature-icon">📊</span>
                    <h3 className="aboutus-feature-title">Transparent Information</h3>
                    <p className="aboutus-feature-desc">
                        Get accurate data on placements, fees, scholarships, and more to make
                        informed decisions.
                    </p>
                </div>
            </div>
            <Stats />
        </div>
    );
};

export default AboutUs;