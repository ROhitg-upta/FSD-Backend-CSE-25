import mongoose from 'mongoose';
import Student from '../models/Student.js';

function pickStudentFields(body = {}) {
  const allowed = ['name', 'rollNo', 'age', 'course', 'branch', 'email'];
  const payload = {};

  for (const field of allowed) {
    if (body[field] !== undefined) {
      payload[field] = body[field];
    }
  }

  return payload;
}

// POST /students — Add a new student
export async function createStudent(req, res, next) {
  try {
    const payload = pickStudentFields(req.body);
    const student = await Student.create(payload);

    res.status(201).json({
      message: 'Student created successfully',
      data: student
    });
  } catch (error) {
    next(error);
  }
}

// GET /students — Retrieve all students
export async function getAllStudents(req, res, next) {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: students.length,
      data: students
    });
  } catch (error) {
    next(error);
  }
}

// GET /students/:id — Retrieve a single student by ID
export async function getStudentById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.status(200).json({ data: student });
  } catch (error) {
    next(error);
  }
}

// PUT /students/:id — Update a student by ID
export async function updateStudent(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const updates = pickStudentFields(req.body);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'Provide at least one field to update' });
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    });

    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.status(200).json({
      message: 'Student updated successfully',
      data: updatedStudent
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /students/:id — Delete a student by ID
export async function deleteStudent(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.status(200).json({
      message: 'Student deleted successfully',
      data: deletedStudent
    });
  } catch (error) {
    next(error);
  }
}
