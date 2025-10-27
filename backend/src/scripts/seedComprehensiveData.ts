#!/usr/bin/env node

/**
 * Comprehensive Database Seeding Script
 * Seeds all models with realistic dummy data
 */

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { 
  User, Customer, Lead, Project, ProjectService, ProjectServiceMapping,
  Goal, Task, File, Upsell, Message, MessageAttachment,
  Notification, NotificationType, BusinessDirectory, ActivityLog
} from '../models';

// Load environment variables
dotenv.config();

// Seed comprehensive data
async function seedComprehensiveData(): Promise<void> {
  try {
    console.log('🌱 Starting comprehensive data seeding...');
    
    await connectDatabase();
    
    // 1. Seed Users (Employees)
    const users = await seedUsers();
    console.log('✅ Users seeded');
    
    // 2. Seed Customers
    const customers = await seedCustomers();
    console.log('✅ Customers seeded');
    
    // 3. Seed Services (Company Services Catalog)
    const services = await seedServices();
    console.log('✅ Services seeded');
    
    // 4. Seed Leads
    const leads = await seedLeads(users, customers);
    console.log('✅ Leads seeded');
    
    // 5. Seed Projects
    const projects = await seedProjects(users, customers);
    console.log('✅ Projects seeded');
    
    // 6. Seed Project-Service Mappings
    await seedProjectServiceMappings(projects, services);
    console.log('✅ Project-Service mappings seeded');
    
    // 7. Seed Goals
    const goals = await seedGoals(projects, users);
    console.log('✅ Goals seeded');
    
    // 8. Seed Tasks
    const tasks = await seedTasks(projects, goals, users);
    console.log('✅ Tasks seeded');
    
    // 9. Seed Files
    await seedFiles(projects, tasks, users);
    console.log('✅ Files seeded');
    
    // 10. Seed Upsells
    await seedUpsells(projects, services);
    console.log('✅ Upsells seeded');
    
    // 11. Seed Messages
    await seedMessages(users);
    console.log('✅ Messages seeded');
    
    // 12. Seed Business Directory
    await seedBusinessDirectory(users);
    console.log('✅ Business Directory seeded');
    
    // 13. Seed Notifications
    await seedNotifications(users);
    console.log('✅ Notifications seeded');
    
    console.log('🎉 Comprehensive data seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  } finally {
    await disconnectDatabase();
  }
}

// Seed Users (Company Employees)
async function seedUsers() {
  const userData = [
    {
      email: 'admin@logiccamp.com',
      password: 'admin123',
      role: 'admin',
      name: 'System Administrator',
      phone_number: '+1-555-0100',
      department: 'IT',
      designation: 'System Admin',
      is_active: true
    },
    {
      email: 'john.manager@logiccamp.com',
      password: 'manager123',
      role: 'manager',
      name: 'John Manager',
      phone_number: '+1-555-0101',
      department: 'Management',
      designation: 'Project Manager',
      is_active: true
    },
    {
      email: 'sarah.sales@logiccamp.com',
      password: 'sales123',
      role: 'sales',
      name: 'Sarah Wilson',
      phone_number: '+1-555-0200',
      department: 'Sales',
      designation: 'Sales Manager',
      is_active: true
    },
    {
      email: 'mike.tech@logiccamp.com',
      password: 'tech123',
      role: 'tech',
      name: 'Mike Rodriguez',
      phone_number: '+1-555-0300',
      department: 'Engineering',
      designation: 'Senior Developer',
      is_active: true
    },
    {
      email: 'emily.support@logiccamp.com',
      password: 'support123',
      role: 'support',
      name: 'Emily Chen',
      phone_number: '+1-555-0400',
      department: 'Support',
      designation: 'Support Specialist',
      is_active: true
    }
  ];

  const users = [];
  for (const data of userData) {
    // Hash the password before storing
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);
    console.log(`🔐 Hashing password for ${data.email}`);
    
    const userDataWithHashedPassword = {
      ...data,
      password: hashedPassword
    };
    
    const user = await User.findOneAndUpdate(
      { email: data.email },
      userDataWithHashedPassword,
      { upsert: true, new: true }
    );
    users.push(user);
  }
  
  return users;
}

