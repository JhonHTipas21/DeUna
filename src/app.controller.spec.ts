import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = moduleRef.get<AppController>(AppController);
  });

  it('debe exponer misión', () => {
    expect(appController.mision()).toHaveProperty('mision');
  });

  it('debe exponer objetivos específicos (3)', () => {
    const res = appController.objetivosEspecificos() as any;
    expect(Array.isArray(res.objetivosEspecificos)).toBe(true);
    expect(res.objetivosEspecificos).toHaveLength(3);
  });
});
