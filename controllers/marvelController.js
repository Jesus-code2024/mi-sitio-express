let personajes = []; 

const index = (req, res) => {
  res.render("marvel", { personajes });
};

const save = (req, res) => {
  const { nombre, alias, poder, equipo} = req.body;
  personajes.push({ nombre, alias, poder, equipo});
  res.redirect("/marvel");
};

module.exports = { index, save };
