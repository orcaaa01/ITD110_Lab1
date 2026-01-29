const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    course: {
        type: String,
        required: [true, 'Course is required'],
        trim: true
    },
    units:{
        type: Number,
        required: [true, 'Units are required'],
        min: [0, 'Units cannot be negative'],
        max: [35, 'Units cannot exceed 35']
    },
    status: {
        type: String,
        enum: ['Underloaded', 'Normal', 'Overloaded'],
        default: 'Normal',
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
