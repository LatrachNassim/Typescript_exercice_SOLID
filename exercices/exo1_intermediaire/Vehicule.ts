// Interface pour la maintenance
interface Maintainable {
    getMaintenanceCost(): number;
    getNextMaintenanceDate(): Date;
}

// Classe abstraite de base
class Vehicle implements Maintainable {
    brand: string;
    year: number;
    mileage: number;
    wheel: number;
    maintenancecost: number;
    maintenancedate: Date;

    constructor(brand: string, year: number, wheel: number) {
        this.brand = brand;
        this.year = year;
        this.mileage = 0;
        this.wheel = wheel;
        
    }


    getMaintenanceCost(): number {
        return this.maintenancecost;
    }
    getNextMaintenanceDate(): Date {
        return this.maintenancedate;
    }

}

// Classes dérivées
class Car extends Vehicle {
    private doors: number;

    constructor(brand: string, year: number, wheel: number, doors: number) {
        super(brand, year, wheel);
        this.doors = doors;
    }
}
class Motorcycle extends Vehicle {
    private cylinders: number;

    constructor(brand: string, year: number, wheel: number, cylinders: number) {
        super(brand, year, wheel);
        this.cylinders = cylinders;
    }
}   