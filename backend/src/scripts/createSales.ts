import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import { hashPassword } from '../utils/passwordUtils';

// Load environment variables
dotenv.config();

interface SalesUserData {
  email: string;
  password: string;
  name: string;
  role: 'sales';
  department: string;
  designation: string;
  phone_number?: string;
}

const createSalesUser = async (): Promise<void> => {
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

    // Sales user data (with custom overrides)
    const salesData: SalesUserData = {
      email: customEmail || 'sales@gmail.com',
      password: customPassword || 'salessales',
      name: customName || 'Sales Agent',
      role: 'sales',
      department: customDepartment || 'Sales',
      designation: customDesignation || 'Sales Representative',
      phone_number: customPhone || '+1234567891'
    };

    if (customEmail || customPassword || customName) {
      console.log('🔧 Using custom sales credentials...');
    }

    // Check if sales user already exists
    const existingSales = await User.findOne({ email: salesData.email });
    if (existingSales) {
      console.log('❌ Sales user already exists with email:', salesData.email);
      console.log('User details:', {
        name: existingSales.name,
        email: existingSales.email,
        role: existingSales.role,
        is_active: existingSales.is_active
      });
      return;
    }

    // Hash the password
    const hashedPassword = await hashPassword(salesData.password);

    // Create sales user
    const salesUser = new User({
      email: salesData.email,
      password: hashedPassword,
      name: salesData.name,
      role: salesData.role,
      department: salesData.department,
      designation: salesData.designation,
      phone_number: salesData.phone_number,
      is_active: true
    });

    await salesUser.save();

    console.log('✅ Sales user created successfully!');
    console.log('Sales credentials:');
    console.log('📧 Email:', salesData.email);
    console.log('🔑 Password:', salesData.password);
    console.log('👤 Name:', salesData.name);
    console.log('🏢 Department:', salesData.department);
    console.log('💼 Designation:', salesData.designation);
    console.log('\n⚠️  Please change the default password after first login!');

  } catch (error: any) {
    console.error('❌ Error creating sales user:', error.message);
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
createSalesUser().catch((error) => {
  console.error('Script failed:', error);
  process.exit(1);
});
