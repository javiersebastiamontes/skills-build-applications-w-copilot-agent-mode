import mongoose from 'mongoose';
import { Activity, LeaderboardEntry, Team, User, Workout } from '../models/index.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            User.deleteMany({}),
            Team.deleteMany({}),
            Activity.deleteMany({}),
            LeaderboardEntry.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const users = await User.insertMany([
            {
                name: 'Ava Thompson',
                email: 'ava.thompson@octofit.app',
                username: 'ava_runner',
                fitnessLevel: 'advanced',
                goals: ['Half marathon', 'Stronger core'],
                streak: 14,
            },
            {
                name: 'Noah Brooks',
                email: 'noah.brooks@octofit.app',
                username: 'noah_cycles',
                fitnessLevel: 'intermediate',
                goals: ['Cycling endurance', 'Mobility'],
                streak: 9,
            },
            {
                name: 'Mia Lopez',
                email: 'mia.lopez@octofit.app',
                username: 'mia_strength',
                fitnessLevel: 'advanced',
                goals: ['Build upper body strength', 'Daily consistency'],
                streak: 11,
            },
        ]);
        await Team.insertMany([
            {
                name: 'Trailblazers',
                description: 'Outdoor endurance group',
                focus: 'endurance',
                members: [users[0]._id, users[1]._id],
            },
            {
                name: 'Sprint Squad',
                description: 'High-intensity interval training',
                focus: 'speed',
                members: [users[2]._id],
            },
        ]);
        await Activity.insertMany([
            {
                userId: users[0]._id,
                type: 'Run',
                durationMinutes: 45,
                distanceKm: 6.8,
                notes: 'Tempo run in the park',
            },
            {
                userId: users[1]._id,
                type: 'Cycling',
                durationMinutes: 60,
                distanceKm: 18.2,
                notes: 'Hill interval session',
            },
            {
                userId: users[2]._id,
                type: 'Strength',
                durationMinutes: 50,
                distanceKm: 0,
                notes: 'Upper-body push and pull',
            },
        ]);
        await LeaderboardEntry.insertMany([
            {
                userId: users[0]._id,
                score: 980,
                rank: 1,
                badge: 'Elite',
            },
            {
                userId: users[1]._id,
                score: 930,
                rank: 2,
                badge: 'Rising Star',
            },
            {
                userId: users[2]._id,
                score: 901,
                rank: 3,
                badge: 'Consistency Champion',
            },
        ]);
        await Workout.insertMany([
            {
                title: 'HIIT Cardio',
                focus: 'conditioning',
                difficulty: 'medium',
                durationMinutes: 30,
                equipment: ['jump rope', 'mat'],
            },
            {
                title: 'Core Strength',
                focus: 'stability',
                difficulty: 'easy',
                durationMinutes: 25,
                equipment: ['mat'],
            },
            {
                title: 'Full Body Circuit',
                focus: 'strength',
                difficulty: 'hard',
                durationMinutes: 40,
                equipment: ['dumbbells', 'bench'],
            },
        ]);
        console.log('Seed the octofit_db database with test data');
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
