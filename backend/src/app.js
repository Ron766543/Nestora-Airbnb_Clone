const express = require('express')
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.route')
const userRouter = require('./routes/user.route')
const adminRouter = require('./routes/admin.route')
const propertyRouter = require("./routes/property.route");
const bookingRouter = require("./routes/booking.route");
const reviewRouter = require("./routes/review.route");
const cors = require('cors')

const app = express();
const allowedOrigins = [
  process.env.FRONTEND_URL?.replace(/\/+$/, ""),
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://nestora-airbnb.vercel.app",
  "https://nestora-airbnb-60ljl7wxl-vasudev2991851-8068s-projects.vercel.app"
].filter(Boolean);

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));


app.use('/api/auth', authRouter);
app.use("/api/users", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/properties", propertyRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/reviews", reviewRouter);



module.exports = app;
