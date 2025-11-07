// Controller for provider entity
// Handles REST operations and delegates business logic to providersService

const providersService = require('../services/providersService');

// POST /providers
async function create(req, res) {
  try {
    const provider = await providersService.createProvider(req.body);
    res.status(201).json(provider);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// GET /providers
async function getAll(req, res) {
  try {
    const providers = await providersService.getAllProviders();
    res.json(providers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// GET /providers/:id
async function getById(req, res) {
  try {
    const provider = await providersService.getProviderById(req.params.id);
    res.json(provider);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

// PUT /providers/:id
async function update(req, res) {
  try {
    const updated = await providersService.updateProvider(req.params.id, req.body);
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// DELETE /providers/:id
async function remove(req, res) {
  try {
    await providersService.deleteProvider(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

module.exports = { create, getAll, getById, update, remove };
