const router = require('express').Router();
const c = require('../controllers/listingController'); // <- must resolve to the file above

router.get('/', c.list);
router.post('/', c.create);
router.patch('/:id', c.update);
router.delete('/:id', c.remove);

module.exports = router;
