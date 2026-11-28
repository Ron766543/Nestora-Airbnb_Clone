
const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/role.middleware");
const { getUsers, deleteUser, updateUserRole, updateUserStatus } = require("../controllers/admin.controller");
const { getAdminProperties, updatePropertyStatus } = require("../controllers/property.controller");
const { getAllBookings } = require("../controllers/booking.controller");

const adminRouter = express.Router();

adminRouter.get("/users", authMiddleware, checkRole("admin"), getUsers);
adminRouter.delete("/users/:id", authMiddleware, checkRole("admin"), deleteUser);

adminRouter.patch("/users/:id/role", authMiddleware, checkRole("admin"), updateUserRole);

adminRouter.patch("/users/:id/status", authMiddleware, checkRole("admin"), updateUserStatus);

adminRouter.get("/properties", authMiddleware, checkRole("admin"), getAdminProperties);
adminRouter.patch("/properties/:id/status", authMiddleware, checkRole("admin"), updatePropertyStatus);

adminRouter.get("/bookings", authMiddleware, checkRole("admin"), getAllBookings);

module.exports = adminRouter;
