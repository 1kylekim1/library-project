const myLibrary = []

function Book(title, author, pages, read) {
    this.title = title;
    this.author = "by " + author;
    this.pages = pages + " pages";
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBooks() {
    document.querySelectorAll(".card").forEach(card => card.remove());
    for (let i = myLibrary.length - 1; i >= 0; i--) {
        const card = document.createElement("div");
        card.classList.add("card");
        const p1 = document.createElement("p");
        p1.textContent = myLibrary[i].title;
        p1.classList.add("card-title")
        const p2 = document.createElement("p");
        p2.textContent = myLibrary[i].author;
        p2.classList.add("card-author")
        const p3 = document.createElement("p");
        p3.textContent = myLibrary[i].pages;
        p3.classList.add("card-pages")
        const p4 = document.createElement("p");
        p4.textContent = myLibrary[i].read ? "Read" : "Not Read";
        p4.classList.add("card-read")
        card.append(p1, p2, p3, p4);
        const trash = document.createElement("img");
        trash.src = "icons/trash.svg"
        trash.classList.add("trash-icon");
        trash.addEventListener("click", () => {
            myLibrary.splice(i, 1);
            displayBooks();
        })
        const read = document.createElement("img");
        read.src = "icons/book.svg"
        read.classList.add("read-icon");
        read.addEventListener("click", () => {
            myLibrary[i].read = !myLibrary[i].read;
            displayBooks();
        })
        const actions = document.createElement("div");
        actions.classList.add("card-actions");
        actions.append(read, trash);
        card.append(actions);
        document.body.appendChild(card);
    }
}

const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");

document.querySelector("#add-btn").addEventListener("click", () => dialog.showModal());
document.querySelector("#cancel-btn").addEventListener("click", () => dialog.close());

form.addEventListener("submit", (e) => {
    e.preventDefault();

    addBookToLibrary(
        document.querySelector("#title").value,
        document.querySelector("#author").value,
        document.querySelector("#pages").value,
        document.querySelector("#read").checked
    );

    displayBooks();

    form.reset();
    dialog.close();
})

addBookToLibrary("Fooled by Randomness: The Hidden Role of Chance in Life and in the Markets", "Nicholas Taleb", 368, "Read");
addBookToLibrary("The Brothers Karamazov", "Fyodor Dostoevsky", 824, "Read");
addBookToLibrary("Harry Potter and the Philosopher's Stone", "J.K. Rowling", 233, "Read");
displayBooks();
displayBooks();