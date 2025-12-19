const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('./models/Admin');

dotenv.config();

async function resetAdmin() {
    try {
        const MONGODB_URI = process.env.MONGODB_URI;
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        
        // Delete existing admin
        const deleted = await Admin.deleteMany({ username: 'sudeepk' });
        console.log(`🗑️  Deleted ${deleted.deletedCount} existing admin(s)`);
        
        // Create new admin
        const admin = await Admin.create({
            username: 'sudeepk',
            email: '23.sudeepk@gmail.com',
            password: 'Admin@123456',
            role: 'superadmin'
        });
        
        console.log('\n✅ Admin created successfully:');
        console.log('   Username:', admin.username);
        console.log('   Email:', admin.email);
        console.log('   Role:', admin.role);
        console.log('\n🔑 Login credentials:');
        console.log('   Username: sudeepk');
        console.log('   Password: Admin@123456');
        
        await mongoose.connection.close();
        console.log('\n✅ Done!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

resetAdmin();
