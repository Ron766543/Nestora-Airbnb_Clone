
const mongoose = require("mongoose");
const userModel = require("../models/user.model");
const sessionModel = require("../models/session.model");
const otpModel = require("../models/otp.model");
const bookingModel = require("../models/booking.model");
const propertyModel = require("../models/property.model");

const getUsers = async (req, res) => {
    try {
        const users = await userModel.find({})
            .select("name email role status verified profileImage createdAt")
            .sort({ createdAt: -1 });

        return res.status(200).json({ users });
    } catch (error) {
        console.error("Get admin users error:", error);

        return res.status(500).json({
            message: "Something went wrong while fetching users."
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid user ID." });
        }

        const user = await userModel.findById(id);

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        if (user._id.equals(req.user._id)) {
            return res.status(403).json({ message: "You cannot delete your own account." });
        }

        if (user.role === "admin") {
            return res.status(403).json({ message: "Admin accounts cannot be deleted here." });
        }

        const [hasBookings, hasListings] = await Promise.all([
            bookingModel.exists({ $or: [{ guest: user._id }, { host: user._id }] }),
            propertyModel.exists({ host: user._id })
        ]);

        if (hasBookings || hasListings) {
            return res.status(409).json({
                message: "This account has booking or listing history. Block it instead of deleting it."
            });
        }

        await Promise.all([
            sessionModel.deleteMany({ user: user._id }),
            otpModel.deleteMany({ user: user._id })
        ]);
        await user.deleteOne();

        return res.status(200).json({ message: "User deleted successfully." });
    } catch (error) {
        console.error("Delete user error:", error);

        return res.status(500).json({
            message: "Something went wrong while deleting the user."
        });
    }
};

const updateUserRole = async (req, res) => {
    try {

        const { id } = req.params;
        const { role } = req.body;

        const allowedRoles = ["guest", "host", "admin"];

        if (!role || !allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Please provide a valid role.",
                allowedRoles
            });
        }

        const user = await userModel.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        if (user._id.equals(req.user._id)) {
            return res.status(403).json({
                message: "You cannot change your own role."
            });
        }

        if (
            user.role === "admin" &&
            user.status === "active" &&
            role !== "admin"
        ) {

            const activeAdminCount = await userModel.countDocuments({
                role: "admin",
                status: "active"
            });

            if (activeAdminCount <= 1) {
                return res.status(403).json({
                    message: "Cannot remove the last active admin."
                });
            }
        }

        user.role = role;

        await user.save();

        return res.status(200).json({
            message: "User role updated successfully.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });

    } catch (error) {

        console.error("Update user role error:", error);

        return res.status(500).json({
            message: "Something went wrong while updating user role."
        });
    }
};


const updateUserStatus = async (req, res) => {
    try {

        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "active",
            "inactive",
            "blocked"
        ];

        if (!status || !allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Please provide a valid account status.",
                allowedStatuses
            });
        }

        const user = await userModel.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        if (user._id.equals(req.user._id)) {
            return res.status(403).json({
                message: "You cannot change your own account status."
            });
        }

        if (
            user.role === "admin" &&
            user.status === "active" &&
            status !== "active"
        ) {

            const activeAdminCount = await userModel.countDocuments({
                role: "admin",
                status: "active"
            });

            if (activeAdminCount <= 1) {
                return res.status(403).json({
                    message: "Cannot deactivate or block the last active admin."
                });
            }
        }

        user.status = status;

        await user.save();

        return res.status(200).json({
            message: "User account status updated successfully.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });

    } catch (error) {

        console.error("Update user status error:", error);

        return res.status(500).json({
            message: "Something went wrong while updating user status."
        });
    }
};


module.exports = { getUsers, deleteUser, updateUserRole, updateUserStatus };
