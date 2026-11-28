const mongoose = require("mongoose");
require("dotenv").config();
const userModel = require("../src/models/user.model");

const promoteAdmin = async () => {
    const email = process.argv[2]?.trim().toLowerCase();

    if (!email) {
        throw new Error("Usage: npm run make-admin -- <verified-user-email>");
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not defined in environment variables.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const user = await userModel.findOne({ email });

    if (!user) {
        throw new Error("No account was found with that email.");
    }

    if (!user.verified || user.status !== "active") {
        throw new Error("The account must be verified and active before it can become an admin.");
    }

    if (user.role === "admin") {
        console.log("This account is already an admin.");
        return;
    }

    user.role = "admin";
    await user.save();
    console.log(`Promoted ${user.email} to admin. Sign out and sign in again to refresh the account role.`);
};

promoteAdmin()
    .catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
    });
