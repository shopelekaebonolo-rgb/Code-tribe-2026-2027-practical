let libraryname = "City library"
class books{

    constructor(title, author, genre ){
    this.title = title;
    this.author = author
    this.genre = genre
    }
    displayinfo(){ 
        let message = "Book Details";
        console.log(message)
        console.log("Library:" + libraryname)
    }
}

let book1 = new books("Dune", "Frank Herbert", "Science-fiction")
let book2 = new books("Harry Potter", "J. K. Rowling", "Fantasy")
console.log(book1)
console.log(book1.displayinfo())