const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-header">
        <h3 className="course-name">{course.name}</h3>
        <span className="course-category">{course.category}</span>
      </div>
      
      <p className="course-description">{course.description}</p>
      
      <div className="course-meta">
        <div className="meta-item">
          <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{course.duration}</span>
        </div>
        <div className="meta-item">
          <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span>{course.level}</span>
        </div>
        <div className="meta-item">
          <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <span>Interactive</span>
        </div>
      </div>
      
      <div className="course-footer">
        <span className={`course-level ${course.level.toLowerCase()}`}>
          {course.level}
        </span>
        <button className="course-btn">
          <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Launch Course
        </button>
      </div>
    </div>
  );
};

export default CourseCard;