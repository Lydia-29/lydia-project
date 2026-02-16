const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    startTime: { type: Date, required: true }, 
    endDate: { type: Date, required: true },   // ADD THIS LINE
    venue: { type: String, required: true },
    minCgpa: { type: Number, default: 0 },
    category: { type: String, required: true }
});

module.exports = mongoose.model('Event', EventSchema);