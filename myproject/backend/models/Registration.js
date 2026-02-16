const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
    studentId: { type: String, required: true },
    studentName: { type: String, required: true },
    deptNo: { type: String, required: true },
    email: { type: String, required: true },   // Added for Change 4
    contact: { type: String, required: true }, // Added for Change 4
    cgpa: { type: Number, required: true },    // Added for Change 9
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    eventTitle: { type: String, required: true },
    registeredAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Registration', registrationSchema);