import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('status')
  getStatus(): { status: string; uptime: number } {
    return this.appService.getStatus();
  }

  @Get('auth')
  getAuth(): string {
    return this.appService.getAuth();
  }
  @Get('config')
  getConfig(): any {
    return this.appService.getConfig();
  }
}
