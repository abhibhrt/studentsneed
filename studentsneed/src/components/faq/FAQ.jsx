import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Faq.css";

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is StudentsNeed?",
      answer:
        "StudentsNeed is an online admission platform where 12th pass students can apply to multiple colleges across different cities by paying just ₹499."
    },
    {
      question: "How much is the application fee?",
      answer:
        "The application fee is only ₹499, which allows you to apply to multiple colleges through our platform."
    },
    {
      question: "Can I filter colleges based on my budget and preferences?",
      answer:
        "Yes, you can filter colleges based on budget, city, placement rate, average package, and scholarship availability to find your perfect match."
    },
    {
      question: "Are the colleges verified on StudentsNeed?",
      answer:
        "Absolutely! We only partner with verified and reputed colleges to ensure authenticity and trust for students."
    },
    {
      question: "Will I get admission confirmation instantly?",
      answer:
        "Admission confirmation depends on the college's process. We forward your application immediately, and you can track the status through your StudentsNeed dashboard."
    },
    {
      question: "Do you provide scholarships?",
      answer:
        "We don't provide scholarships directly, but you can filter and apply to colleges that offer scholarship opportunities."
    },
    {
      question: "What if I face issues during the application process?",
      answer:
        "Our support team is always available. You can contact us via email, chat, or phone, and we will resolve your issues quickly."
    },
    {
      question: "Is my personal information secure?",
      answer:
        "Yes, we take data security very seriously. Your personal information is encrypted and protected according to industry standards."
    },
    {
      question: "Can I apply to colleges in multiple cities?",
      answer:
        "Yes, you can apply to colleges across multiple cities with the same application fee of ₹499."
    },
    {
      question: "How long does the application process take?",
      answer:
        "The application process on our platform takes less than 10 minutes. College processing times may vary."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faqs-container">
      <h2 className="home-section-title">Frequently Asked Questions</h2>

      <div className="faqs-list">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faqs-item ${activeIndex === index ? "active" : ""}`}
          >
            <div
              className="faqs-question"
              onClick={() => toggleFAQ(index)}
              tabIndex="0"
              onKeyPress={(e) => e.key === "Enter" && toggleFAQ(index)}
            >
              {faq.question}
              <span className="faqs-icon">{activeIndex === index ? "−" : "+"}</span>
            </div>
            {activeIndex === index && (
              <div className="faqs-answer">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="faqs-contact">
        <h3 className="faqs-contact-title">Still have questions?</h3>
        <p className="faqs-contact-text">
          Our support team is here to help you with any questions you might have.
        </p>
        <Link className="faqs-contact-button" to="/contact">
          Contact Support
        </Link>
      </div>
    </div>
  );
};

export default FAQs;
