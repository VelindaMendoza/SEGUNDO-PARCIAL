const habitaciones = [
  { id: 1, noHabitacion: '101' },
  { id: 2, noHabitacion: '102' }
];

module.exports = {
  index: (req, res) => {
    res.render('index10', { habitaciones });
  },

  createForm: (req, res) => {
    res.render('create10');
  },

  create: (req, res) => {
    const { id, noHabitacion } = req.body;
    if (!id || !noHabitacion) {
      return res.status(400).send('Faltan datos: id y noHabitacion');
    }

    const exists = habitaciones.find(h => String(h.id) === String(id));
    if (exists) {
      return res.status(400).send('Ya existe una habitación con ese id');
    }

    habitaciones.push({ id: Number(id), noHabitacion: String(noHabitacion) });
    res.redirect('/habitaciones');
  },

  show: (req, res) => {
    const id = req.params.id;
    const habitacion = habitaciones.find(h => String(h.id) === String(id));

    if (!habitacion) {
      return res.status(404).send('Habitación no encontrada');
    }

    res.render('show10', { habitacion });
  }
};