import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, CreateCar } from 'src/models/car.model';

@Injectable()
export class CarsService {
    private cars : Car[] = [
        {
            id: 1,
            name: "Toyota",
            model: 2025
        },
        {
            id: 2,
            name: "Tesla",
            model: 2025
        },
        {
            id: 3,
            name: "Mazda",
            model: 2025
        },
    ];
    
    
    findAllCars(){
        return this.cars;
    }

    getCarById(id : number) : Car {
        const car = this.cars.find(car => car.id === id);
        if(!car) 
            throw new NotFoundException(`Car with id: ${id} doesn't exist`)

        return car;
    }

    createCar(car: CreateCar) : Car {
        const ids = this.cars.map(c => c.id)
        const nexId = Math.max(...ids) + 1 //1,2,3
        const newCar : Car = {
            id: nexId,
            name: car.name,
            model: car.model
        };
        this.cars.push(newCar);
        return newCar
    }

    updateCar(id: number, car: CreateCar) : Car {
        const editCar = this.cars.find(c => c.id === id);
        editCar!.model = car.model;
        editCar!.name = car.name;
        return editCar!
    }

    deleteCar(id: number)  {
        const carIndex = this.cars.findIndex(c => c.id === id);
        if (carIndex === -1) {
            throw new NotFoundException(`Car with id: ${id} doesn't exist`);
        }
        this.cars.splice(carIndex, 1);
    }
}
