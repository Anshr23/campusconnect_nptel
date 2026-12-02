const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const Notification = require('../models/Notification');
const { connectDB } = require('../config/db');

const seed = async () => {
  console.log('🌱 Starting CampusConnect Database Seeding...');
  await connectDB();

  try {
    // Clear existing data
    await User.deleteMany({});
    await Event.deleteMany({});
    await Registration.deleteMany({});
    await Notification.deleteMany({});

    console.log('🧹 Cleared existing database records.');

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    // 1. Create Users
    const usersToCreate = [
      {
        name: 'Ansh Rai',
        email: 'ansh.student@mait.ac.in',
        password: passwordHash,
        role: 'student',
        department: 'AIML',
        studentId: '161154802723',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'ACM Club Lead',
        email: 'acm.admin@mait.ac.in',
        password: passwordHash,
        role: 'club_admin',
        department: 'CSE',
        clubName: 'ACM Student Chapter',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'Robotics Society Lead',
        email: 'robotics.admin@mait.ac.in',
        password: passwordHash,
        role: 'club_admin',
        department: 'ECE',
        clubName: 'Robotics & Automation Society',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'Dr. Neetu Garg',
        email: 'neetu.faculty@mait.ac.in',
        password: passwordHash,
        role: 'faculty',
        department: 'CSE',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
      }
    ];

    const createdUsers = [];
    for (const u of usersToCreate) {
      const created = await User.create(u);
      createdUsers.push(created);
    }
    console.log(`👤 Created ${createdUsers.length} seed users.`);

    const studentUser = createdUsers.find(u => u.role === 'student');
    const acmLead = createdUsers.find(u => u.email === 'acm.admin@mait.ac.in');
    const roboticsLead = createdUsers.find(u => u.email === 'robotics.admin@mait.ac.in');
    const facultyUser = createdUsers.find(u => u.role === 'faculty');

    // 2. Create Events
    const eventsToCreate = [
      {
        title: 'HackMAIT 2026 - 36-Hour National Hackathon',
        description: 'Join over 100 passionate engineering developers to solve real-world problems in AI, Web3, Smart Cities, and HealthTech. Food, swags, mentorship, and cash prizes worth ₹1,00,000!',
        category: 'Hackathon',
        organizerClub: 'ACM Student Chapter',
        clubAdmin: acmLead._id,
        date: '2026-11-20',
        startTime: '09:00 AM',
        endTime: '09:00 PM (Next Day)',
        venue: 'Main Auditorium & CS Labs 1-4',
        capacity: 120,
        registeredCount: 48,
        registrationDeadline: '2026-11-18',
        bannerUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1000&auto=format&fit=crop&q=80',
        status: 'approved',
        approvalNotes: 'Approved by Dr. Neetu Garg. Necessary lab access and network permissions granted.',
        approvedBy: facultyUser._id,
        approvedAt: new Date(),
        tags: ['Hackathon', 'Coding', 'Prizes', 'TeamEvent']
      },
      {
        title: 'RoboWars & Autonomous Drone Showcase',
        description: 'Witness combat robots battle in the metal arena and high-speed FPV drone obstacle races. Featuring workshops on ROS2 and micro-controller design.',
        category: 'Technical',
        organizerClub: 'Robotics & Automation Society',
        clubAdmin: roboticsLead._id,
        date: '2026-11-25',
        startTime: '10:30 AM',
        endTime: '04:30 PM',
        venue: 'Campus Open Air Amphitheatre',
        capacity: 150,
        registeredCount: 65,
        registrationDeadline: '2026-11-23',
        bannerUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&auto=format&fit=crop&q=80',
        status: 'approved',
        approvalNotes: 'Approved. Safety perimeter and fire safety protocols confirmed with administration.',
        approvedBy: facultyUser._id,
        approvedAt: new Date(),
        tags: ['Robotics', 'RoboWars', 'Drones', 'Hardware']
      },
      {
        title: 'Hands-on Workshop: Deep Learning with PyTorch',
        description: 'Comprehensive 1-day deep dive into Transformer architectures, LLM fine-tuning, and modern computer vision with live Jupyter notebooks on GPU clusters.',
        category: 'Workshop',
        organizerClub: 'ACM Student Chapter',
        clubAdmin: acmLead._id,
        date: '2026-11-28',
        startTime: '01:00 PM',
        endTime: '05:00 PM',
        venue: 'Seminar Hall 2 & AI Research Lab',
        capacity: 60,
        registeredCount: 52,
        registrationDeadline: '2026-11-27',
        bannerUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&auto=format&fit=crop&q=80',
        status: 'approved',
        approvalNotes: 'Approved. GPU server allocation verified.',
        approvedBy: facultyUser._id,
        approvedAt: new Date(),
        tags: ['AI', 'PyTorch', 'MachineLearning', 'Workshop']
      },
      {
        title: 'Resonance 2026: Annual Inter-College Cultural Fest',
        description: 'The biggest fest of Delhi with Battle of the Bands, Street Dance, Fashion Parade, Standup Comedy, and Celebrity Star Night!',
        category: 'Cultural',
        organizerClub: 'Cultural & Music Society',
        clubAdmin: acmLead._id,
        date: '2026-12-05',
        startTime: '11:00 AM',
        endTime: '09:00 PM',
        venue: 'College Sports Grounds',
        capacity: 500,
        registeredCount: 0,
        registrationDeadline: '2026-12-03',
        bannerUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000&auto=format&fit=crop&q=80',
        status: 'pending_approval',
        approvalNotes: 'Awaiting faculty review regarding security coordination and sound permissions.',
        tags: ['Cultural', 'Music', 'Dance', 'StarNight']
      },
      {
        title: 'Industry Keynote: Future of Cloud Native Systems',
        description: 'Distinguished talk by Principal Cloud Architects on Kubernetes orchestration, microservices observability, and high-concurrency systems.',
        category: 'Seminar',
        organizerClub: 'ACM Student Chapter',
        clubAdmin: acmLead._id,
        date: '2026-12-10',
        startTime: '02:00 PM',
        endTime: '04:00 PM',
        venue: 'Auditorium Hall B',
        capacity: 100,
        registeredCount: 0,
        registrationDeadline: '2026-12-09',
        bannerUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1000&auto=format&fit=crop&q=80',
        status: 'pending_approval',
        approvalNotes: 'Submitted for faculty review.',
        tags: ['Cloud', 'Architecture', 'TechTalk']
      }
    ];

    const createdEvents = [];
    for (const ev of eventsToCreate) {
      const created = await Event.create(ev);
      createdEvents.push(created);
    }
    console.log(`🎉 Created ${createdEvents.length} seed events.`);

    // 3. Create Sample Registrations for Student
    const hackathonEvent = createdEvents[0];
    const robowarsEvent = createdEvents[1];

    await Registration.create({
      event: hackathonEvent._id,
      user: studentUser._id,
      ticketCode: 'CC-2026-HK89A',
      qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=CAMPUSCONNECT|TICKET:CC-2026-HK89A|EVENT:${encodeURIComponent(hackathonEvent.title)}|STUDENT:${encodeURIComponent(studentUser.name)}`,
      seatNumber: 48,
      status: 'confirmed',
      registeredAt: new Date()
    });

    await Registration.create({
      event: robowarsEvent._id,
      user: studentUser._id,
      ticketCode: 'CC-2026-RW14B',
      qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=CAMPUSCONNECT|TICKET:CC-2026-RW14B|EVENT:${encodeURIComponent(robowarsEvent.title)}|STUDENT:${encodeURIComponent(studentUser.name)}`,
      seatNumber: 65,
      status: 'confirmed',
      registeredAt: new Date()
    });

    console.log('🎟️ Created 2 student event registrations with QR passes.');

    // 4. Create Initial Notifications
    await Notification.create({
      recipient: studentUser._id,
      title: 'Registration Confirmed: HackMAIT 2026',
      message: 'Your registration pass CC-2026-HK89A is active. Seat #48 reserved.',
      type: 'registration',
      relatedEvent: hackathonEvent._id,
      read: false
    });

    await Notification.create({
      recipient: facultyUser._id,
      title: 'Pending Event Approvals',
      message: '2 new event proposals (Resonance 2026, Cloud Native Systems) require your review.',
      type: 'approval',
      read: false
    });

    console.log('🔔 Created initial notifications.');
    console.log('✅ CampusConnect Database Seeding Finished Successfully!\n');
    console.log('====================================================');
    console.log('DEFAULT LOGIN CREDENTIALS:');
    console.log('1. Student:           ansh.student@mait.ac.in      / password123');
    console.log('2. Club Admin (ACM):  acm.admin@mait.ac.in         / password123');
    console.log('3. Club Admin (Robo): robotics.admin@mait.ac.in    / password123');
    console.log('4. Faculty:           neetu.faculty@mait.ac.in     / password123');
    console.log('====================================================\n');
  } catch (err) {
    console.error('❌ Seeding error:', err);
  }
};

if (require.main === module) {
  seed().then(() => process.exit(0));
}

module.exports = seed;

