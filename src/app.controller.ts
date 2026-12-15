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

  @Get('/test')
  getTest() {
    return {
      status: 'ok',
      version: 'v1',
      message: 'new test route',
    }
  }

  @Get('/test-prod')
  getTestProd() {
    return {
      status: 'ok',
      version: 'v1',
      message: 'test prod route',
    }
  }

  @Get('/health')
  getHealth() {
    return { status: 'ok' };
  }
}
