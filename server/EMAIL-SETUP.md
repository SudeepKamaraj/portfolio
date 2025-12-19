# Email Configuration Guide

## Setup Gmail for Nodemailer

To receive contact form submissions via email, follow these steps:

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security**
3. Enable **2-Step Verification** if not already enabled

### Step 2: Generate App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select **Mail** and **Other (Custom name)**
3. Enter "Portfolio Contact Form" as the name
4. Click **Generate**
5. Copy the 16-character password (remove spaces)

### Step 3: Update .env File
Open `server/.env` and replace the email configuration:

```env
# Email Configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=23.sudeepk@gmail.com
EMAIL_PASSWORD=your-16-char-app-password-here
EMAIL_FROM=23.sudeepk@gmail.com
EMAIL_TO=23.sudeepk@gmail.com
```

Replace `your-16-char-app-password-here` with the app password you generated.

### Step 4: Restart Server
After updating the .env file, restart your server:
```bash
cd server
node server.js
```

## Testing
1. Open your portfolio website
2. Fill out the contact form
3. Submit the form
4. Check your email inbox at 23.sudeepk@gmail.com

## Troubleshooting

### "Invalid login" error
- Make sure you're using an **App Password**, not your regular Gmail password
- Verify 2-Factor Authentication is enabled
- Double-check the EMAIL_USER matches your Gmail address

### No email received
- Check your spam/junk folder
- Verify the EMAIL_TO address in .env is correct
- Check server console for error messages

### Less Secure Apps (Legacy)
If app passwords don't work, you can enable "Less secure app access":
1. Go to: https://myaccount.google.com/lesssecureapps
2. Turn on "Allow less secure apps"
⚠️ **Not recommended for security reasons**

## Alternative Email Services

### Using Outlook/Hotmail
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
```

### Using SendGrid (Recommended for Production)
1. Sign up at https://sendgrid.com/
2. Generate API Key
3. Update .env:
```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASSWORD=your-sendgrid-api-key
```

## Email Template
When someone submits the contact form, you'll receive an email with:
- Sender's name
- Sender's email (you can reply directly)
- Message content
- Submission timestamp
- IP address (for security)

The email will be formatted in a professional HTML template.