// Seed Customers
async function seedCustomers() {
  const customerData = [
    {
      name: 'John Smith',
      company_name: 'TechCorp Inc',
      email: 'john@techcorp.com',
      phone_number: '+1-555-1001',
      status: 'active',
      notes: 'Enterprise client, high priority'
    },
    {
      name: 'Maria Garcia',
      company_name: 'StartupXYZ',
      email: 'maria@startupxyz.com',
      phone_number: '+1-555-1002',
      status: 'active',
      notes: 'Growing startup, potential for expansion'
    },
    {
      name: 'David Johnson',
      company_name: 'RetailPlus LLC',
      email: 'david@retailplus.com',
      phone_number: '+1-555-1003',
      status: 'active',
      notes: 'E-commerce focused business'
    }
  ];

  const customers = [];
  for (const data of customerData) {
    const customer = await Customer.findOneAndUpdate(
      { email: data.email },
      data,
      { upsert: true, new: true }
    );
    customers.push(customer);
  }
  
  return customers;
}

// Seed Services (Company Service Catalog)
async function seedServices() {
  const serviceData = [
    {
      service_name: 'Web Development',
      service_description: 'Custom website and web application development using modern technologies',
      is_active: true
    },
    {
      service_name: 'Mobile App Development',
      service_description: 'Native and cross-platform mobile application development',
      is_active: true
    },
    {
      service_name: 'E-commerce Solutions',
      service_description: 'Complete e-commerce platform development with payment integration',
      is_active: true
    },
    {
      service_name: 'Digital Marketing',
      service_description: 'SEO optimization, social media marketing, and online advertising',
      is_active: true
    },
    {
      service_name: 'UI/UX Design',
      service_description: 'User interface and user experience design for digital products',
      is_active: true
    },
    {
      service_name: 'Cloud Infrastructure',
      service_description: 'Cloud deployment, DevOps, and infrastructure management',
      is_active: true
    }
  ];

  const services = [];
  for (const data of serviceData) {
    const service = await ProjectService.findOneAndUpdate(
      { service_name: data.service_name },
      data,
      { upsert: true, new: true }
    );
    services.push(service);
  }
  
  return services;
}

// Seed Leads
async function seedLeads(users: any[], customers: any[]) {
  const salesUser = users.find(u => u.role === 'sales');
  
  const leadData = [
    {
      agent_id: salesUser._id,
      customer_name: 'Jennifer Brown',
      company_name: 'InnovateTech Solutions',
      email: 'jennifer@innovatetech.com',
      phone_number: '+1-555-2001',
      status: 'new',
      priority: 'high',
      source: 'website',
      services: ['Web Development', 'Digital Marketing'],
      comments: 'Interested in complete digital transformation'
    },
    {
      agent_id: salesUser._id,
      customer_name: 'Robert Wilson',
      company_name: 'LocalBiz Co',
      email: 'robert@localbiz.com',
      phone_number: '+1-555-2002',
      status: 'contacted',
      priority: 'medium',
      source: 'referral',
      services: ['E-commerce Solutions'],
      comments: 'Looking to expand online presence'
    }
  ];

  const leads = [];
  for (const data of leadData) {
    const lead = await Lead.findOneAndUpdate(
      { email: data.email },
      data,
      { upsert: true, new: true }
    );
    leads.push(lead);
  }
  
  return leads;
}

// Seed Projects
async function seedProjects(users: any[], customers: any[]) {
  const manager = users.find(u => u.role === 'manager');
  const admin = users.find(u => u.role === 'admin');
  const support = users.find(u => u.role === 'support');
  
  const projectData = [
    {
      customer_id: customers[0]._id,
      manager_id: manager._id,
      support_id: support._id,
      name: 'TechCorp Enterprise Platform',
      description: 'Complete enterprise web platform with advanced features',
      status: 'in_progress',
      priority: 'high',
      total_amount: 50000,
      sale_price: 45000,
      monthly_recurring_amount: 2000,
      monthly_recurring_date: 15,
      end_date: new Date('2024-12-31')
    },
    {
      customer_id: customers[1]._id,
      manager_id: manager._id,
      support_id: support._id,
      name: 'StartupXYZ Mobile App',
      description: 'Cross-platform mobile application for startup',
      status: 'planning',
      priority: 'medium',
      total_amount: 25000,
      sale_price: 22000,
      end_date: new Date('2024-11-30')
    },
    {
      customer_id: customers[2]._id,
      manager_id: manager._id,
      support_id: support._id,
      name: 'RetailPlus E-commerce Store',
      description: 'Modern e-commerce platform with inventory management',
      status: 'review',
      priority: 'high',
      total_amount: 35000,
      sale_price: 32000,
      monthly_recurring_amount: 500,
      monthly_recurring_date: 1,
      end_date: new Date('2024-10-31')
    }
  ];

  const projects = [];
  for (const data of projectData) {
    const project = await Project.findOneAndUpdate(
      { name: data.name },
      data,
      { upsert: true, new: true }
    );
    projects.push(project);
  }
  
  return projects;
}

