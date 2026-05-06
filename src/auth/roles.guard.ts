import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { ROLES_KEY } from './roles-auth.decorator';
import { Reflector } from '@nestjs/core';
import { Role } from 'src/roles/roles.model';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();

    try {
      const requiredRoles = this.reflector.getAllAndOverride<string[]>(
        ROLES_KEY,
        [context.getHandler(), context.getClass()],
      );

      if (!requiredRoles) {
        return true;
      }

      const authHeader = request.headers.authorization;

      if (!authHeader) {
        throw new UnauthorizedException('Authorization header is missing');
      }

      const [bearer, token] = authHeader.split(' ');

      if (bearer !== 'Bearer' || !token) {
        throw new UnauthorizedException('Invalid authorization format');
      }

      if (!this.jwtService) {
        throw new UnauthorizedException('JWT service is not available');
      }

      const user: any = this.jwtService.verify(token);
      request.user = user;

      return user.roles?.some((r: Role) => requiredRoles.includes(r.value));
    } catch (error) {
      throw new HttpException(
        'You are not authorized to access this resource',
        HttpStatus.FORBIDDEN,
      );
    }
  }
}
