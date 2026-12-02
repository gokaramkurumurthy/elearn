
import CourseCard from "./components/CourseCard";

function Dashboard({ user, enrolled }) {
  return (
    <div className="container">
      <h1>Welcome, {user.name}!</h1>

      <div className="stats">
        <div>
          <h2>{enrolled.length}</h2>
          <p>Enrolled Courses</p>
        </div>

        <div>
          <h2>0</h2>
          <p>Completed Courses</p>
        </div>
      </div>

      <h2>My Learning</h2>

      <div className="course-list">
        {enrolled.length > 0 ? (
          enrolled.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              enrolled={true}
            />
          ))
        ) : (
          <p>You haven't enrolled in any courses yet.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
