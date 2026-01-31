import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Stylings.css";

const HomePage = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("/api/courses.json")
      .then((res) => res.json())
      .then((data) => setCourses(data));
  }, []);

  return (
    <div className="parent" data-testid="catalog-page">
      {courses.map((course) => (
        <div
          key={course.id}
          className="course-card"
          data-testid={`course-card-${course.id}`}
        >
          <h3>{course.title}</h3>
          <p>{course.instructor}</p>

          <Link to={`/courses/${course.id}`}>
            <button>View Course</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default HomePage;
