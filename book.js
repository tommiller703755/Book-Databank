// Library array
const myLibrary = []

// Book constructor function
function Book(name, author, length, read) {
    if (!new.target) {
        throw Error("This function must be run using new.")
    }

    // Save the book data
    this.name = name;
    this.author = author;
    this.length = length;
    this.read = read;

    // append the book to myLibrary and update the display
    myLibrary.push(this);
    UpdateBookDisplay();
}

// Book prototype function
Book.prototype.info = function() {
    if (this.read) {
        console.log(`${this.name} by ${this.author}, ${this.length}. You've read this one.`);
    } else {
        console.log(`${this.name} by ${this.author}, ${this.length}. You haven't read this yet.`);
    }
}

Book.prototype.readToggle = function() {
    this.read = !this.read;
}

// General functions
function GetAllInfo() {
    for (let i = 0; i < myLibrary.length; i++) {
        myLibrary[i].info();
    }
}

function UpdateBookDisplay() {

    // Get the book table and clear all element
    let BookTable = document.getElementById("book-table");
    BookTable.innerHTML = "";

    // create and fill the header row
    let headerRow = document.createElement("tr");
    
    let headerName = document.createElement("th");
    headerName.textContent = "Title";
    headerRow.appendChild(headerName);

    let headerAuthor = document.createElement("th");
    headerAuthor.textContent = "Author";
    headerRow.appendChild(headerAuthor);

    let headerLength = document.createElement("th");
    headerLength.textContent = "Length";
    headerRow.appendChild(headerLength);
    
    let headerRead = document.createElement("th");
    headerRead.textContent = "Read?"
    headerRow.appendChild(headerRead);

    let headerDelete = document.createElement("th");
    headerDelete.textContent = "Delete Book";
    headerRow.appendChild(headerDelete);

    let headerReadToggle = document.createElement("th");
    headerReadToggle.textContent = "Read it!";
    headerRow.appendChild(headerReadToggle);
    BookTable.appendChild(headerRow);

    // Loop through the library
    for (let i = 0; i < myLibrary.length; i++) {
        // Get this iterations book
        let book = myLibrary[i];

        // Create the book row and data
        const bookRow = document.createElement("tr");
        const nameData = document.createElement("td");
        nameData.textContent = book.name;
        const authorData = document.createElement("td");
        authorData.textContent = book.author;
        const lengthData = document.createElement("td");
        lengthData.textContent = book.length + " pages";
        const readData = document.createElement("td");
        if (book.read) {
            readData.textContent = "Read";
        } else {
            readData.textContent = "Not Read"
        }

        // Create the books delete button
        const deleteContainer = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Remove book";
        deleteButton.classList.add("delete-button");

        // Create the event listener for this delete Button
        deleteButton.addEventListener("click", () => {
            let bookIndex = myLibrary.indexOf(book);
            if (bookIndex > -1) {
                myLibrary.splice(bookIndex, 1);
            }
            UpdateBookDisplay();
        });
        deleteContainer.appendChild(deleteButton);

        // Create the books read toggle
        const readContainer = document.createElement("td");
        const readButton = document.createElement("button");
        if (book.read) {
            readButton.textContent = "Read it!";
        } else {
            readButton.textContent = "Unread?"
        }
        readButton.classList.add("read-button");

        // Create the event listener for this read button
        readButton.addEventListener("click", () => {
            book.readToggle();
            UpdateBookDisplay();
        });
        readContainer.appendChild(readButton);

        // Append all the data to the new table row
        bookRow.appendChild(nameData);
        bookRow.appendChild(authorData);
        bookRow.appendChild(lengthData);
        bookRow.appendChild(readData);
        bookRow.appendChild(deleteContainer);
        bookRow.appendChild(readContainer);

        // Append the table row to the table itself
        BookTable.appendChild(bookRow);
    }

}

// Event listeners
// click the open-dialogue button
const openButton = document.getElementById("open-dialogue");
const dialogue = document.getElementById("book-form");
openButton.addEventListener("click", () => {
    dialogue.showModal();
});

// Get the confirm button and form elements from the document
const confirmButton = document.getElementById("confirm-button");
const nameInput = document.getElementById("name");
const authorInput = document.getElementById("author");
const lengthInput = document.getElementById("length");
const readInput = document.getElementById("read");
confirmButton.addEventListener("click", (event) => {
    event.preventDefault();

    // Create new book and close dailogue box
    new Book(nameInput.value, authorInput.value, lengthInput.value, readInput.checked);
    dialogue.close();

    // Clear all input fields
    nameInput.reset();
    authorInput.reset();
    lengthInput.reset();
    readInput.reset();

    console.log("New book created");
});

// Default books
new Book("The Hobbit", "Tolkein", 560, true);
new Book("Spark", "Someone", 269, false);