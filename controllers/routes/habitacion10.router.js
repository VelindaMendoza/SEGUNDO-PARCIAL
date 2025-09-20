const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitacion10.controller');

router.get('/', controller.index);

router.get('/create', controller.createForm);

router.post('/create', controller.create);

router.get('/:id', controller.show);

module.exports = router;