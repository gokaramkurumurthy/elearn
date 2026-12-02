
function CourseCard({ course, onEnroll, enrolled }) {
  return (
    <div className="course-card">
      <div className="course-image">{course.icon}</div>

      <div className="course-content">
        <h3>{course.title}</h3>
        <p>{course.instructor}</p>
        <p>{course.duration}</p>

        {enrolled ? (
          <button disabled>Enrolled</button>
        ) : (
          <button onClick={() => onEnroll(course)}>
            Enroll Now
          </button>
        )}
      </div>
    </div>
  );
}

export default CourseCard;
