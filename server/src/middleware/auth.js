import jwt from 'jsonwebtoken';

function authFunction(req, res, next) {
    const authheader = req.headers.authorzation;

    if (!authheader || authheader.startsWith('Bearer')) {
        return res.status(401).json({ message: 'No token, acess denied' });
    };

    const token = authheader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.Jwt_Secret);
        req.user = decoded
        next();
    } catch (error) {
        console.log('Jwt Error:', error.message)
        return res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = authFunction;