const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/Admin');

dotenv.config();

const seedAdmin = async () => {
    try {
        console.log('🔄 Connecting to MongoDB Atlas...');
        
        // Connect to MongoDB Atlas
        const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';
        await mongoose.connect(MONGODB_URI);

        console.log('✅ MongoDB Connected Successfully');
        console.log(`📍 Database: ${mongoose.connection.name}`);

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ 
            username: process.env.ADMIN_USERNAME || 'sudeepk' 
        });

        if (existingAdmin) {
            console.log('⚠️  Admin already exists');
            console.log('   Username:', existingAdmin.username);
            console.log('   Email:', existingAdmin.email);
            await mongoose.connection.close();
            process.exit(0);
        }

        console.log('🔨 Creating admin user...');

        // Create admin
        const admin = await Admin.create({
            username: process.env.ADMIN_USERNAME || 'sudeepk',
            email: process.env.ADMIN_EMAIL || '23.sudeepk@gmail.com',
            password: process.env.ADMIN_PASSWORD || 'Admin@123456',
            role: 'superadmin'
        });

        console.log('\n✅ Admin created successfully:');
        console.log('   Username:', admin.username);
        console.log('   Email:', admin.email);
        console.log('   Role:', admin.role);
        console.log('\n⚠️  IMPORTANT: Change the default password after first login!');
        console.log('💡 Login at: admin.html with these credentials\n');

        await mongoose.connection.close();
        console.log('✅ Connection closed');
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error seeding admin:', error.message);
        
        if (error.message.includes('ENOTFOUND') || error.message.includes('timed out')) {
            console.error('\n💡 Connection Error - Check:');
            console.error('   1. MONGODB_URI is correct in .env file');
            console.error('   2. IP address is whitelisted in MongoDB Atlas');
            console.error('   3. Username and password are correct');
            console.error('   4. Internet connection is working');
        }
        
        await mongoose.connection.close().catch(() => {});
        process.exit(1);
    }
};

seedAdmin();
