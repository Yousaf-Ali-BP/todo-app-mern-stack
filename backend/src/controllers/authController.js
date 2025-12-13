import passport from 'passport';

//START GOOGLE AUTH
const startGoogleAuth = passport.authenticate('google', {scope: ['profile', 'email']})

//GET GOOGLE CALLBACK
const handleGoogleCallback = passport.authenticate('google', {
    successRedirect:`http://${process.env.FRONTEND_URL}/`,
    failureRedirect:`http://${process.env.FRONTEND_URL}/login`,
    session: true
})

//GET AUTH STATUS
const getAuthStatus = async (req, res) => {
    try {
        if (req.isAuthenticated()) {
            res.json({user: req.user})
        } else {
            res.status(401).json({user: null})
        }
    } catch (err) {
        console.log(err);
    }
}

//LOGOUT
const logoutUser = async (req, res, next) => {
    try {
        req.logout(function (err) {
            if (err) {
                return next(err);
            }
            req.session.destroy(() => {
                res.clearCookie('sid')
                res.json({ok: true})
            })
        })
    } catch (err) {
        console.log(err);
    }
}

export default {
    startGoogleAuth,
    handleGoogleCallback,
    getAuthStatus,
    logoutUser,
}