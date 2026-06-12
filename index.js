//inicializar libreria:

const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 4000;

app.use(express.static(path.join(__dirname, 'views/planetas')));
app.use(express.static(path.join(__dirname, 'views/img')));
app.use(express.static(path.join(__dirname, 'views/css')));

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Ruta dinámica para manejar /planetas/:planet
app.get('/planetas/:planet', (req, res) => {
    const name = req.params.planet;
    const ejsPath = path.join(__dirname, 'views', 'planetas', `${name}.ejs`);
    const htmlPath = path.join(__dirname, 'views', 'planetas', `${name}.html`);

    if (fs.existsSync(ejsPath)) {
        return res.render(`planetas/${name}`);
    }

    if (fs.existsSync(htmlPath)) {
        return res.sendFile(htmlPath);
    }

    return res.status(404).send('Página no encontrada');
});
// Ruta para la página de inicio - PRUEBA

app.get('/', (req, res) => {
    res.render('planetas/index');
});

//con el metodo get cargar la vista index
//   /home
app.get('/home', (req, res) => {
    res.render('planetas/index');
});

//Planetas
app.get('/mercurio', (req, res) => {
    res.render('planetas/mercurio');
});

app.get('/venus', (req, res) => {
    res.render('planetas/venus');
});

app.get('/tierra', (req, res) => {
    res.render('planetas/tierra');
});

app.get('/marte', (req, res) => {
    res.render('planetas/marte');
});

app.get('/jupiter', (req, res) => {
    res.render('planetas/jupiter');
}); 

app.get('/saturno', (req, res) => {
    res.render('planetas/saturno');
});

app.get('/urano', (req, res) => {
    res.render('planetas/urano');
});     

app.get('/neptuno', (req, res) => {
    res.render('planetas/neptuno');
});

app.get('/pluton', (req, res) => {
    res.render('planetas/pluton');
});


//...


const serever = app.listen(PORT, function() {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});














