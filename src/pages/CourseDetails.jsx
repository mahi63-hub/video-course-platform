import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./Stylings.css";

const CourseDetails = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetch(`/api/course_${courseId}.json`)
      .then((res) => res.json())
      .then((data) => setCourse(data));
  }, [courseId]);

  if (!course) {
    return <div>Loading...</div>;
  }

  return (
    <div className="parent" data-testid="course-detail-page">
      <h2 data-testid="course-title">{course.title}</h2>
      <p>{course.description}</p>
      <p>{course.instructor}</p>

      {course.lessons.map((lesson) => (
        <div key={lesson.id} className="course-card">
          <p>{lesson.title}</p>
          <p>{lesson.duration}</p>

          <Link
            to={`/courses/${courseId}/lessons/${lesson.id}`}
            data-testid={`lesson-link-${lesson.id}`}
          >
            <button>Watch Lesson</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default CourseDetails;
