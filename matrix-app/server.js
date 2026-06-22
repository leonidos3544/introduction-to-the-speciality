const express = require('express');
const path = require('path');
const { det, multiply, inverse } = require('./matrix');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/calc', (req, res) => {
    try {
        const { type, a, b } = req.body;
        let result;
        if (type === 'det') result = det(a);
        else if (type === 'mul') result = multiply(a, b);
        else if (type === 'inv') result = inverse(a);
        else throw new Error('Неизвестный тип операции');
        res.json({ success: true, data: result });
    } catch (e) {
        res.status(400).json({ success: false, error: e.message });
    }
});

app.listen(PORT, () => console.log(`✅ Запущено: http://localhost:${PORT}`));

module.exports = app;
