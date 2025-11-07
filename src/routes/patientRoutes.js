// Patient routes — CRUD + nested medical notes

const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/patientController');
const auth = require('../middlewares/authMiddleware');
const notesController = require('../controllers/notesController');

// patient core endpoints
router.get('/',       auth, ctrl.listPatients);
router.get('/:id',    auth, ctrl.getPatient);
router.post('/',      auth, ctrl.createPatient);
router.put('/:id',    auth, ctrl.updatePatient);
router.delete('/:id', auth, ctrl.deletePatient);

// nested: medical notes per patient
router.get('/:id/notes',             auth, notesController.listByPatient);
router.post('/:id/notes',            auth, notesController.createForPatient);
router.delete('/:id/notes/:noteId',  auth, notesController.deleteNote);

module.exports = router;
