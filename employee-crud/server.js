const express = require('express');
const app = express();
   app.use(express.json());
let employees = [
    { id: 1, name: 'Ajay ',role: 'Dev' },
    { id: 2, name: 'Aakash', role: 'HR' }
];
app.get('/employees', (req,res) => {
    res.json(employees);
});
app.post('/employees', (req,res) => {
    employees.push(req.body);
    res.status(201).json(req.body);
    });
app.put('/employees/:id', (req, res) => {
    const id = Number(req.params.id);
    employees = employees.map(emp => emp.id === id ? { ...emp, ...req.body } : emp);
    res.json({ message: 'Updated' });
    });
app.delete('/employees/:id', (req, res) => {
    const id = Number(req.params.id);
    employees = employees.filter(emp => emp.id !== id);
    res.json({ message: 'Deleted' });
    });
app.listen(3000, () => console.log('Running on http://localhost:3000'));