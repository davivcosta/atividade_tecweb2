const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/products.json');

/**
 * Lê os dados do arquivo products.json
 * @returns {Promise<Array>} Array de produtos
 */
async function readData() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // Arquivo não existe, retorna array vazio
      console.log('Arquivo não encontrado, retornando array vazio');
      return [];
    }
    throw error;
  }
}

/**
 * Escreve dados no arquivo products.json
 * @param {Array} data - Array de produtos para escrever
 * @returns {Promise<void>}
 */
async function writeData(data) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    console.log('Dados salvos com sucesso');
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
    throw error;
  }
}

module.exports = {
  readData,
  writeData
};
