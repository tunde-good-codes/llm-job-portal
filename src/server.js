require("dotenv").config();
const express = require("express");
const app = express();
const helmet = require("helmet");
const cors = require("cors");
const logger = require("./utils/logger");
// const { RateLimiterRedis } = require("rate-limiter-flexible");
// const { rateLimit } = require("express-rate-limit");
const { RedisStore } = require("rate-limit-redis");
const Redis = require("ioredis");
const authRoutes = require("./routes/AuthRoutes");
const tutCatRoutes = require("./routes/tutCatRoutes");
const tutorialRoutes = require("./routes/TutorialRoutes");
const newsletterRoutes = require("./routes/NewsletterRoutes");
const reviewRoutes = require("./routes/ReviewRoutes");
const contactRoutes = require("./routes/ContactRoutes");
const videoRoutes = require("./routes/VideoRoutes");
const videoCatRoutes = require("./routes/VideoCatRoutes");
const documentationRoutes = require("./routes/DocumentationRoutes");
const documentationCatRoutes = require("./routes/DocCategoryRoutes");
const blogCatRoutes = require("./routes/BlogCatRoutes");
const blogRoutes = require("./routes/BlogRoutes");
const productCatRoutes = require("./routes/ProductCategoryRoutes");
const blogCatRoutes = require("./routes/BlogCategoryRoutes");
const courseCatRoutes = require("./routes/CourseCatRoutes");
const courseRoutes = require("./routes/CourseRoutes");
const brandCatRoutes = require("./routes/BrandCategoryRoutes");
const workWithUsRoutes = require("./routes/WorkWithUsRoutes");
const projectCatRoutes = require("./routes/ProjectCatRoutes");
const projectRoutes = require("./routes/ProjectRoutes");
const sessionRoutes = require("./routes/SessionRoutes");
const qnaRoutes = require("./routes/QnaRoutes");
const PORT = process.env.PORT || 4000;
const session = require("express-session");
const MongoStore = require("connect-mongo");
require("./utils/passport");
const {
  errorHandler,
  notFound,
  handleError,
} = require("./middleware/errorHandler");
const connectDB = require("./config/dbConnect");
const cookieParser = require("cookie-parser");
const googleRouter = require("./routes/googleRoutes");
const passport = require("passport");
const rateLimit = require("./utils/reqLimit");

const redisClient = new Redis(process.env.REDIS_URI);

// connected to mongodb
connectDB();
app.use(
  session({
    resave: false,
    saveUninitialized: false,
    secret: "my_secret",
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      ttl: 12 * 60 * 60,
    }),
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use(helmet());
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use("/", googleRouter);

// app.use(notFound);
// app.use(handleError)

app.use((req, res, next) => {
  logger.info(`Received ${req.method} request to ${req.url} `);
  logger.info(`Request body,  ${req.body} `);
  next();
});

//DDos protection and rate limiting  -> more than 10 request per sec
// const rateLimiter = new RateLimiterRedis({
//   storeClient: redisClient,
//   keyPrefix: "middleware",
//   points: 10,
//   duration: 1,
// });

// app.use((req, res, next) => {
//   rateLimiter
//     .consume(req.ip)
//     .then(() => next())
//     .catch(() => {
//       logger.warn(`Rate limit exceeded for IP: ${req.ip}`);
//       res.status(429).json({ success: false, message: "Too many requests" });
//     });
// });

//Ip based rate limiting for sensitive endpoints

// const sensitiveEndpointsLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 50,
//   standardHeaders: true,
//   legacyHeaders: false,
//   handler: (req, res) => {
//     logger.warn(`Sensitive endpoint rate limit exceeded for IP: ${req.ip}`);
//     res.status(429).json({ success: false, message: "Too many requests" });
//   },
//   store: new RedisStore({
//     sendCommand: (...args) => redisClient.call(...args),
//   }),
// });

app.get("/", (req, res) => {
  res.send(`<a href="http://localhost:4000/google">login with google</a>`);
});
//apply this sensitiveEndpointsLimiter to our routes
app.use("/api/auth/register", sensitiveEndpointsLimiter);
app.set("trust proxy", 1)
//http://localhost:3000/v1/auth/register
//Routes
app.use("/api", rateLimit(60*60*1000, "Hours", 50, "Only 50 requests allowed at this time"))
app.use("/api/auth", authRoutes);
app.use("/api/tut-category", tutCatRoutes);
app.use("/api/tutorial", tutorialRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/video", videoRoutes);
app.use("/api/video-category", videoCatRoutes);
app.use("/api/documentation", documentationRoutes);
app.use("/api/documentation-category", documentationCatRoutes);
app.use("/api/blog-category", blogCatRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/course-category", courseCatRoutes);
app.use("/api/course", courseRoutes);
app.use("/api/work-with-us", workWithUsRoutes);
app.use("/api/project-category", projectCatRoutes);
app.use("/api/project", projectRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/qna", qnaRoutes);
//error handler
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`lms job-portal  api service running on port ${PORT}`);
});

//unhandled promise rejection

process.on("unhandledRejection", (reason, promise) => {
  logger.error("Unhandled Rejection at", promise, "reason:", reason);
});
