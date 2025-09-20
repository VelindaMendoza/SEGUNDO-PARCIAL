const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const habitacionRouter = require('./routes/habitacion10.router');
app.use('/habitaciones', habitacionRouter);

app.get('/', (req, res) => res.redirect('/habitaciones'));

app.listen(port, () => console.log(`Servidor en http://localhost:${port}`));