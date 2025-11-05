import React, { useEffect, useState } from "react";
import axios from "axios";

const HomePage = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses").then((res) => {
      setCourses(res.data);
    });
  }, []);

  return (
    <div className="p-4">
      <h1>🎓 Available Courses</h1>
      <ul>
        {courses.map((course) => (
          <li key={course._id}>
            <strong>{course.title}</strong> — {course.instructor} ({course.duration})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomePage;
