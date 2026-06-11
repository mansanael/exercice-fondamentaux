import { Module } from '@nestjs/common';
import { CalculatorController } from './app.controller';
import { CalculatorService } from './app.service';

@Module({
  imports: [],
  controllers: [CalculatorController],
  providers: [CalculatorService],
})
export class CalculatorModule {}
