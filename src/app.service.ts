import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class AppService {
  constructor(@Inject('APP_CONFIG') private readonly config: any) {}

  getHello(): string {
    return 'Bienvenue sur mon Api NestJS!';
  }

  getAuth(): string {
    return 'Authentication reussi!';
  }

  getStatus(): { status: string; uptime: number } {
    return { status: 'ok', uptime: process.uptime() };
  }

  getConfig(): any {
    return this.config;
  }
}