// Seed Project-Service Mappings
async function seedProjectServiceMappings(projects: any[], services: any[]) {
  const mappings = [
    // TechCorp Enterprise Platform - Web Dev + Cloud + UI/UX
    { project_id: projects[0]._id, service_id: services[0]._id }, // Web Development
    { project_id: projects[0]._id, service_id: services[4]._id }, // UI/UX Design
    { project_id: projects[0]._id, service_id: services[5]._id }, // Cloud Infrastructure
    
    // StartupXYZ Mobile App - Mobile + UI/UX
    { project_id: projects[1]._id, service_id: services[1]._id }, // Mobile App Development
    { project_id: projects[1]._id, service_id: services[4]._id }, // UI/UX Design
    
    // RetailPlus E-commerce - E-commerce + Digital Marketing
    { project_id: projects[2]._id, service_id: services[2]._id }, // E-commerce Solutions
    { project_id: projects[2]._id, service_id: services[3]._id }  // Digital Marketing
  ];

  for (const mapping of mappings) {
    await ProjectServiceMapping.findOneAndUpdate(
      { project_id: mapping.project_id, service_id: mapping.service_id },
      mapping,
      { upsert: true, new: true }
    );
  }
}

// Seed Goals
async function seedGoals(projects: any[], users: any[]) {
  const support = users.find(u => u.role === 'support');
  
  const goalData = [
    {
      project_id: projects[0]._id,
      support_employee_id: support._id,
      title: 'Frontend Development',
      description: 'Complete frontend development with React and TypeScript',
      status: 'in_progress',
      expected_revenue: 15000,
      project_amount: 15000,
      deadline: new Date('2024-11-15')
    },
    {
      project_id: projects[0]._id,
      support_employee_id: support._id,
      title: 'Backend API Development',
      description: 'RESTful API development with Node.js and MongoDB',
      status: 'todo',
      expected_revenue: 20000,
      project_amount: 20000,
      deadline: new Date('2024-12-01')
    },
    {
      project_id: projects[1]._id,
      support_employee_id: support._id,
      title: 'Mobile UI Design',
      description: 'User interface design for mobile application',
      status: 'completed',
      expected_revenue: 8000,
      project_amount: 8000,
      deadline: new Date('2024-10-15')
    }
  ];

  const goals = [];
  for (const data of goalData) {
    const goal = await Goal.findOneAndUpdate(
      { project_id: data.project_id, title: data.title },
      data,
      { upsert: true, new: true }
    );
    goals.push(goal);
  }
  
  return goals;
}

// Seed Tasks
async function seedTasks(projects: any[], goals: any[], users: any[]) {
  const techUser = users.find(u => u.role === 'tech');
  
  const taskData = [
    {
      project_id: projects[0]._id,
      goal_id: goals[0]._id,
      tech_employee_id: techUser._id,
      title: 'Setup React Project Structure',
      description: 'Initialize React project with TypeScript and configure build tools',
      status: 'completed',
      priority: 'high',
      est_time: 8,
      act_time: 6
    },
    {
      project_id: projects[0]._id,
      goal_id: goals[0]._id,
      tech_employee_id: techUser._id,
      title: 'Implement User Authentication',
      description: 'Create login/register functionality with JWT tokens',
      status: 'in_progress',
      priority: 'high',
      est_time: 16,
      act_time: 10
    },
    {
      project_id: projects[0]._id,
      goal_id: goals[1]._id,
      tech_employee_id: techUser._id,
      title: 'Database Schema Design',
      description: 'Design and implement MongoDB schemas',
      status: 'todo',
      priority: 'medium',
      est_time: 12,
      act_time: 0
    }
  ];

  const tasks = [];
  for (const data of taskData) {
    const task = await Task.findOneAndUpdate(
      { project_id: data.project_id, title: data.title },
      data,
      { upsert: true, new: true }
    );
    tasks.push(task);
  }
  
  return tasks;
}

// Seed Files
async function seedFiles(projects: any[], tasks: any[], users: any[]) {
  const admin = users.find(u => u.role === 'admin');
  const manager = users.find(u => u.role === 'manager');
  
  const fileData = [
    {
      project_id: projects[0]._id,
      name: 'project-requirements.pdf',
      path: '/uploads/projects/techcorp/requirements.pdf',
      size: 2048576,
      type: 'application/pdf',
      uploaded_by: admin._id
    },
    {
      project_id: projects[0]._id,
      name: 'design-mockups.zip',
      path: '/uploads/projects/techcorp/mockups.zip',
      size: 15728640,
      type: 'application/zip',
      uploaded_by: manager._id
    }
  ];

  for (const data of fileData) {
    await File.findOneAndUpdate(
      { project_id: data.project_id, name: data.name },
      data,
      { upsert: true, new: true }
    );
  }
}

