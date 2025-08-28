import './Featured.css';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Featured = () => {
  const colleges = useSelector((state) => state.colleges.items); 


  return (
    <section className="home-colleges">
      <h2 className="home-section-title">Featured Colleges</h2>
      <div className="home-colleges-grid">
        {colleges.length > 0 ? (
          colleges.slice(0, 3).map((college) => (
            <div className="home-college-card" key={college._id}>
              <div
                className="home-college-image"
                style={{
                  backgroundImage: `url(${college.images?.[0]?.url || ''})`,
                }}
              ></div>
              <h3 className="home-college-title">{college.name.slice(0, 20)}{college.name.slice(20, 100) && '...'}</h3>
              <p className="home-college-location">{college.city}</p>
              <Link to={`/colleges/${college._id}`} className="home-college-link">
                Explore Now
              </Link>
            </div>
          ))
        ) : (
          <p>No colleges available.</p>
        )}
      </div>
      <Link to="/colleges" className="home-colleges-cta">
        View All Colleges
      </Link>
    </section>
  );
};

export default Featured;
