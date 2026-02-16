const Event = require('../models/Event');
const Registration = require('../models/Registration');
const mongoose = require('mongoose');

// 1. Admin: Create a new event
exports.createEvent = async (req, res) => {
    try {
        // Add endDate to this destructuring line
        const { title, description, startTime, endDate, venue, category, minCgpa } = req.body;
        
        if (!title || !description || !startTime || !endDate || !venue) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const newEvent = new Event({ 
            title, 
            description, 
            startTime, 
            endDate, // Ensure this is saved
            venue, 
            category, 
            minCgpa 
        });
        
        const savedEvent = await newEvent.save();
        res.status(201).json(savedEvent);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
};

// REPLACE THIS FUNCTION IN eventController.js
exports.getAllEvents = async (req, res) => {
    try {
        // Change sort from { startTime: 1 } to { _id: -1 }
        // -1 means "Descending" (Newest First)
        const events = await Event.find().sort({ _id: -1 }); 
        res.status(200).json(events);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. Student: Register for an event
exports.registerForEvent = async (req, res) => {
    try {
        const { studentId, studentName, deptNo, eventId, email, contact, cgpa } = req.body;

        if (!deptNo || !email || !contact || !cgpa) {
            return res.status(400).json({ error: "Missing required details." });
        }

        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ error: "Event not found" });

        if (parseFloat(cgpa) < event.minCgpa) {
            return res.status(400).json({ error: `Not eligible! Min CGPA: ${event.minCgpa}` });
        }

        const newRegistration = new Registration({
            studentId, studentName, deptNo, email, contact,
            cgpa: parseFloat(cgpa), eventId, eventTitle: event.title
        });

        await newRegistration.save();
        res.status(201).json({ message: "Registered successfully" });
    } catch (err) {
        res.status(500).json({ error: "Registration failed" });
    }
};

// 4. Student: Get my personal registrations
exports.getMyEvents = async (req, res) => {
    try {
        const { studentId } = req.params;
        const decodedId = decodeURIComponent(studentId);
        const myRegs = await Registration.find({ studentId: decodedId }).populate('eventId');
        res.status(200).json(myRegs);
    } catch (err) {
        res.status(500).json({ error: "Could not fetch your events" });
    }
};

// 5. Student: Cancel a registration
exports.cancelRegistration = async (req, res) => {
    try {
        const { registrationId } = req.params;
        await Registration.findByIdAndDelete(registrationId);
        res.status(200).json({ message: "Registration cancelled" });
    } catch (err) {
        res.status(500).json({ error: "Could not cancel" });
    }
};

// 6. Admin: Get attendees for an event
exports.getEventAttendees = async (req, res) => {
    try {
        const { eventId } = req.params;
        const attendees = await Registration.find({ eventId }).select('studentName deptNo eventTitle registeredAt');
        res.status(200).json(attendees);
    } catch (err) {
        res.status(500).json({ error: "Could not fetch attendees" });
    }
};

// 7. Admin: Delete event
exports.deleteEvent = async (req, res) => {
    try {
        const { eventId } = req.params;
        await Event.findByIdAndDelete(eventId);
        await Registration.deleteMany({ eventId }); 
        res.status(200).json({ message: "Event and registrations deleted" });
    } catch (err) {
        res.status(500).json({ error: "Delete failed" });
    }
};