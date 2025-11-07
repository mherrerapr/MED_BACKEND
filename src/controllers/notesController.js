// Controller for patient medical notes
// Basic CRUD scoped to patient_id

const MedicalNote = require('../models/medicalNoteModel');

// GET /patients/:id/notes
async function listByPatient(req, res) {
  try {
    const { id } = req.params;
    const notes = await MedicalNote.findAll({
      where: { patient_id: id },
      order: [['created_at', 'DESC']],
    });
    res.json(notes);
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
}

// POST /patients/:id/notes
async function createForPatient(req, res) {
  try {
    const { id } = req.params;
    const { note } = req.body;
    if (!note) return res.status(400).json({ message: 'note is required' });

    const created = await MedicalNote.create({
      patient_id: id,
      note,
      created_by: req.user?.email, // optional if auth is in place
    });

    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
}

// DELETE /patients/:id/notes/:noteId
async function deleteNote(req, res) {
  try {
    const { id, noteId } = req.params;
    const deleted = await MedicalNote.destroy({
      where: { id: noteId, patient_id: id },
    });

    if (!deleted) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Deleted' });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { listByPatient, createForPatient, deleteNote };
