import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Configuration')
@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  @ApiOperation({ summary: 'Get application configuration' })
  getConfig() {
    return {
      appName: this.configService.get<string>('APP_NAME'),
      libraryName: this.configService.get<string>('LIBRARY_NAME'),
      version: this.configService.get<string>('API_VERSION'),
      port: this.configService.get<number>('PORT'),
    };
  }
}