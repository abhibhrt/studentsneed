import { useState } from 'react';
import './Colleges.css';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Colleges = () => {
  const collegesData = useSelector((state) => state.colleges.items);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [minBudget, setMinBudget] = useState(0);
  const [maxBudget, setMaxBudget] = useState(1000000);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [scholarship, setScholarship] = useState(false);
  const [minPackage, setMinPackage] = useState(0);
  const [maxPackage, setMaxPackage] = useState(5000000);
  const [minPlacement, setMinPlacement] = useState(0);
  const [maxPlacement, setMaxPlacement] = useState(100);
  const [filtersVisible, setFiltersVisible] = useState(false);

  const uniqueCities = [...new Set(collegesData.map((c) => c.city))];
  const uniqueCourses = [
    ...new Set(collegesData.flatMap((c) => c.courses.map((course) => course.name)))
  ];

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCity('');
    setMinBudget(0);
    setMaxBudget(1000000);
    setSelectedCourse('');
    setScholarship(false);
    setMinPackage(0);
    setMaxPackage(5000000);
    setMinPlacement(0);
    setMaxPlacement(100);
  };

  const toggleFilters = () => {
    setFiltersVisible(!filtersVisible);
  };

  const filteredColleges = collegesData.filter((college) => {
    const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = selectedCity ? college.city === selectedCity : true;
    const matchesBudget = college.annualFees >= minBudget && college.annualFees <= maxBudget;
    const matchesCourse = selectedCourse
      ? college.courses.some((course) => course.name === selectedCourse)
      : true;
    const matchesScholarship = scholarship ? college.scholarshipAvailable : true;
    const matchesPackage =
      college.placement.highestPackage >= minPackage &&
      college.placement.highestPackage <= maxPackage;
    const matchesPlacement =
      college.placement.percentage >= minPlacement &&
      college.placement.percentage <= maxPlacement;

    return (
      matchesSearch &&
      matchesCity &&
      matchesBudget &&
      matchesCourse &&
      matchesScholarship &&
      matchesPackage &&
      matchesPlacement
    );
  });

  const getPlacementRating = (percentage) => {
    if (percentage >= 80) return 'high';
    if (percentage >= 60) return 'medium';
    return 'low';
  };

  return (
    <div className="colleges-wrapper">
      {/* Layout wrapper */}
      <div className="colleges-container">
        {/* Mobile Filter Toggle Button */}
        <button className="colleges-filter-toggle" onClick={toggleFilters}>
          {filtersVisible ? "⛌" : "☰"}
        </button>

        {/* Mobile Overlay */}
        <div
          className={`colleges-mobile-overlay ${filtersVisible ? 'active' : ''}`}
          onClick={toggleFilters}
        ></div>

        {/* Filters Section - Left */}
        <div className={`colleges-filters-container ${filtersVisible ? 'active' : ''}`}>
          <div className="colleges-filters">
            <div className="colleges-filters-header">
              <h2 className="colleges-filters-title">Filters</h2>
              <button className="colleges-clear-filters" onClick={clearFilters}>
                Clear All
              </button>
            </div>

            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="colleges-search-input"
            />

            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="colleges-select"
            >
              <option value="">All Cities</option>
              {uniqueCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <div className="colleges-range-filter">
              <label>Annual Fee Range</label>
              <div className="colleges-range-values">
                <span>₹{minBudget.toLocaleString()}</span>
                <span>₹{maxBudget.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000000"
                step="10000"
                value={minBudget}
                onChange={(e) => setMinBudget(Number(e.target.value))}
                className="colleges-slider"
              />
              <input
                type="range"
                min="0"
                max="1000000"
                step="10000"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="colleges-slider"
              />
            </div>

            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="colleges-select"
            >
              <option value="">All Courses</option>
              {uniqueCourses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>

            <label className="colleges-checkbox">
              <input
                type="checkbox"
                checked={scholarship}
                onChange={(e) => setScholarship(e.target.checked)}
              />
              Scholarship Available Only
            </label>

            <div className="colleges-range-filter">
              <label>Highest Package Range</label>
              <div className="colleges-range-values">
                <span>₹{minPackage.toLocaleString()}</span>
                <span>₹{maxPackage.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="5000000"
                step="100000"
                value={minPackage}
                onChange={(e) => setMinPackage(Number(e.target.value))}
                className="colleges-slider"
              />
              <input
                type="range"
                min="0"
                max="5000000"
                step="100000"
                value={maxPackage}
                onChange={(e) => setMaxPackage(Number(e.target.value))}
                className="colleges-slider"
              />
            </div>

            <div className="colleges-range-filter">
              <label>Placement Percentage Range</label>
              <div className="colleges-range-values">
                <span>{minPlacement}%</span>
                <span>{maxPlacement}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={minPlacement}
                onChange={(e) => setMinPlacement(Number(e.target.value))}
                className="colleges-slider"
              />
              <input
                type="range"
                min="0"
                max="100"
                value={maxPlacement}
                onChange={(e) => setMaxPlacement(Number(e.target.value))}
                className="colleges-slider"
              />
            </div>
          </div>
        </div>

        {/* Colleges Content - Right */}
        <div className="colleges-content">
          <div className="colleges-results-count">
            Found {filteredColleges.length} college
            {filteredColleges.length !== 1 ? 's' : ''} matching your criteria
          </div>

          <div className="colleges-grid">
            {filteredColleges.length > 0 ? (
              filteredColleges.map((college) => (
                <div key={college._id} className="colleges-card">
                  <div className="colleges-card-image-container">
                    <img
                      src={
                        college.images[0]?.url || 'https://via.placeholder.com/400x200?text=College+Image'
                      }
                      alt={college.name}
                      className="colleges-card-img"
                    />
                    {college.scholarshipAvailable && (
                      <span className="colleges-card-scholarship">
                        Scholarship Available
                      </span>
                    )}
                  </div>
                  <div className="colleges-card-content">
                    <h2 className="colleges-card-title">{college.name}</h2>
                    <p className="colleges-card-info">
                      <span className="colleges-card-label">City:</span> {college.city}
                    </p>
                    <p className="colleges-card-info">
                      <span className="colleges-card-label">Annual Fee:</span> ₹
                      {college.annualFees.toLocaleString()}
                    </p>
                    <p className="colleges-card-info">
                      <span className="colleges-card-label">Courses:</span>{' '}
                      {college.courses.map((c) => c.name).join(', ')}
                    </p>
                    <p className="colleges-card-info">
                      <span className="colleges-card-label">Highest Package:</span> ₹
                      {college.placement.highestPackage.toLocaleString()}
                    </p>
                    <p className="colleges-card-info">
                      <span className="colleges-card-label">Placement:</span>{' '}
                      {college.placement.percentage}%
                      <span
                        className={`colleges-card-placement ${getPlacementRating(
                          college.placement.percentage
                        )}`}
                      >
                        {getPlacementRating(college.placement.percentage).toUpperCase()}
                      </span>
                    </p>
                    <Link
                      to={`/colleges/${college._id}`}
                      className="colleges-card-link">
                      Visit Details
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="colleges-no-results">
                No colleges found matching your criteria.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Colleges;
