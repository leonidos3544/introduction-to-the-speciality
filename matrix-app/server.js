const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { det, multiply, inverse } = require('./matrix');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { success: false, error: 'Слишком много запросов, попробуйте позже' }
});
app.use('/api/', limiter);

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/calc', (req, res) => {
    try {
        const { type, a, b } = req.body;
        
        if (!type || !a) {
            return res.status(400).json({ 
                success: false, 
                error: 'Отсутствуют обязательные поля' 
            });
        }

        let result;
        if (type === 'det') {
            result = det(a);
        } else if (type === 'mul') {
            if (!b) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'Для умножения нужны две матрицы' 
                });
            }
            result = multiply(a, b);
        } else if (type === 'inv') {
            result = inverse(a);
        } else {
            return res.status(400).json({ 
                success: false, 
                error: 'Неизвестный тип операции' 
            });
        }
        
        res.json({ success: true, data: result });
    } catch (e) {
        res.status(400).json({ success: false, error: e.message });
    }
});

app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Страница не найдена' });
});

app.use((err, req, res, next) => {
    console.error('Server error:', err.message);
    res.status(500).json({ 
        success: false, 
        error: 'Внутренняя ошибка сервера' 
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`✅ Запущено: http://localhost:${PORT}`);
    });
}

module.exports = app;
