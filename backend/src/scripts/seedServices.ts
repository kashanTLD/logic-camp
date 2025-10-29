import mongoose from 'mongoose';
import { connectDatabase, disconnectDatabase } from '../config/database';
import Service from '../models/Service';
import ProjectService from '../models/ProjectService';

const sampleServices = [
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

async function seedServices() {
  try {
    console.log('🌱 Starting services seeding...');
    
    // Connect to database
    await connectDatabase();
    console.log('✅ Connected to database');

    // Clear existing services (optional - remove this if you want to keep existing ones)
    // await ProjectService.deleteMany({});
    // console.log('🗑️ Cleared existing services');

    // Insert sample services
    for (const serviceData of sampleServices) {
      try {
        // Check if service already exists
        const existingService = await ProjectService.findOne({ 
          service_name: serviceData.service_name 
        });

        if (existingService) {
          console.log(`⚠️ Service "${serviceData.service_name}" already exists, skipping...`);
          continue;
        }

        // Create new service
        const service = new ProjectService(serviceData);
        await service.save();
        console.log(`✅ Created service: ${serviceData.service_name}`);
      } catch (error: any) {
        if (error.code === 11000) {
          console.log(`⚠️ Service "${serviceData.service_name}" already exists (duplicate key), skipping...`);
        } else {
          console.error(`❌ Error creating service "${serviceData.service_name}":`, error.message);
        }
      }
    }

    // Verify services were created
    const totalServices = await ProjectService.countDocuments({ is_active: true });
    console.log(`📊 Total active services in database: ${totalServices}`);

    // List all services
    const allServices = await Service.find({ is_active: true }).sort({ name: 1 });
    console.log('\n📋 Active services in catalog:');
    allServices.forEach((service, index) => {
      console.log(`${index + 1}. ${service.name}`);
      console.log(`   Description: ${service.description}`);
      console.log('');
    });

    console.log('🎉 Services seeding completed successfully!');
    
  } catch (error: any) {
    console.error('❌ Error seeding services:', error.message);
    process.exit(1);
  } finally {
    await disconnectDatabase();
    console.log('👋 Disconnected from database');
    process.exit(0);
  }
}

// Run the seeding function
if (require.main === module) {
  seedServices();
}

export default seedServices;