// Seed Upsells
async function seedUpsells(projects: any[], services: any[]) {
  const upsellData = [
    {
      project_id: projects[0]._id,
      service_id: services[5]._id, // Cloud Infrastructure
      amount: 8000,
      payment_status: 'pending',
      comments: 'Advanced cloud infrastructure setup and monitoring'
    },
    {
      project_id: projects[1]._id,
      service_id: services[3]._id, // Digital Marketing
      amount: 3000,
      payment_status: 'paid',
      payment_date: new Date('2024-10-18'),
      comments: 'Additional digital marketing campaign for app launch'
    },
    {
      project_id: projects[2]._id,
      service_id: services[3]._id, // Digital Marketing
      amount: 5000,
      payment_status: 'failed',
      comments: 'SEO optimization package for e-commerce store'
    }
  ];

  for (const data of upsellData) {
    await Upsell.findOneAndUpdate(
      { project_id: data.project_id, service_id: data.service_id },
      data,
      { upsert: true, new: true }
    );
  }
}

// Seed Messages
async function seedMessages(users: any[]) {
  const admin = users.find(u => u.role === 'admin');
  const tech = users.find(u => u.role === 'tech');
  
  const messageData = [
    {
      sender_id: admin._id,
      content: 'Please provide status update on the TechCorp project',
      mentions: [tech._id],
      is_pinned: false,
      is_deleted: false,
      has_attachment: false
    },
    {
      sender_id: tech._id,
      content: 'Frontend development is 60% complete, on track for deadline',
      mentions: [admin._id],
      is_pinned: false,
      is_deleted: false,
      has_attachment: false
    }
  ];

  for (const data of messageData) {
    await Message.findOneAndUpdate(
      { sender_id: data.sender_id, content: data.content },
      data,
      { upsert: true, new: true }
    );
  }
}

// Seed Business Directory
async function seedBusinessDirectory(users: any[]) {
  const salesUser = users.find(u => u.role === 'sales');
  
  const directoryData = [
    {
      agent_id: salesUser._id,
      owner_name: 'Alex Thompson',
      business_name: 'Thompson Consulting',
      source: 'LinkedIn',
      email: 'alex@thompsonconsulting.com',
      phone_number: '+1-555-3001',
      status: 'prospecting',
      address: '123 Business Ave',
      country: 'USA',
      postal_code: '12345',
      industry: 'Consulting',
      website: 'https://thompsonconsulting.com'
    },
    {
      agent_id: salesUser._id,
      owner_name: 'Lisa Chang',
      business_name: 'Chang Digital Agency',
      source: 'Cold Call',
      email: 'lisa@changdigital.com',
      phone_number: '+1-555-3002',
      status: 'contacted',
      address: '456 Marketing St',
      country: 'USA',
      postal_code: '67890',
      industry: 'Digital Marketing',
      website: 'https://changdigital.com'
    }
  ];

  for (const data of directoryData) {
    await BusinessDirectory.findOneAndUpdate(
      { email: data.email },
      data,
      { upsert: true, new: true }
    );
  }
}

// Seed Notifications
async function seedNotifications(users: any[]) {
  // First ensure notification types exist
  await (NotificationType as any).seedDefaultTypes();
  
  const admin = users.find(u => u.role === 'admin');
  const tech = users.find(u => u.role === 'tech');
  
  const notificationData = [
    {
      user_id: admin._id,
      title: 'New Project Created',
      message: 'TechCorp Enterprise Platform project has been created',
      type: 'project_update',
      is_read: false
    },
    {
      user_id: tech._id,
      title: 'Task Assignment',
      message: 'You have been assigned to implement user authentication',
      type: 'task_assignment',
      is_read: false
    }
  ];

  for (const data of notificationData) {
    await Notification.findOneAndUpdate(
      { user_id: data.user_id, title: data.title },
      data,
      { upsert: true, new: true }
    );
  }
}

export { seedComprehensiveData };
export default seedComprehensiveData;

// CLI interface
if (require.main === module) {
  seedComprehensiveData()
    .then(() => {
      console.log('\n🎉 Comprehensive seeding completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Seeding failed:', error);
      process.exit(1);
    });
}
