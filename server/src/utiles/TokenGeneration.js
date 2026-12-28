import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config()
const generateToken = (user) => {
    return jwt.sign(
        {
            Id: user.Id,
            Email: user.Email,
            Role: user.Role
        },
        'wertresystddjkjgm',
        {
            expiresIn: '1d' || '2d'
        }
    );
};

export default generateToken;