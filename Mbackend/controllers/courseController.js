import Course from "../models/Course.js";

export const getCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};

export const addCourse = async (req, res) => {
  const { title, description, instructor, duration } = req.body;
  const course = new Course({ title, description, instructor, duration });
  await course.save();
  res.status(201).json(course);
};
