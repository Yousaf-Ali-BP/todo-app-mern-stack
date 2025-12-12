import passport from 'passport';
import {Strategy as GoogleStrategy} from "passport-google-oauth20"
import User from '../models/User.js'

passport.use(new GoogleStrategy({
            //clientID: process.env.GOOGLE_CLIENT_ID,
            clientID:'1030028517804-cesia37tni02s1bmtfi7s10c8c9b0l6g.apps.googleusercontent.com',
            clientSecret:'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',
            callbackURL: 'http://localhost:5000/api/auth/google/callback',
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails && profile.emails[0]?.value
                let user = await User.findOne({googleId: profile.id})
                if (!user) {
                    if (email) {
                        user = await User.findOne({email})
                    }
                }

                if (!user) {
                    user = await User.create({
                        googleId: profile.id,
                        name: profile.displayName,
                        email: email,
                        picture: profile.photos && profile.photos[0]?.value,
                        provider: 'google'
                    })
                } else {
                    if (!user.googleId) {
                        user.googleId = profile.id;
                        await user.save()
                    }
                }
                return done(null, user)
            } catch (err) {
                return done(err);
            }
        })
)

passport.serializeUser((user, done) => {
    done(null, user._id)
})

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id).select('-__v')
        done(null, user)

    } catch (err) {
        done(err, null)
    }
})