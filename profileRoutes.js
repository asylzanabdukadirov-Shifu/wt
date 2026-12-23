const express = require('express');
const controller = require('../controllers/profileController');
const { validateId, validateProfile } = require('../middleware/validation');

const router = express.Router();

router.get('/', controller.getAllProfiles);
router.get('/:id', validateId, controller.getProfile);
router.post('/', validateProfile, controller.createProfile);
router.put('/:id', validateId, validateProfile, controller.updateProfile);
router.delete('/:id', validateId, controller.deleteProfile);

module.exports = router;
