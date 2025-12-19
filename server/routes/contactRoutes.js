const express = require('express');
const router = express.Router();
const {
    submitContact,
    getAllContacts,
    getContactById,
    updateContactStatus,
    deleteContact
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

// Public route - Submit contact form
router.post('/submit', submitContact);

// Protected routes - Require authentication
router.get('/', protect, getAllContacts);
router.get('/:id', protect, getContactById);
router.patch('/:id/status', protect, updateContactStatus);
router.delete('/:id', protect, deleteContact);

module.exports = router;
