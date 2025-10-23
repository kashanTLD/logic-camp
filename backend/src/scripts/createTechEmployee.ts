import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import { hashPassword } from '../utils/passwordUtils';

// Load environment variables
dotenv.config();

interface TechEmployeeData {
  email: string;
  password: string;
  name: string;
  role: 'tech';
  department: string;
  designation: string;
  phone_number?: string;
}

const createTechEmployee = async (): Promise<void> => {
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

    // Tech Employee data (with custom overrides)
    const techEmployeeData: TechEmployeeData = {
      email: customEmail || 'techemployee@gmail.com',
      password: customPassword || 'techemployee123',
      name: customName || 'Tech Employee',
      role: 'tech',
      department: customDepartment || 'Technology',
      designation: customDesignation || 'Software Developer',
      phone_number: customPhone || '+1234567892'
    };

    if (customEmail || customPassword || customName) {
      console.log('🔧 Using custom tech employee credentials...');
    }

    // Check if tech employee already exists
    const existingTechEmployee = await User.findOne({ email: techEmployeeData.email });
    if (existingTechEmployee) {
      console.log('❌ Tech Employee already exists with email:', techEmployeeData.email);
      console.log('User details:', {
        name: existingTechEmployee.name,
        email: existingTechEmployee.email,
        role: existingTechEmployee.role,
        designation: existingTechEmployee.designation,
        is_active: existingTechEmployee.is_active
      });
      return;
    }

    // Hash the password
    const hashedPassword = await hashPassword(techEmployeeData.password);

    // Create tech employee
    const techEmployee = new User({
      email: techEmployeeData.email,
      password: hashedPassword,
      name: techEmployeeData.name,
      role: techEmployeeData.role,
      department: techEmployeeData.department,
      designation: techEmployeeData.designation,
      phone_number: techEmployeeData.phone_number,
      is_active: true
    });

    await techEmployee.save();

    console.log('✅ Tech Employee created successfully!');
    console.log('🧑‍💻 Tech Employee credentials:');
    console.log('📧 Email:', techEmployeeData.email);
    console.log('🔑 Password:', techEmployeeData.password);
    console.log('👤 Name:', techEmployeeData.name);
    console.log('🏢 Department:', techEmployeeData.department);
    console.log('💼 Designation:', techEmployeeData.designation);
    console.log('📱 Phone:', techEmployeeData.phone_number);
    console.log('\n🎯 You can now login to the Tech Employee Dashboard at:');
    console.log('🌐 URL: http://localhost:3000/tech-employee/login');
    console.log('\n⚠️  Please change the default password after first login!');

  } catch (error: any) {
    console.error('❌ Error creating tech employee:', error.message);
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
createTechEmployee().catch((error) => {
  console.error('Script failed:', error);
  process.exit(1);
});
