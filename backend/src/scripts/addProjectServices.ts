import mongoose from 'mongoose';
import Service from '../models/Service';
import ProjectService from '../models/ProjectService';

// Simple script to add default project services
const addProjectServices = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://127.0.0.1:27017/logic-camp');
    console.log('✅ Connected to MongoDB');

    // Default services to add
    const defaultServices = [
      {
        service_name: 'Web Development',
        service_description: 'Custom website and web application development using modern technologies like React, Node.js, and MongoDB',
        is_active: true
      },
      {
        service_name: 'Mobile App Development',
        service_description: 'Native and cross-platform mobile application development for iOS and Android platforms',
        is_active: true
      },
      {
        service_name: 'E-commerce Solutions',
        service_description: 'Complete e-commerce platform development with payment integration, inventory management, and admin panels',
        is_active: true
      },
      {
        service_name: 'Digital Marketing',
        service_description: 'SEO optimization, social media marketing, content creation, and online advertising campaigns',
        is_active: true
      },
      {
        service_name: 'UI/UX Design',
        service_description: 'User interface and user experience design for web and mobile applications with modern design principles',
        is_active: true
      }
    ];

    console.log('🌱 Adding default services...');

    // Add each service
    for (const serviceData of defaultServices) {
      try {
        // Check if service already exists
        const existingService = await ProjectService.findOne({ 
          service_name: serviceData.service_name 
        });

        if (existingService) {
          console.log(`⚠️  Service "${serviceData.service_name}" already exists, skipping...`);
          continue;
        }

        // Create new service
        const service = new ProjectService(serviceData);
        await service.save();
        console.log(`✅ Added service: ${serviceData.service_name}`);
      } catch (error: any) {
        console.error(`❌ Error adding service "${serviceData.service_name}":`, error.message);
      }
    }

    // Show all services in database
    const allServices = await Service.find({ is_active: true }).sort({ name: 1 });
    console.log(`\n📊 Total services in database: ${allServices.length}`);
    console.log('\n📋 All services:');
    allServices.forEach((service, index) => {
      console.log(`${index + 1}. ${service.name}`);
    });

    console.log('\n🎉 Project services setup completed!');
    
  } catch (error: any) {
    console.error('❌ Error:', error.message);
  } finally {
    // Close database connection
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
    process.exit(0);
  }
};

// Run the script
addProjectServices();
