const express = require('express');
const db = require('../database');

const {
    isValidTitle,
    isValidDescription
} = require('../utils/validation');

const router = express.Router();

// Obtener todas las tareas
router.get('/', (req, res) => {
    const tasks = db.prepare(
        'SELECT * FROM tasks ORDER BY id DESC'
    ).all();

    res.json(tasks);
});

// Crear una tarea
router.post('/', (req, res) => {
    const { title, description = '' } = req.body || {};

    if (!isValidTitle(title)) {
        return res.status(400).json({
            error: 'El título debe contener entre 1 y 120 caracteres'
        });
    }

    if (!isValidDescription(description)) {
        return res.status(400).json({
            error: 'Descripción inválida. Máximo 1000 caracteres'
        });
    }

    const result = db.prepare(
        'INSERT INTO tasks (title, description) VALUES (?, ?)'
    ).run(title.trim(), description);

    const task = db.prepare(
        'SELECT * FROM tasks WHERE id = ?'
    ).get(result.lastInsertRowid);

    res.status(201).json(task);
});

// Cambiar el estado de una tarea
router.patch('/:id', (req, res) => {
    const { completed } = req.body || {};

    if (typeof completed !== 'boolean') {
        return res.status(400).json({
            error: 'Estado inválido'
        });
    }

    const result = db.prepare(
        'UPDATE tasks SET completed = ? WHERE id = ?'
    ).run(completed ? 1 : 0, req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: 'Tarea no encontrada'
        });
    }

    res.json({ message: 'Tarea actualizada' });
});

// Eliminar una tarea
router.delete('/:id', (req, res) => {
    const result = db.prepare(
        'DELETE FROM tasks WHERE id = ?'
    ).run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: 'Tarea no encontrada'
        });
    }

    res.json({ message: 'Tarea eliminada' });
});

module.exports = router;
