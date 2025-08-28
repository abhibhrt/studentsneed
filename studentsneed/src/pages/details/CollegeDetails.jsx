import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import './CollegeDetails.css';

const CollegeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const colleges = useSelector((state) => state.colleges.items);
  const college = colleges.find((c) => c._id === id);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('student');
    if (storedUser) {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (college) {
      setIsLoading(false);

      if (college.images.length > 1) {
        const interval = setInterval(() => {
          setCurrentImageIndex(
            (prevIndex) => (prevIndex + 1) % college.images.length
          );
        }, 3000);
        return () => clearInterval(interval);
      }
    }
  }, [college]);

  if (isLoading) {
    return (
      <div className="college-details-container">
        <div className="college-details-loading">Loading college details...</div>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="college-details-container">
        <div className="college-details-not-found">College not found.</div>
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + college.images.length) % college.images.length
    );
  };

  const handleNext = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex + 1) % college.images.length
    );
  };

  const handleApply = (courseName) => {
    if (!isLoggedIn) {
      navigate("/signin");
    } else {
      navigate(`/apply/${college._id}/course?course=${courseName}`);
    }
  };


  return (
    <div className="college-details-container">
      <h1 className="college-details-title">{college.name}</h1>
      <p className="college-details-city">{college.city}</p>

      {/* Image Slideshow */}
      <div className="college-details-slideshow">
        <button className="college-details-slide-btn prev" onClick={handlePrev} aria-label="Previous image">
          &lt;
        </button>
        <img
          src={college.images[currentImageIndex].url}
          alt={`${college.name} image ${currentImageIndex + 1}`}
          className="college-details-image"
        />
        <button className="college-details-slide-btn next" onClick={handleNext} aria-label="Next image">
          &gt;
        </button>
      </div>

      <p className="college-details-description">{college.description}</p>

      <div className="college-details-info">
        <h2 className="college-details-section-title">Key Information</h2>
        <p className="college-details-item">
          <strong>Annual Fees:</strong> ₹{college.annualFees.toLocaleString()}
        </p>
        <p className="college-details-item">
          <strong>Scholarship Available:</strong>
          <span className={college.scholarshipAvailable ? 'text-success' : 'text-error'}>
            {college.scholarshipAvailable ? 'Yes' : 'No'}
          </span>
        </p>
        <p className="college-details-item">
          <strong>Website:</strong>
          <a href={college.website} className="college-details-link" target="_blank" rel="noopener noreferrer">
            {college.website}
          </a>
        </p>
      </div>

      <div className="college-details-placement">
        <h2 className="college-details-section-title">Placement Details</h2>
        <p className="college-details-item">
          <strong>Placement Percentage:</strong>
          {college.placement.percentage}%
        </p>
        <p className="college-details-item">
          <strong>Highest Package:</strong>
          ₹{college.placement.highestPackage.toLocaleString()}
        </p>
        <p className="college-details-item">
          <strong>Average Package:</strong>
          ₹{college.placement.averagePackage.toLocaleString()}
        </p>
      </div>

      <div className="college-details-courses">
        <h2 className="college-details-section-title">Courses Offered</h2>
        <div className="college-details-courses-grid">
          {college.courses.map((course, index) => (
            <div key={course._id || index} className="college-details-course-card">
              <h3 className="college-details-course-title">{course.name}</h3>
              <p className="college-details-course-info">
                <strong>Seats Available:</strong> {course.seatsAvailable}
              </p>
              <p className="college-details-course-info">
                <strong>Fee Structure:</strong>
                <a href={course.feeStructure} className="college-details-link" target="_blank" rel="noopener noreferrer">
                  Download PDF
                </a>
              </p>
              <div className="college-details-apply">
                <button className={isLoggedIn ? "college-apply-signed" : "college-apply-unsigned"} onClick={() => handleApply(course.name)}>
                  {isLoggedIn ? 'Apply Now' : 'Sign in first to Apply'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollegeDetails;
