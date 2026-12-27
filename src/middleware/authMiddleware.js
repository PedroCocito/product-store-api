import jwt from 'jsonwebtoken';

export async function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded;

        next();
    } catch (error) {
        res.status(401).json({ erro: 'Token inválido' });
    }
}