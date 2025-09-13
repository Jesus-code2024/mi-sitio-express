const express = require('express');
const router = express.Router();
const marvelController = require('../controllers/marvelController');

router.get("/", marvelController.index);
router.post("/add", marvelController.save);

module.exports = router;
