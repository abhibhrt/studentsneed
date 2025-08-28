import { useEffect, useRef, useState } from 'react';
import './Stats.css';

const Stats = () => {
  const [counts, setCounts] = useState({
    students: 0,
    parents: 0,
    visits: 0,
    colleges: 0,
    applications: 0,
  });
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const targetCounts = {
    students: 15000,
    parents: 12000,
    visits: 500000,
    colleges: 200,
    applications: 30000,
  };

  const duration = 4000;
  const interval = 50;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timers = Object.keys(targetCounts).map((key) => {
      const target = targetCounts[key];
      const increment = Math.ceil(target / (duration / interval));

      return setInterval(() => {
        setCounts((prev) => {
          const current = prev[key];
          if (current >= target) {
            clearInterval(timers[key]);
            return prev;
          }
          return { ...prev, [key]: Math.min(current + increment, target) };
        });
      }, interval);
    });

    return () => timers.forEach((timer) => clearInterval(timer));
  }, [isVisible]);

  return (
    <section className="stats-container" ref={sectionRef}>
      <div className="stats-grid">
        <div className="stats-item">
          {/* 🎓 Students */}
          <svg className="stats-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0118 20.944H6a12.083 12.083 0 01-.16-10.366L12 14z" />
          </svg>
          <h3 className="stats-number">{counts.students.toLocaleString()}+</h3>
          <p className="stats-label">Students Admitted</p>
        </div>

        <div className="stats-item">
          {/* 👀 Website Visits */}
          <svg className="stats-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          <h3 className="stats-number">{counts.visits.toLocaleString()}+</h3>
          <p className="stats-label">Website Visits</p>
        </div>

        <div className="stats-item">
          {/* 🏫 Colleges */}
          <svg className="stats-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a1 1 0 001 1h16a1 1 0 001-1V7M12 3l9 4H3l9-4z" />
          </svg>
          <h3 className="stats-number">{counts.colleges.toLocaleString()}+</h3>
          <p className="stats-label">Colleges Listed</p>
        </div>

        <div className="stats-item">
          {/* 📝 Applications */}
          <svg className="stats-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6M5 7h14M5 7v10a2 2 0 002 2h10a2 2 0 002-2V7M5 7l2-2h10l2 2" />
          </svg>
          <h3 className="stats-number">{counts.applications.toLocaleString()}+</h3>
          <p className="stats-label">Applications Submitted</p>
        </div>
      </div>
    </section>
  );
};

export default Stats;
