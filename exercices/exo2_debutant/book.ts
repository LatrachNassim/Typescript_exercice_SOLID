class Book {
    author: string;
    title: string;
    edition: string;
    borrow: boolean;

    getBorrow(): void {
        if(this.borrow = true) {
            console.log("le livre peut être emprunter");
        }else{
            console.log("le livre ne peut pas être emprunter");
        }
    }
}

class User {
    firstname: string;
    lastname: string;
    ID: number;
}
