require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let books = [];
let currentId = 1;

const allowedGenres = ['Fiction', 'Non-Fiction', 'Technology', 'Horror', 'History', 'Biography', 'Science', 'Romance'];

app.get('/books', (req, res) => {
    res.status(200).json({ data: books });
});

app.post('/books', (req, res) => {
    const { judulBuku, penulisBuku, genreBuku, tahunTerbit, stokBuku } = req.body;

    if (!judulBuku || !penulisBuku || !genreBuku || tahunTerbit === undefined || stokBuku === undefined) {
        return res.status(400).json({ error: "Semua atribut wajib diisi" });
    }

    if (typeof tahunTerbit !== 'number' || typeof stokBuku !== 'number') {
        return res.status(400).json({ error: "tahunTerbit dan stokBuku harus berupa angka" });
    }

    if (!allowedGenres.includes(genreBuku)) {
        return res.status(400).json({ error: "Genre buku tidak valid" });
    }

    const newBook = {
        id: currentId++,
        judulBuku,
        penulisBuku,
        genreBuku,
        tahunTerbit,
        stokBuku
    };

    books.push(newBook);
    res.status(201).json({ message: "Buku berhasil ditambahkan", data: newBook });
});

app.put('/books/:id', (req, res) => {
    const { id } = req.params;
    const { judulBuku, penulisBuku, genreBuku, tahunTerbit, stokBuku } = req.body;

    const bookIndex = books.findIndex(b => b.id === parseInt(id));

    if (bookIndex === -1) {
        return res.status(404).json({ error: "Buku tidak ditemukan" });
    }

    if (genreBuku && !allowedGenres.includes(genreBuku)) {
        return res.status(400).json({ error: "Genre buku tidak valid" });
    }

    books[bookIndex] = {
        ...books[bookIndex],
        judulBuku: judulBuku !== undefined ? judulBuku : books[bookIndex].judulBuku,
        penulisBuku: penulisBuku !== undefined ? penulisBuku : books[bookIndex].penulisBuku,
        genreBuku: genreBuku !== undefined ? genreBuku : books[bookIndex].genreBuku,
        tahunTerbit: tahunTerbit !== undefined ? tahunTerbit : books[bookIndex].tahunTerbit,
        stokBuku: stokBuku !== undefined ? stokBuku : books[bookIndex].stokBuku
    };

    res.status(200).json({ message: "Buku berhasil diedit", data: books[bookIndex] });
});

app.delete('/books/:id', (req, res) => {
    const { id } = req.params;
    const bookIndex = books.findIndex(b => b.id === parseInt(id));

    if (bookIndex === -1) {
        return res.status(404).json({ error: "Buku tidak ditemukan" });
    }

    const deletedBook = books.splice(bookIndex, 1);
    res.status(200).json({ message: "Buku berhasil dihapus", data: deletedBook[0] });
});

app.use((req, res) => {
    res.status(404).json({ error: "Route tidak ditemukan" });
});

app.listen(port, () => {
    console.log(`Server berjalan pada port ${port}`);
});