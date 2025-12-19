const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');

// Create email transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    });
};

// @desc    Submit contact form
// @route   POST /api/contact/submit
// @access  Public
exports.submitContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Generate JWT token for customer
        const customerToken = jwt.sign(
            { 
                email,
                name,
                type: 'customer'
            },
            process.env.JWT_SECRET,
            { expiresIn: '90d' }
        );

        // Create contact entry
        const contact = await Contact.create({
            name,
            email,
            message,
            customerToken,
            ipAddress: req.ip || req.connection.remoteAddress,
            userAgent: req.get('user-agent')
        });

        // Send email notification
        try {
            const transporter = createTransporter();
            
            const mailOptions = {
                from: process.env.EMAIL_FROM || '23.sudeepk@gmail.com',
                to: process.env.EMAIL_TO || '23.sudeepk@gmail.com',
                subject: `New Contact Form Submission from ${name}`,
                html: `
                    <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
                        <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                            <h2 style="color: #667eea; border-bottom: 2px solid #667eea; padding-bottom: 10px;">New Contact Form Submission</h2>
                            
                            <div style="margin: 20px 0;">
                                <p style="margin: 10px 0;"><strong style="color: #333;">Name:</strong> ${name}</p>
                                <p style="margin: 10px 0;"><strong style="color: #333;">Email:</strong> <a href="mailto:${email}" style="color: #667eea;">${email}</a></p>
                            </div>
                            
                            <div style="margin: 20px 0;">
                                <p style="margin: 10px 0;"><strong style="color: #333;">Message:</strong></p>
                                <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #667eea; margin-top: 10px;">
                                    ${message.replace(/\n/g, '<br>')}
                                </div>
                            </div>
                            
                            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; font-size: 12px; color: #666;">
                                <p><strong>Submission Details:</strong></p>
                                <p>Date: ${new Date().toLocaleString()}</p>
                                <p>IP Address: ${req.ip || req.connection.remoteAddress}</p>
                            </div>
                        </div>
                    </div>
                `,
                replyTo: email
            };

            await transporter.sendMail(mailOptions);
            console.log('✅ Email notification sent successfully');
        } catch (emailError) {
            console.error('⚠️  Email sending failed:', emailError.message);
            // Don't fail the request if email fails, just log it
        }

        res.status(201).json({
            success: true,
            message: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
            data: {
                id: contact._id,
                name: contact.name,
                email: contact.email,
                createdAt: contact.createdAt,
                customerToken: contact.customerToken
            }
        });
    } catch (error) {
        console.error('Contact submission error:', error);
        
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to submit message. Please try again later.'
        });
    }
};

// @desc    Get all contacts
// @route   GET /api/contact
// @access  Private (Admin)
exports.getAllContacts = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        const query = {};
        if (status) query.status = status;

        const contacts = await Contact.find(query)
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Contact.countDocuments(query);

        res.status(200).json({
            success: true,
            count: contacts.length,
            total,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            data: contacts
        });
    } catch (error) {
        console.error('Get contacts error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve contacts'
        });
    }
};

// @desc    Get single contact
// @route   GET /api/contact/:id
// @access  Private (Admin)
exports.getContactById = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.status(200).json({
            success: true,
            data: contact
        });
    } catch (error) {
        console.error('Get contact error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve contact'
        });
    }
};

// @desc    Update contact status
// @route   PATCH /api/contact/:id/status
// @access  Private (Admin)
exports.updateContactStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['unread', 'read', 'replied'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            });
        }

        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Contact status updated',
            data: contact
        });
    } catch (error) {
        console.error('Update contact error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update contact'
        });
    }
};

// @desc    Delete contact
// @route   DELETE /api/contact/:id
// @access  Private (Admin)
exports.deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Contact deleted successfully'
        });
    } catch (error) {
        console.error('Delete contact error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete contact'
        });
    }
};
