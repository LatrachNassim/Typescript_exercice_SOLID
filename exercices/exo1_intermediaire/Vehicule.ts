// Interface pour la maintenance
interface Maintainable {
    getMaintenanceCost(): number;
    getNextMaintenanceDate(): Date;
}

// Classe abstraite de base
class Vehicle implements Maintainable {
    brand: string;
    year: number;
    mileage: string;
    wheel: number;
    maintenancecost: number;
    maintenancedate: Date;

    getMaintenanceCost(): number {
        return this.maintenancecost;
    }
    getNextMaintenanceDate(): Date {
        return this.maintenancedate;
    }

}

// Classes dérivées
class Car extends Vehicle {
    // Spécificités des voitures
}

class Motorcycle extends Vehicle {
    // Spécificités des motos
}