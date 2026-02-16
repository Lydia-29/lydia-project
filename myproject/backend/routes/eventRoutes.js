const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

// Admin Routes
router.post('/create', eventController.createEvent);
router.delete('/delete/:eventId', eventController.deleteEvent);
router.get('/attendees/:eventId', eventController.getEventAttendees);

// Student Routes
router.get('/all', eventController.getAllEvents);
router.post('/register', eventController.registerForEvent);
router.get('/my-events/:studentId', eventController.getMyEvents);
router.delete('/cancel/:registrationId', eventController.cancelRegistration);

module.exports = router;