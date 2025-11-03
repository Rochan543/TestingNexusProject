import dotenv from 'dotenv';
dotenv.config();

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

import bcrypt from 'bcryptjs';

async function seed() {
  try {
    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.admin.upsert({
      where: { username: 'admin' },
      update: {},
      create: {
        username: 'admin',
        email: 'admin@rktechgroup.com',
        password: hashedPassword,
        role: 'admin'
      }
    });
    console.log('Created admin user:', admin);

    // Create services
    const services = [
      {
        title: 'Portfolio Making',
        description: 'Create professional portfolios for students and professionals with modern designs and responsive layouts.',
        icon: '💼',
        features: 'Custom Design, Responsive Layout, SEO Optimization, Fast Loading'
      },
      {
        title: 'Website Making',
        description: 'Build fully functional responsive websites using latest technologies and best practices.',
        icon: '🌐',
        features: 'Modern Tech Stack, Mobile Responsive, SEO Friendly, Performance Optimized'
      },
      {
        title: 'AI Agents Making',
        description: 'Design custom AI chatbots and virtual assistants for business needs using cutting-edge AI technologies.',
        icon: '🤖',
        features: 'Custom AI Models, Natural Language Processing, 24/7 Support, Integration Ready'
      },
      {
        title: 'Support for Projects',
        description: 'Provide coding and documentation support for college and freelance projects with expert guidance.',
        icon: '🛠️',
        features: 'Expert Guidance, Code Review, Documentation, Best Practices'
      },
      {
        title: 'Projects Help',
        description: 'Assist with project building, debugging, and final-year submissions from start to finish.',
        icon: '📚',
        features: 'Project Planning, Debugging, Testing, Deployment Support'
      },
      {
        title: 'Exam Support',
        description: 'Offer mock tests, certification guidance, and preparation materials for career advancement.',
        icon: '🎓',
        features: 'Mock Tests, Study Materials, Certification Guidance, Career Counseling'
      }
    ];

    for (const service of services) {
      await prisma.service.create({
        data: service
      });
    }
    console.log('Created services');

    // Create sample jobs
    const jobs = [
      {
        title: 'Frontend Developer',
        company: 'TechCorp Solutions',
        location: 'Bangalore, India',
        salary: '₹8-12 LPA',
        description: 'Looking for an experienced frontend developer with React and Next.js expertise.',
        applyUrl: 'https://example.com/apply/frontend-dev'
      },
      {
        title: 'Full Stack Developer',
        company: 'Digital Innovations',
        location: 'Mumbai, India',
        salary: '₹12-18 LPA',
        description: 'Join our team to build amazing web applications using modern technologies.',
        applyUrl: 'https://example.com/apply/fullstack-dev'
      },
      {
        title: 'AI/ML Engineer',
        company: 'FutureTech AI',
        location: 'Pune, India',
        salary: '₹15-25 LPA',
        description: 'Exciting opportunity to work on cutting-edge AI and machine learning projects.',
        applyUrl: 'https://example.com/apply/ai-ml-engineer'
      },
      {
        title: 'React Developer',
        company: 'StartupHub',
        location: 'Remote',
        salary: '₹10-15 LPA',
        description: 'Remote position for experienced React developers to join our growing team.',
        applyUrl: 'https://example.com/apply/react-dev'
      },
      {
        title: 'UI/UX Designer',
        company: 'Creative Studios',
        location: 'Delhi, India',
        salary: '₹6-10 LPA',
        description: 'Creative UI/UX designer needed for innovative web and mobile projects.',
        applyUrl: 'https://example.com/apply/ui-ux-designer'
      }
    ];

    for (const job of jobs) {
      await prisma.job.create({
        data: job
      });
    }
    console.log('Created jobs');

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
