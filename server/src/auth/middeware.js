const jwt = require('jsonwebtoken');
const HTTP_STATUS = require('../utils/httpStatus');


const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"]


const allowedCredentials = (req, res, next) => {
    const origin = req.headers.origin;
    console.log("req.headers.origin: ",origin)
    if (allowedOrigins.includes(origin)) {
        res.header('Access-Control-Allow-Credentials', true)
    }
    next()
}

const corsOptions = {
    origin: (origin, cb) => {
        // when we use localhost then value of origin us undefile then add condition :- !origin
        console.log("corsOptions origin:",origin)
        if (allowedOrigins.indexOf(origin) != -1 || !origin) {
        // if (allowedOrigins.indexOf(origin) != -1) {
        cb(null, true)
        } else {
            cb(new Error("not allowed by cors"))
        }
    },
    credentials: true,  
    optionSuccessStatus: 200
}

module.exports = corsOptions, { allowedOrigins };


const authToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(HTTP_STATUS.UNAUTHORIZED).json({ message: 'Missing token' });
    }

    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
        if (err) {
            const msg = err.name === 'TokenExpiredError'
                ? 'Access token expired'
                : 'Invalid access token';

            return res.status(HTTP_STATUS.FORBIDDEN).json({ msg });
        }

        // ✅ Attach user data to request
        req.user = decoded;
        next();
    });
}

module.exports = { authToken, allowedCredentials, corsOptions }

