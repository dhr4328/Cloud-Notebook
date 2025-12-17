const express = require('express');
const User = require('../Models/User');
const { body, query, validationResult } = require('express-validator');
const router = express.Router();
const bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
const { data } = require('framer-motion/client');
var userdetails = require('../middleware/getuser')

const JWT_SECRET = "SunshineFromtheeEast";

//ROUTE 1 - Create a User using POST method "api/auth/". No login required
router.post('/createuser', [
    body('email', 'Enter a valid email').isEmail(),
    body('name', 'Enter a valid name').isLength({ min: 3 }),
    body('password', 'Password must be greater than 5 letters').isLength({ min: 5 })

], async (req, res) => {
    const result = validationResult(req);
    let success = false;
    if (!result.isEmpty()) {
        return res.status(400).json({ result: result.array() });
    }


    //Check if the user already exists
    try {

        let user = await User.findOne({ email: req.body.email })
        if (user) {
            return res.status(400).json({success,  error: "Email already exists" })
        }
        const salt = await bcrypt.genSaltSync(10);
        cryptPassword = await bcrypt.hash(req.body.password, salt)
        user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: cryptPassword
        })
        const data = {
            user: {
                id: user.id
            }
        }
        const token = jwt.sign(data, JWT_SECRET);
        // console.log(token);
        success = true;
        res.json({ success, token });
    }
    catch (error) {
        console.error(error.message);
        res.status(400).send(success, "Some error occured.");
    }



})



//ROUTE 2 - Create a User using POST method "api/auth/login". No login required
router.post('/login', [
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password cannot be empty').exists()

], async (req, res) => {
    const result = validationResult(req);
    let success = false;
    if (!result.isEmpty()) {
        return res.status(400).json({ result: result.array() });
    }

    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({success,  error: "Login with correct credentials." })
        }


        const comparePassword = await bcrypt.compare(password, user.password);
        if (!comparePassword) {
            return res.status(400).json({success, error: `Login with correct credentials.  ${user.password} and ${password}` })
        }
        const data = {
            user: {
                id: user.id
            }
        }
        const token = jwt.sign(data, JWT_SECRET);
        success = true;
        res.json({success, token });

    } catch (error) {
        console.error(error.message);
        success = false;
        res.status(400).send(success,"Internal Error Occured.");
    }
});


//ROUTE 3 - get user detail using POST method "/auth/getuser" and Login is required
router.post('/getuser',userdetails, async (req, res) => {
    const result = validationResult(req);
    let success = false;
    if (!result.isEmpty()) {
        return res.status(400).json({ result: result.array() });
    }
    try {
        let userId = req.user.id;
        let user = await User.findById(userId).select("-password")
        res.send(user)

    } catch (error) {
        console.error(error.message);
        res.status(400).send(success, "Internal Error Occured.");
    }

});

module.exports = router;