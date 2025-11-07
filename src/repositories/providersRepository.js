// Provider service — business logic for provider CRUD

const { Op } = require('sequelize');
const Provider = require('../models/providerModel');

// -------- READ --------
async function getAllProviders() {
  return Provider.findAll({
    order: [['id', 'DESC']],
  });
}

async function getProviderById(id) {
  return Provider.findByPk(id);
}

async function findByEmail(email) {
  if (!email) return null;
  return Provider.findOne({ where: { email } });
}

// -------- HELPERS --------
function buildDisplayName(data) {
  if (data.display_name && data.display_name.trim()) return data.display_name.trim();
  const fn = (data.first_name || '').trim();
  const ln = (data.last_name || '').trim();
  return `${fn} ${ln}`.trim() || null;
}

// -------- CREATE --------
async function createProvider(data) {
  const display_name = buildDisplayName(data);
  if (!display_name) throw new Error('display_name or (first_name/last_name) required');

  const created = await Provider.create({
    first_name:   data.first_name ?? null,
    last_name:    data.last_name ?? null,
    display_name,
    specialty:    data.specialty ?? null,
    photo_url:    data.photo_url ?? null,
    email:        data.email ?? null,
    phone:        data.phone ?? null,
  });

  return created.toJSON();
}

// -------- UPDATE --------
async function update(id, data) {
  const provider = await Provider.findByPk(id);
  if (!provider) return null;

  const display_name =
    data.hasOwnProperty('display_name') || data.first_name || data.last_name
      ? buildDisplayName({
          display_name: data.display_name,
          first_name: data.first_name ?? provider.first_name,
          last_name: data.last_name ?? provider.last_name,
        }) || provider.display_name
      : provider.display_name;

  await provider.update({
    first_name: data.hasOwnProperty('first_name') ? data.first_name : provider.first_name,
    last_name: data.hasOwnProperty('last_name') ? data.last_name : provider.last_name,
    display_name,
    specialty: data.hasOwnProperty('specialty') ? data.specialty : provider.specialty,
    photo_url: data.hasOwnProperty('photo_url') ? data.photo_url : provider.photo_url,
    email: data.hasOwnProperty('email') ? data.email : provider.email,
    phone: data.hasOwnProperty('phone') ? data.phone : provider.phone,
  });

  return provider.toJSON();
}

// -------- DELETE --------
async function deleteById(id) {
  const provider = await Provider.findByPk(id);
  if (!provider) return false;
  await provider.destroy();
  return true;
}

module.exports = {
  getAllProviders,
  getProviderById,
  findByEmail,
  createProvider,
  update,
  delete: deleteById,
};
