import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import Category from '../models/Category.js';
import Skill from '../models/Skill.js';
import User from '../models/User.js';
import Profile from '../models/Profile.js';
import bcrypt from 'bcryptjs';

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skillswap';

const categories = [
  { name: 'Programming', icon: '💻', description: 'Software development and coding skills' },
  { name: 'Design', icon: '🎨', description: 'UI/UX, graphic design, and visual arts' },
  { name: 'Marketing', icon: '📢', description: 'Digital marketing, SEO, and social media' },
  { name: 'Languages', icon: '🗣️', description: 'Foreign language learning and teaching' },
  { name: 'Music', icon: '🎵', description: 'Music theory, instruments, and production' },
  { name: 'Photography', icon: '📸', description: 'Photography, videography, and editing' },
  { name: 'Business', icon: '💼', description: 'Entrepreneurship, finance, and management' },
  { name: 'Health & Fitness', icon: '💪', description: 'Yoga, fitness, nutrition, and wellness' },
];

const skillsData = [
  // Programming
  { name: 'JavaScript', category: 'Programming', description: 'Modern JS including ES6+' },
  { name: 'Python', category: 'Programming', description: 'Python programming and scripting' },
  { name: 'React', category: 'Programming', description: 'React.js frontend development' },
  { name: 'Node.js', category: 'Programming', description: 'Backend development with Node.js' },
  { name: 'MongoDB', category: 'Programming', description: 'NoSQL database design' },
  { name: 'TypeScript', category: 'Programming', description: 'Typed JavaScript' },
  { name: 'Flutter', category: 'Programming', description: 'Cross-platform mobile development' },
  { name: 'Machine Learning', category: 'Programming', description: 'ML algorithms and models' },
  // Design
  { name: 'Figma', category: 'Design', description: 'UI/UX design with Figma' },
  { name: 'Adobe Photoshop', category: 'Design', description: 'Photo editing and manipulation' },
  { name: 'Illustrator', category: 'Design', description: 'Vector graphics and illustration' },
  { name: 'UI/UX Design', category: 'Design', description: 'User interface and experience design' },
  // Marketing
  { name: 'SEO', category: 'Marketing', description: 'Search engine optimization' },
  { name: 'Content Writing', category: 'Marketing', description: 'Blog and social media content' },
  { name: 'Social Media Marketing', category: 'Marketing', description: 'Instagram, Twitter, LinkedIn strategy' },
  { name: 'Google Ads', category: 'Marketing', description: 'PPC advertising with Google Ads' },
  // Languages
  { name: 'English', category: 'Languages', description: 'English speaking and writing' },
  { name: 'Spanish', category: 'Languages', description: 'Spanish for beginners and beyond' },
  { name: 'French', category: 'Languages', description: 'French language basics to fluency' },
  { name: 'Mandarin', category: 'Languages', description: 'Mandarin Chinese basics' },
  // Music
  { name: 'Guitar', category: 'Music', description: 'Acoustic and electric guitar' },
  { name: 'Piano', category: 'Music', description: 'Classical and modern piano' },
  { name: 'Music Production', category: 'Music', description: 'DAW, mixing, and mastering' },
  // Photography
  { name: 'Portrait Photography', category: 'Photography', description: 'Studio and outdoor portraits' },
  { name: 'Video Editing', category: 'Photography', description: 'Premier Pro, DaVinci Resolve' },
  // Business
  { name: 'Excel & Data Analysis', category: 'Business', description: 'Spreadsheets and business analytics' },
  { name: 'Public Speaking', category: 'Business', description: 'Presentation and communication skills' },
  // Health
  { name: 'Yoga', category: 'Health & Fitness', description: 'Hatha and Vinyasa yoga' },
  { name: 'Nutrition Planning', category: 'Health & Fitness', description: 'Diet planning and meal prep' },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data (keep existing users if re-seeding)
    await Category.deleteMany({});
    await Skill.deleteMany({});

    // Seed categories
    const insertedCategories = await Category.insertMany(categories);
    const categoryMap = {};
    insertedCategories.forEach((cat) => {
      categoryMap[cat.name] = cat._id;
    });
    console.log(`✅ Seeded ${insertedCategories.length} categories`);

    // Seed skills
    const skillsToInsert = skillsData.map((s) => ({
      name: s.name,
      categoryId: categoryMap[s.category],
      description: s.description,
      isVerified: true,
    }));
    const insertedSkills = await Skill.insertMany(skillsToInsert);
    console.log(`✅ Seeded ${insertedSkills.length} skills`);

    // Create admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@skillswap.com' });
    if (!adminExists) {
      const hashedPwd = await bcrypt.hash('admin123', 12);
      const admin = await User.create({
        name: 'Admin',
        email: 'admin@skillswap.com',
        password: hashedPwd,
        role: 'admin',
        isVerified: true,
      });
      await Profile.create({ userId: admin._id });
      console.log('\u2705 Admin user created: admin@skillswap.com / admin123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create a demo user
    const demoExists = await User.findOne({ email: 'demo@skillswap.com' });
    if (!demoExists) {
      const hashedPwd = await bcrypt.hash('demo123', 12);
      const demo = await User.create({
        name: 'Demo User',
        email: 'demo@skillswap.com',
        password: hashedPwd,
        role: 'user',
        isVerified: true,
      });
      const skillIds = insertedSkills.slice(0, 3).map((s) => s._id);
      const learnIds = insertedSkills.slice(8, 11).map((s) => s._id);
      await Profile.create({
        userId: demo._id,
        bio: 'Passionate developer who loves learning new skills and sharing knowledge!',
        location: 'Mumbai, India',
        availability: ['weekends', 'evenings'],
        experienceLevel: 'intermediate',
        canTeachSkills: skillIds,
        wantToLearnSkills: learnIds,
        onlineMode: true,
        ratingAverage: 4.5,
        totalRatings: 12,
      });
      console.log('✅ Demo user created: demo@skillswap.com / demo123');
    }

    console.log('\n🎉 Seeding complete!');
    console.log('\nCredentials:');
    console.log('  Admin: admin@skillswap.com / admin123');
    console.log('  Demo:  demo@skillswap.com  / demo123');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
