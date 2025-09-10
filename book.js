const myLibrary = [];

// Book constructor
function Book(name, author, length, read) {
    if (!new.target) {
        throw Error("This function must be called via new.")
    }

    this.name = name;
    this.author = author;
    this.length = length;
    this.read = read;

    AddBookToLibrary(this);
}

// Book functions
Book.prototype.info = function() {
    if (this.read) {
        console.log(`${this.name} by ${this.author}, ${this.length} pages long. You've read this one.`);
    } else {
        console.log(`${this.name} by ${this.author}, ${this.length} pages long. You haven't read this yet.`)
    }
}

// Library functions
function AddBookToLibrary(Book) {
    myLibrary.push(Book);
    var tableData = document.createElement("tr");

    // Create all the table data elements
    var nameData = document.createElement("td");
    nameData.appendChild(document.createTextNode(Book.name));

    var authorData = document.createElement("td");
    authorData.appendChild(document.createTextNode(Book.author));

    var lengthData = document.createElement("td");
    lengthData.appendChild(document.createTextNode(Book.length));

    var readData = document.createElement("td");
    if (Book.read) {
        readData.appendChild(document.createTextNode("Read"));
    } else {
        readData.appendChild(document.createTextNode("Not read."));
    }
}

function PrintAllBookInfo() {
    for (var i = 0; i < myLibrary.length; i++) {
        myLibrary[i].info();
    }
}

var book1 = new Book("The Hobbit", "Tolkein", 256, false);
var book2 = new Book("Harry Potter", "Rowling", 152, true);
var book3 = new Book("Modern Magick", "King", 268, true);

PrintAllBookInfo();