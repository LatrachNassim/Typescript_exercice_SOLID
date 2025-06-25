
class Book {
    author: string;
    title: string;
    edition: string;
    borrow: boolean;

    constructor(author: string, title: string, edition: string, borrow: boolean) {
        this.author = author,
        this.title = title,
        this.edition = edition,
        this.borrow = borrow;

    }

    getBorrow(): void {
        if(this.borrow = true) {
            console.log("le livre est disponible et peut être emprunter");
        }else{
            console.log("le livre n'est pas dispinle et ne peut pas être emprunter");
        }
    }
}

const book = new Book("Jules Verne", "Voyage sous le Terre", "edition", true);
console.log(book.getBorrow()); 

class User {
    firstname: string;
    lastname: string;
    ID: number;
}
