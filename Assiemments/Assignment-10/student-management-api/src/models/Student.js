import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    rollNo: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [15, 'Age must be at least 15'],
      max: [100, 'Age cannot exceed 100'],
      validate: {
        validator: Number.isInteger,
        message: 'Age must be an integer'
      }
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      trim: true,
      default: 'B.Tech'
    },
    branch: {
      type: String,
      trim: true,
      default: 'CSE'
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email address']
    }
  },
  {
    collection: 'students',
    timestamps: true,
    versionKey: false
  }
);

studentSchema.index({ name: 'text', course: 'text', branch: 'text' });

const Student = mongoose.model('Student', studentSchema);

export default Student;
