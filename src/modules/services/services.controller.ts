import { Body, Controller, Get, Param, Post, Query, Req, UseGuards, ForbiddenException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('services')
@Controller('api/services')
export class ServicesController {
  constructor(private readonly services: ServicesService) {}

  @Get()
  list(@Query('category') category?: string) { return this.services.list(category); }

  @Get(':id')
  get(@Param('id') id: string) { return this.services.get(id); }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Req() req: any, @Body() dto: CreateServiceDto) {
    if (req.user.role !== 'PROVIDER') throw new ForbiddenException('Solo prestadores pueden publicar');
    return this.services.create(req.user.userId, dto);
  }
}
