
const express = require('express'); 
const router = express.Router(); 
const FilmesController = require('../Controller/FilmesController'); 


router.get('/', FilmesController.getFilmes); 
 

router.post('/', FilmesController.createFilmes); 
 

router.put('/:id', FilmesController.updateFilmes); 

router.delete('/:id', FilmesController.deleteFilmes); 
 
module.exports = router;