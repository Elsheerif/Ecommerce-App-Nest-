import { Body, Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Req } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/home/:id')
  getHello(@Body() requestAtt: any, @Req() req: any): string {
    console.log({ requestAtt, id: req.params });
    return this.appService.getHello();
  }
}
