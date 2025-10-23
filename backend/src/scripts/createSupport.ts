import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import { hashPassword } from '../utils/passwordUtils';

// Load environment variables
dotenv.config();

interface SupportUserData {
  email: string;
  password: string;
  name: string;
  role: 'support';
  department: string;
  designation: string;
  phone_number?: string;
}

const createSupportUser = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/logic-camp';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    // Handle command line arguments
    const args = process.argv.slice(2);
    const customEmail = args.find(arg => arg.startsWith('--email='))?.split('=')[1];
    const customPassword = args.find(arg => arg.startsWith('--password='))?.split('=')[1];
    const customName = args.find(arg => arg.startsWith('--name='))?.split('=')[1];
    const customDepartment = args.find(arg => arg.startsWith('--department='))?.split('=')[1];
    const customDesignation = args.find(arg => arg.startsWith('--designation='))?.split('=')[1];
    const customPhone = args.find(arg => arg.startsWith('--phone='))?.split('=')[1];

    // Support user data (with custom overrides)
    const supportData: SupportUserData = {
      email: customEmail || 'support@gmail.com',
      password: customPassword || 'supportsupport',
      name: customName || 'Support Manager',
      role: 'support',
      department: customDepartment || 'Customer Support',
      designation: customDesignation || 'Support Manager',
      phone_number: customPhone || '+1234567892'
    };

    if (customEmail || customPassword || customName) {
      console.log('🔧 Using custom support credentials...');
    }

    // Check if support user already exists
    const existingSupport = await User.findOne({ email: supportData.email });
    if (existingSupport) {
      console.log('❌ Support user already exists with email:', supportData.email);
      console.log('User details:', {
        name: existingSupport.name,
        email: existingSupport.email,
        role: existingSupport.role,
        is_active: existingSupport.is_active
      });
      return;
    }

    // Hash the password
    const hashedPassword = await hashPassword(supportData.password);

    // Create support user
    const supportUser = new User({
      email: supportData.email,
      password: hashedPassword,
      name: supportData.name,
      role: supportData.role,
      department: supportData.department,
      designation: supportData.designation,
      phone_number: supportData.phone_number,
      is_active: true
    });

    await supportUser.save();

    console.log('✅ Support user created successfully!');
    console.log('Support credentials:');
    console.log('📧 Email:', supportData.email);
    console.log('🔑 Password:', supportData.password);
    console.log('👤 Name:', supportData.name);
    console.log('🏢 Department:', supportData.department);
    console.log('💼 Designation:', supportData.designation);
    console.log('\n⚠️  Please change the default password after first login!');

  } catch (error: any) {
    console.error('❌ Error creating support user:', error.message);
    if (error.code === 11000) {
      console.error('Duplicate key error - user with this email already exists');
    }
  } finally {
    // Close the database connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  }
};

// Run the script
createSupportUser().catch((error) => {
  console.error('Script failed:', error);
  process.exit(1);
});
