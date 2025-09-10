"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Le moteur de la voiture a démarré");
    }
}
const myCar = new Car("Toyota", "Corolla", 2022);
myCar.start();
//# sourceMappingURL=car.js.map