import { Router } from 'express';
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} from '../controllers/studentController.js';
import { validateObjectId } from '../middleware/validateObjectId.js';

const router = Router();

router.route('/').get(getStudents).post(createStudent);

router
  .route('/:id')
  .get(validateObjectId, getStudentById)
  .put(validateObjectId, updateStudent)
  .delete(validateObjectId, deleteStudent);

export default router;
