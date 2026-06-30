const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const multer = require('../middlewares/multer_config');

const stuffCtlr = require('../controllers/stuff');


router.post('/',auth,multer,stuffCtlr.createThing);

router.put('/:id',auth,multer,stuffCtlr.modifyThing);

router.delete('/:id',auth,stuffCtlr.deleteThing);

router.get('/:id',auth,stuffCtlr.getOneThing)

router.get('/',auth, stuffCtlr.getAllThings);


module.exports = router;