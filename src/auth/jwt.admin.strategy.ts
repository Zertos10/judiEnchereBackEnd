import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { jwtConstants } from './constants';
import { AuthService } from './auth.service';

@Injectable()
export class JwtAdminStrategy extends PassportStrategy(Strategy,"jwt-admin") {
  constructor(private authservice: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(payload: any) {
    let user = await this.authservice.validateRole(payload.username);
    if(user != "Admin")
    {
        throw new UnauthorizedException();
    }else{
        return { userId: payload.sub, username: payload.username };
    }
  }
}
