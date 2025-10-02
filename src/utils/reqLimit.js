const limiter = require("express-rate-limit");

const rateLimit = (time, timeType, maxReq, message) => {
  let limit = limiter({
    windowMs: time ? time : 15 * 60 * 1000,
    max: maxReq ? maxReq :  50,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      code: "TOO_MANY_REQUESTS",

      message: message ||   `too many requests at a time. please try again after ${time ? time + timeType : "15 minutes"}  `,
    },
    // handler: (req, res) => {
    //   logger.warn(`Sensitive endpoint rate limit exceeded for IP: ${req.ip}`);
    //   res.status(429).json({ success: false, message: "Too many requests" });
    // },
    // store: new RedisStore({
    //   sendCommand: (...args) => redisClient.call(...args),
    // }),
  });
  return limit;
};

module.exports = rateLimit;
