import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CalculatorModule } from './calculator/calculator.module';


const APP_CONFIG = {
  appName: 'Mon API',
  version: '1.0.0'

}

@Module({
  imports: [ProductsModule, CalculatorModule],
  controllers: [AppController],
  providers: [AppService, {
    provide : 'APP_CONFIG',
    useValue: APP_CONFIG
  }],
})
export class AppModule {}
