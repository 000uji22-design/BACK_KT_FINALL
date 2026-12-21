import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";
import { Role } from "../../users/role.enum.js";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: configService.get<string>("JWT_SECRET", "default_secret")
        });
    }

    validate(payload: { sub: string; name: string; role: Role }) {
        return {
            id: payload.sub,
            name: payload.name,
            role: payload.role
        };
    }
}