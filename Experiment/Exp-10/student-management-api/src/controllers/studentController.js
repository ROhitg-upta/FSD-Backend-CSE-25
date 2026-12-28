import Student from '../models/Student.js';

const ALLOWED_FIELDS = ['name', 'rollNo', 'age', 'course', 'branch', 'email'];

function pickFields(body = {}) {
  const payload = {};
  for (const key of ALLOWED_FIELDS) {
    if (body[key] !== undefined) {
      payload[key] = body[key];
    }
  }
  return payload;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/students?course=B.Tech&minAge=20&search=rohit
export async function getStudents(req, res, next) {
  try {
    const filter = {};
    const { course, branch, minAge, search } = req.query;

    if (typeof course === 'string' && course.trim()) {
      filter.course = new RegExp(`^${escapeRegex(course.trim())}$`, 'i');
    }

    if (typeof branch === 'string' && branch.trim()) {
      filter.branch = new RegExp(`^${escapeRegex(branch.trim())}$`, 'i');
    }

    if (minAge !== undefined) {
      const parsedAge = Number(minAge);
      if (!Number.isInteger(parsedAge) || parsedAge < 0) {
        return res.status(400).json({
          success: false,
          error: 'minAge query parameter must be a non-negative integer'
        });
      }
      filter.age = { $gte: parsedAge };
    }

    if (typeof search === 'string' && search.trim()) {
      const pattern = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ name: pattern }, { rollNo: pattern }, { email: pattern }];
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/students/:id
export async function getStudentById(req, res, next) {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/students
export async function createStudent(req, res, next) {
  try {
    const student = await Student.create(pickFields(req.body));

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/students/:id
export async function updateStudent(req, res, next) {
  try {
    const updates = pickFields(req.body);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Provide at least one updatable field'
      });
    }

    const student = await Student.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/students/:id
export async function deleteStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: student
    });
  } catch (error) {
    next(error);
  }
}
