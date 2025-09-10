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

Book.prototype.read = function() {
    this.read = !this.read;
}

// Library functions
function AddBookToLibrary(Book) {
    myLibrary.push(Book);
    var table = document.getElementById("book-table");
    var tableData = document.createElement("tr");
}

function updateDisplay() {
    for (let i = 0; i < myLibrary.length; i++) {
        // Create all the table data elements
        let Book = myLibrary[i];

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
            readData.appendChild(document.createTextNode("Not read"));
        }

        // Create the delete and read buttons
        var deleteContainer = document.createElement("td")
        var deleteButton = document.createElement("button");
        deleteContainer.appendChild(deleteButton);
        deleteButton.classList.add("delete-button");

        var readContainer = document.createElement("td");
        var readButton = document.createElement("button");
        readContainer.appendChild(readButton);
        readButton.classList.add("read-button");

        // Append all the data to the table row
        tableData.appendChild(nameData);
        tableData.appendChild(authorData);
        tableData.appendChild(lengthData);
        tableData.appendChild(readData);
        tableData.appendChild(deleteContainer);
        tableData.appendChild(readContainer);

        // Append the new table row to the table
        table.appendChild(tableData);
    }
}

function PrintAllBookInfo() {
    for (var i = 0; i < myLibrary.length; i++) {
        myLibrary[i].info();
    }
}

// Event listener to add books when the book button is pressed
const addButton = document.getElementById("book-button");
const addForm = document.getElementById("book-form");
addButton.addEventListener("click", () => {
    addForm.showModal();
});

// Confirm an additional box
const confirmButton = document.getElementById("confirm-button");
confirmButton.addEventListener("click", (event) => {
    event.preventDefault();

    // Take all the user input and reset the fields
    var nameInput = document.getElementById("name").value;
    var authorInput = document.getElementById("author").value;
    var lengthInput = document.getElementById("length").value;
    var readInput = document.getElementById("read").checked;

    // Create the new book
    new Book(nameInput, authorInput, lengthInput, readInput);

    // close the dialogue box
    addForm.close();

    document.getElementById("book-data-form").reset();

    updateDisplay();
});

// Delete a book based on the delete button
function DeleteBook(Book) {
    let BookIndex = myLibrary.indexOf(Book);
    if (BookIndex !== -1) {
        myLibrary.splice(BookIndex, 1);
    }
}

// Link the delete book event to the delete button

// Toggle the read state of a book
function ReadBook(Book) {
    Book.read();
}

var book1 = new Book("The Hobbit", "Tolkein", 256, false);
var book2 = new Book("Harry Potter", "Rowling", 152, true);
var book3 = new Book("Modern Magick", "King", 268, true);

PrintAllBookInfo();