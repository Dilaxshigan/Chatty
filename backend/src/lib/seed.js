import mongoose from "mongoose";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const bots = [
    {
        fullName: "AI Assistant (Bot)",
        email: "ai.assistant@bot.com",
        password: "password123",
        profilePic: "https://api.dicebear.com/7.x/bottts/svg?seed=ai&backgroundColor=b6e3f4",
    },
    {
        fullName: "Tech Support (Bot)",
        email: "support@bot.com",
        password: "password123",
        profilePic: "https://api.dicebear.com/7.x/bottts/svg?seed=support&backgroundColor=c0aede",
    },
    {
        fullName: "Friendly Gary (Bot)",
        email: "gary@bot.com",
        password: "password123",
        profilePic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gary",
    },
    {
        fullName: "Sarcastic Bot",
        email: "sarcasm@bot.com",
        password: "password123",
        profilePic: "https://api.dicebear.com/7.x/bottts/svg?seed=sarcasm&backgroundColor=ffadad",
    },
    {
        fullName: "Chef Pierre (Bot)",
        email: "pierre@bot.com",
        password: "password123",
        profilePic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pierre",
    }
];

const seedBots = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for seeding...");

        for (const bot of bots) {
            // Update existing bots if they exist, or create new ones
            const existingBot = await User.findOne({ email: bot.email });

            if (existingBot) {
                existingBot.profilePic = bot.profilePic;
                existingBot.fullName = bot.fullName;
                await existingBot.save();
                console.log(`Updated bot: ${bot.fullName}`);
            } else {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(bot.password, salt);

                await User.create({
                    ...bot,
                    password: hashedPassword,
                });
                console.log(`Created bot: ${bot.fullName}`);
            }
        }

        console.log("Seeding completed successfully!");
        process.exit();
    } catch (error) {
        console.error("Error seeding bots:", error);
        process.exit(1);
    }
};

seedBots();
