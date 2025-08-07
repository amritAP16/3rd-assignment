const express = require('express')
const app = express()
const port = 3000;

app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho" }
];

//Get Request
app.get('/books', (req, res) => {
    res.json(books);
})

//Post Request
app.post('/books', (req, res) => {
    const {id, title, author } = req.body;
    books.push({id, title, author});
    console.log(books)
    res.status(201).json({message: 'Books Added', books}) 
})

//Put Request
app.put('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;
    const book = books.find(b => b.id === bookId);

    if(!book) return res.status(404).json({error: 'book not found'})

    book.title = title;
    book.author = author;

    console.log(book)
    res.status(201).json({message: 'Book Added', book})
})

//Delete Request
app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id)
    book = books.filter(b => b.id !== bookId)
    res.status(200).json({message: 'Book Deleted'})
})



app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})