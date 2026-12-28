const express = require('express');
const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: 'Aarav', role: 'Dev' },
    { id: 2, name: 'Priya', role: 'HR' }
];

// GET all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST add employee
app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.status(201).json(req.body);
});

// PUT update employee by ID
app.put('/employees/:id', (req, res) => {
    const id = Number(req.params.id);
    employees = employees.map(emp => emp.id === id ? { ...emp, ...req.body } : emp);
    res.json({ message: 'Updated' });
});

// DELETE employee by ID
app.delete('/employees/:id', (req, res) => {
    const id = Number(req.params.id);
    employees = employees.filter(emp => emp.id !== id);
    res.json({ message: 'Deleted' });
});

app.listen(3000, () => console.log('Running on http://localhost:3000'));