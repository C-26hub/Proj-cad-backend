const ProjectEntry = require('../models/ProjectEntry');

exports.listEntries = async (req, res) => {
  try {
    const entries = await ProjectEntry.find();
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar projetos.', error: error.message });
  }
};

exports.getEntryById = async (req, res) => {
  try {
    const entry = await ProjectEntry.findById(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Projeto não encontrado.' });
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar o projeto.', error: error.message });
  }
};

exports.createEntry = async (req, res) => {
  try {
    const entry = await ProjectEntry.create(req.body);
    res.status(201).json(entry);
  } catch (error) {
    res.status(400).json({ message: 'Erro ao criar projeto. Verifique os dados.', error: error.message });
  }
};

exports.updateEntry = async (req, res) => {
  try {
    const entry = await ProjectEntry.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!entry) return res.status(404).json({ message: 'Projeto não encontrado.' });
    res.json(entry);
  } catch (error) {
    res.status(400).json({ message: 'Erro ao atualizar projeto.', error: error.message });
  }
};

exports.deleteEntry = async (req, res) => {
  try {
    const entry = await ProjectEntry.findByIdAndDelete(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Projeto não encontrado.' });
    res.json({ message: 'Projeto removido com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao remover projeto.', error: error.message });
  }
};