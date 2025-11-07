// Providers service — business logic and validation layer for provider entities

const providersRepository = require('../repositories/providersRepository');

const providersService = {
  // create new provider — ensures unique email and valid name set
  async createProvider(data) {
    const { display_name, first_name, last_name, photo_url, specialty, email, phone } = data;

    if (!(display_name && display_name.trim()) && !(first_name || last_name)) {
      throw new Error('Debes enviar display_name o (first_name / last_name).');
    }

    if (email) {
      const existing = await providersRepository.findByEmail(email);
      if (existing) throw new Error('El email ya está en uso.');
    }

    return await providersRepository.createProvider({
      display_name,
      first_name,
      last_name,
      photo_url,
      specialty,
      email,
      phone,
    });
  },

  // fetch all providers
  async getAllProviders() {
    return await providersRepository.getAllProviders();
  },

  // get provider by id
  async getProviderById(id) {
    const provider = await providersRepository.getProviderById(id);
    if (!provider) throw new Error('Doctor no encontrado.');
    return provider;
  },

  // update provider data — checks email uniqueness
  async updateProvider(id, data) {
    if (data?.email) {
      const existing = await providersRepository.findByEmail(data.email);
      if (existing && Number(existing.id) !== Number(id)) {
        throw new Error('El email ya está en uso por otro proveedor.');
      }
    }

    const updated = await providersRepository.update(id, data);
    if (!updated) throw new Error('Doctor no encontrado o no actualizado.');
    return updated;
  },

  // delete provider by id
  async deleteProvider(id) {
    const ok = await providersRepository.delete(id);
    if (!ok) throw new Error('Doctor no encontrado.');
    return true;
  },
};

module.exports = providersService;
