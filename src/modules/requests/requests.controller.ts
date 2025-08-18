import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('requests')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('api/requests')
export class RequestsController {
  constructor(private readonly requests: RequestsService) {}

  @Get('mine')
  mine(@Req() req: any) { return this.requests.mine(req.user.userId); }

  @Post()
  create(@Req() req: any, @Body() dto: CreateRequestDto) {
    return this.requests.create(req.user.userId, dto.serviceId, dto.providerId);
  }

  @Patch(':id/accept')
  accept(@Req() req: any, @Param('id') id: string) {
    return this.requests.accept(req.user.userId, id);
  }
}
