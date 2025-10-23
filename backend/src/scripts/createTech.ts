import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import { hashPassword } from '../utils/passwordUtils';

// Load environment variables
dotenv.config();

interface TechUserData {
  email: string;
  password: string;
  name: string;
  role: 'tech';
  department: string;
  designation: string;
  phone_number?: string;
}

const createTechUser = async (): Promise<void> => {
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

    // Tech user data (with custom overrides)
    const techData: TechUserData = {
      email: customEmail || 'tech@gmail.com',
      password: customPassword || 'techtech',
      name: customName || 'Tech Manager',
      role: 'tech',
      department: customDepartment || 'Technology',
      designation: customDesignation || 'Tech Manager',
      phone_number: customPhone || '+1234567891'
    };

    if (customEmail || customPassword || customName) {
      console.log('🔧 Using custom tech credentials...');
    }

    // Check if tech user already exists
    const existingTech = await User.findOne({ email: techData.email });
    if (existingTech) {
      console.log('❌ Tech user already exists with email:', techData.email);
      console.log('User details:', {
        name: existingTech.name,
        email: existingTech.email,
        role: existingTech.role,
        is_active: existingTech.is_active
      });
      return;
    }

    // Hash the password
    const hashedPassword = await hashPassword(techData.password);

    // Create tech user
    const techUser = new User({
      email: techData.email,
      password: hashedPassword,
      name: techData.name,
      role: techData.role,
      department: techData.department,
      designation: techData.designation,
      phone_number: techData.phone_number,
      is_active: true
    });

    await techUser.save();

    console.log('✅ Tech user created successfully!');
    console.log('Tech credentials:');
    console.log('📧 Email:', techData.email);
    console.log('🔑 Password:', techData.password);
    console.log('👤 Name:', techData.name);
    console.log('🏢 Department:', techData.department);
    console.log('💼 Designation:', techData.designation);
    console.log('\n⚠️  Please change the default password after first login!');

  } catch (error: any) {
    console.error('❌ Error creating tech user:', error.message);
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
createTechUser().catch((error) => {
  console.error('Script failed:', error);
  process.exit(1);
});
