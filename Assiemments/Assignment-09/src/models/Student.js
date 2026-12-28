import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true
    },
    rollNo: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'Student age is required'],
      min: [15, 'Age must be at least 15'],
      max: [100, 'Age cannot exceed 100'],
      validate: {
        validator: Number.isInteger,
        message: 'Age must be a whole number'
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
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    }
  },
  {
    collection: 'students',
    timestamps: true,
    versionKey: false
  }
);

const Student = mongoose.model('Student', studentSchema);

export default Student;
