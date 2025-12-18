// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }
}

class Library {
    #books = [];
    #checkedOut = [];

    constructor(name) {
        this.name = name;
    }

    getBooks() {
        return [...this.#books];
    }

    getCheckedOut() {
        return [...this.#checkedOut];
    }

    addBook(book) {
        this.#books.push(book);
    }

    checkoutBook(title) {
        const idx = this.#books.findIndex((b) => b.title === title);
        if (idx != -1) {
            const book = this.#books[idx];
            this.#books.splice(book,1);
            this.#checkedOut.push(book);
            book.isAvailable = false;
            return true;
        }
        return false;
    }

    returnBook(title) {
        const idx = this.#checkedOut.findIndex((b) => b.title === title);
        if (idx != -1) {
            const book = this.#checkedOut[idx];
            this.#checkedOut.splice(book,1);
            this.#books.push(book);
            book.isAvailable = true;
            return true;
        }
        return false;
    }
}

module.exports = { Book, Library };
