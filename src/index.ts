/*const userName: string = 'xxx'
const num: number = 0;
const b: boolean = false;

const object: {
    firstname: string;
    lastname: string;
    age: number
}= {
    firstname: 'John',
    lastname: 'Doe',
    age: 42
}

function add(nbr1: number, nbr2: number): number {
    return nbr1 + nbr2;*/
}
//undefined vs null

class Vehicule {
    private brand: string;
    protected year: number;
    public mileage: number;

    constructor(brand: string, year: number) {
        this.brand = brand;
        this.year = year;
        this.mileage = 0;
    }

    public getBrand(): string {
        return this.brand;
    }
        
    class car extends Vehicule {
        private doors: number;

        public getInfo(): string {
            return ${this.getBrand()} (${this.year})
        }
    }
}



