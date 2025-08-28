import Featured from '../../components/featured/Featured';
import Stats from '../../components/stats/Stats';
import WhyChoose from '../../components/whychoose/WhyChoose';
import { Link } from 'react-router-dom';
import './Home.css';
import FAQs from '../../components/faq/FAQ';

const Home = () => {
  return (
    <div className="home-container">
      <section className="home-hero">
        <div className="home-hero-content">
          <h1 className="home-hero-title">Find Your Dream College Today!</h1>
          <p className="home-hero-subtitle">
            Explore top colleges, apply with a small fee, and start your journey to a bright future with StudentNeeds.
          </p>
          <Link to="/colleges" className="home-hero-cta">
            Apply Now
          </Link>
        </div>
        <div className="home-hero-image">
          <img src="students03.png" alt="College Search" />
        </div>
      </section>
      <WhyChoose />
      <Featured />
      <Stats />
      <section className="home-cta">
        <h2 className="home-cta-title">Ready to Start Your College Journey?</h2>
        <p className="home-cta-text">
          Join thousands of students who found their perfect college with StudentNeeds. Apply now and take the first step!
        </p>
        <Link to="/colleges" className="home-cta-button">Get Started</Link>
      </section>
      <FAQs />
    </div>
  );
};

export default Home;
