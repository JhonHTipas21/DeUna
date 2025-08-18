import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('api')
export class AppController {
  constructor(private readonly app: AppService) {}

  @Get() root() { return this.app.getRoot(); }

  @Get('info/mision') mision() { return this.app.getMision(); }
  @Get('info/vision') vision() { return this.app.getVision(); }
  @Get('info/objetivo-general') objetivoGeneral() { return this.app.getObjetivoGeneral(); }
  @Get('info/objetivos-especificos') objetivosEspecificos() { return this.app.getObjetivosEspecificos(); }

  @Get('plan/metodologia') metodologia() { return this.app.getMetodologia(); }
  @Get('plan/fases') fases() { return this.app.getFases(); }
}
