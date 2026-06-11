import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Bienvenue sur mon Api NestJS!';
  }

  getAuth(): string {
    return 'Authentication reussi!';
  }

  getStatus(): { status: string; uptime: number } {
    return { status: 'ok', uptime: process.uptime() };
  }
}
