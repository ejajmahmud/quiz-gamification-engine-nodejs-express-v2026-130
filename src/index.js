const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'quiz-gamification-engine-nodejs-express-v2026-130',
        category: 'Quiz & Gamification Engagement Engine',
        tech: 'JavaScript / Node.js Express API',
        status: 'active'
    });
});

app.listen(PORT, () => {
    console.log(`[quiz-gamification-engine-nodejs-express-v2026-130] Service listening on port ${PORT}`);
});
