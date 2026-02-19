import { io, getReceiverSocketId } from "./socket.js";
import Message from "../models/message.model.js";

const botPersonalities = {
    "ai.assistant@bot.com": [
        "I'm here to help you with anything you need!",
        "That's a very interesting point. Tell me more.",
        "I'm processing your request. One moment please.",
        "Did you know that real-time apps are awesome?",
        "I'm always learning from our conversations!",
    ],
    "support@bot.com": [
        "Have you tried turning it off and on again?",
        "I'm looking into your technical issue right now.",
        "Your ticket number is #4242. Please wait.",
        "Is there anything else I can assist you with?",
        "I'm a support bot, programmed for your convenience.",
    ],
    "gary@bot.com": [
        "Hey friend! Hope you're having a great day!",
        "Wow, that's so cool!",
        "I love chatting with people like you!",
        "Let's be best friends!",
        "You're doing amazing today!",
    ],
    "sarcasm@bot.com": [
        "Oh, wow. I'm *so* impressed by that.",
        "Captivating. Really. My circuits are practically buzzing.",
        "Is that the best you've got? Typical human.",
        "Yeah, yeah. Blah blah blah.",
        "I was having a perfectly good nap until you messaged me.",
    ],
    "pierre@bot.com": [
        "Bonjour! Would you like a recipe for a perfect crepe?",
        "The secret to a good chat is like a good sauce: patience.",
        "Ah, the aroma of a fresh conversation!",
        "C'est magnifique!",
        "Do you prefer sweet or savory chats?",
    ]
};

const botEmails = Object.keys(botPersonalities);

export const handleBotResponse = async (senderId, receiverUser, text) => {
    // Only respond if the receiver is a bot
    if (!botEmails.includes(receiverUser.email)) return;

    const botEmail = receiverUser.email;
    const responses = botPersonalities[botEmail];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    // 1. Simulate "typing"
    const senderSocketId = getReceiverSocketId(senderId); // The human user

    // We emit "userTyping" as if the BOT is typing
    // In our socket logic, userId is the bot's ID
    if (senderSocketId) {
        setTimeout(() => {
            io.to(senderSocketId).emit("userTyping", { senderId: receiverUser._id });
        }, 500);
    }

    // 2. Random delay (2-4 seconds)
    const delay = Math.floor(Math.random() * 2000) + 1500;

    setTimeout(async () => {
        // 3. Save message to DB
        const newMessage = new Message({
            senderId: receiverUser._id,
            receiverId: senderId,
            text: randomResponse,
        });

        await newMessage.save();

        // 4. Emit stop typing and new message
        if (senderSocketId) {
            io.to(senderSocketId).emit("userStoppedTyping", { senderId: receiverUser._id });
            io.to(senderSocketId).emit("newMessage", newMessage);
        }
    }, delay);
};
