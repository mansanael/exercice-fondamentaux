import { Controller, Get, Param } from '@nestjs/common';
import { CalculatorService } from './calculator.service';

@Controller()
export class CalculatorController {
  constructor(private readonly calculatorService: CalculatorService) {}
  @Get('calc/add/:a/:b')
  add(@Param('a') a: number, @Param('b') b: number): number {
    return this.calculatorService.add(a, b);
  }
  @Get('calc/moins/:a/:b')
  subtract(@Param('a') a: number, @Param('b') b: number): number {
    return this.calculatorService.subtract(a, b);
  }
  @Get('calc/mult/:a/:b')
  multiply(@Param('a') a: number, @Param('b') b: number): number {
    return this.calculatorService.multiply(a, b);
  }
  @Get('calc/div/:a/:b')
  divide(@Param('a') a: number, @Param('b') b: number): number {
    return this.calculatorService.divide(a, b);
  }
  @Get('test')
  test(): string {
    return 'Hello World!';
  }
}
