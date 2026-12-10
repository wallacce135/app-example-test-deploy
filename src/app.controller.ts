import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('/')
  getRoot() {
    return {
      status: 'ok',
      version: 'v1',
      message: 'Git URL auto-deploy NestJS example',
    };
  }

  @Get('/health')
  getHealth() {
    return { status: 'ok' };
  }
}
