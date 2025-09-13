const express = require('express');
const app = express();
const path = require('path');

// Configurar el motor de vistas


app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use('/materialize', express.static(__dirname + '/node_modules/materialize-css/dist/'));



//Servir archivos estaticos desde "public"

app.use(express.static(path.join(__dirname,"public")));

//Importar rutas

const mainRoutes =  require ("./routes/mainRoutes");
const marvelRoutes = require ("./routes/marvelRoutes");


app.use("/marvel", marvelRoutes);
app.use("/", mainRoutes);



//Iniciar Servidor
const PORT = 3000;

app.listen(PORT, () => console.log
(`Servidor en http://localhost:${PORT}`));