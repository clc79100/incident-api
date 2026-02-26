import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasePipe } from 'src/pipes/uppercase/uppercase.pipe';
import type { CreateCar } from 'src/models/car.model';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService : CarsService){}
    @Get()
    getAllCars(){
        return this.carsService.findAllCars();
    }

    @Get(':id')
    getCarsById( @Param('id', ParseIntPipe) id : number ) {
        const car = this.carsService.getCarById(id);
        return car;
    }

    @Get(':id/:name')
    getModelByCarId(
    @Param('id', ParseIntPipe) id: number,
    @Param('name', UppercasePipe) name: string
    ) {
        return name;
    }

    @Post()
    createCar(@Body() body : CreateCar){
        const result = this.carsService.createCar(body)
        return result;
    }

    @Put(':id')
    updateCar(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: CreateCar
    ){
        const result = this.carsService.updateCar(id, body);
        return result;
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number){
        const result = this.carsService.deleteCar(id);
    }
}
