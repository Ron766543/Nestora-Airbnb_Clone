const express = require('express')
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.route')
const userRouter = require('./routes/user.route')
const adminRouter = require('./routes/admin.route')
const propertyRouter = require("./routes/property.route");
const bookingRouter = require("./routes/booking.route");
const reviewRouter = require("./routes/review.route");
const cors = require('cors')
const connectDB = require('./config/db')

const app = express();

app.use(express.json());
app.use(cookieParser());
app.set('trust proxy', 1);

const allowedOrigins = [
  'http://localhost:5173',
  ...(process.env.FRONTEND_URL || '').split(',')
].map((o) => o.trim().replace(/\/+$/, '')).filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: true
  })
);


app.get('/', (_req, res) => res.json({ ok: true, name: 'Nestora API' }));
app.get('/api', (_req, res) => res.json({ ok: true, name: 'Nestora API' }));

app.use(async (_req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'Database connection failed. Check MONGO_URI and Atlas network access.' });
  }
});

app.use('/api/auth', authRouter);
app.use("/api/users", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/properties", propertyRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/reviews", reviewRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

module.exports = app;
