const passport = require("passport");
const User = require("../models/User");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {

        // Check if user already exists by googleId
        let user = await User.findOne({ googleId: profile.id });
        
        if (user) {
          return done(null, user);
        }

        // Check if user exists by email (in case they signed up normally first)
        user = await User.findOne({ email: profile.emails[0].value });
        
        if (user) {
          // Merge Google auth with existing account
          user.googleId = profile.id;
          user.isGoogleUser = true;
          user.user_image = profile.photos[0].value;
          await user.save();
          return done(null, user);
        }

        // Create new user for Google OAuth
        user = await User.create({
          googleId: profile.id,
          isGoogleUser: true,
          firstName: profile.name.givenName,
          lastName: profile.name.familyName,
          email: profile.emails[0].value,
          user_image: profile.photos[0].value,
          profession: "Not specified", // Default value or get from Google?
          mobile: null, // Google doesn't provide mobile number
          password: null, // No password for Google users
        });

        return done(null, user);
      } catch (error) {
        console.error("Google OAuth Error:", error);
        return done(error, null);
      }
    }
  )
);

// Serialize/Deserialize remain the same
passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser(async (user, done) => {
  try {
    const foundUser = await User.findById(user._id);
    done(null, foundUser);
  } catch (error) {
    done(error, null);
  }
});