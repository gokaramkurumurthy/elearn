
import { Link } from "react-router-dom";
import CourseCard from "./components/CourseCard";

function Home({ courses, enrolled, onEnroll }) {
  return (
    <div>
      <section className="hero">
        <h1>Learn New Skills Online</h1>
        <p>Explore courses and improve your skills with expert instructors.</p>
        <Link to="/courses" className="hero-btn">
          Explore Courses
        </Link>
      </section>

      <section className="container">
        <h2>Popular Courses</h2>

        <div className="course-list">
          {courses.slice(0, 3).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={onEnroll}
              enrolled={enrolled.some((item) => item.id === course.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
