const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const dotenv = require('dotenv');
const path = require('path');
const { MongoMemoryServer } = require('mongodb-memory-server');

const Person = require('./models/Person');

dotenv.config();

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

async function connectDB() {
    try {
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        await mongoose.connect(uri);
        console.log('Connected to MongoDB (In-Memory)');
    } catch (err) {
        console.error('Could not connect to MongoDB:', err.message);
        process.exit(1);
    }
}

connectDB();

app.get('/person', async (req, res) => {
    try {
        const people = await Person.find();
        res.render('index', { people });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/person/new', (req, res) => {
    res.render('new');
});

app.post('/person', async (req, res) => {
    try {
        const { name, age, gender, mobileNumber } = req.body;
        const person = new Person({ name, age, gender, mobileNumber });
        await person.save();
        res.redirect('/person');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

app.get('/person/:id/edit', async (req, res) => {
    try {
        const person = await Person.findById(req.params.id);
        if (!person) return res.status(404).send('Person not found');
        res.render('edit', { person });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.put('/person/:id', async (req, res) => {
    try {
        const { name, age, gender, mobileNumber } = req.body;
        await Person.findByIdAndUpdate(req.params.id, { name, age, gender, mobileNumber });
        res.redirect('/person');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

app.get('/person/:id/delete', async (req, res) => {
    try {
        const person = await Person.findById(req.params.id);
        if (!person) return res.status(404).send('Person not found');
        res.render('delete', { person });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.delete('/person/:id', async (req, res) => {
    try {
        await Person.findByIdAndDelete(req.params.id);
        res.redirect('/person');
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/', (req, res) => {
    res.redirect('/person');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
