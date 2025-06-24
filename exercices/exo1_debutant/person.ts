class Person {
    firstname: string;
    lastname: string;
    age: number;

    constructor(firstname: string, lastname: string, age: number) {
        this.firstname = firstname,
        this.lastname = lastname,
        this.age = age;

    }
    getFullName() : void {
        console.log(`le nom de la personne est + ${this.firstname} + ${this.lastname}`);

    }
    isAdult() : void {
        if(this.age > 17){
            console.log('La personne est une adulte');
        }else{
            console.log("La persone n'est pas une adulte");
        }
    }
}


const person = new Person("John", "Doe", 25);
console.log(person.getFullName()); // "John Doe"
console.log(person.isAdult());