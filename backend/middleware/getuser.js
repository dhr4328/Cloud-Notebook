var jwt = require('jsonwebtoken');
const JWT_SECRET = "SunshineFromtheeEast";

const userdetails = (req, res, next) =>{
    
    const token = req.header('auth-token');
    if(!token){
        res.status(401).send({error: "please provide correct auth token"})

    }
    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.user= data.user;
        next()
        
    } catch (error) {
        res.status(401).send({error: "please provide correct auth token"})
    }


}

module.exports = userdetails;