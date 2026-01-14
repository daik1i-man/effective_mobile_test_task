import * as jwt from 'jsonwebtoken';

export class JwtService {
    private readonly secret = process.env.JWT_SECRET;

    sign(payload: string | object) {
        return jwt.sign(payload, this.secret, { expiresIn: '15m' });
    }

    validate(token: string) {
        return jwt.verify(token, this.secret);
    }
}