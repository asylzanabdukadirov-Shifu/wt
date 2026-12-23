const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const httpError = require('./middleware/httpError');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api/profiles', profileRoutes);

app.use((req, res, next) => {
    next(httpError(404, 'Route not found'));
});

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    let message = err.message;

    if (err.type === 'entity.parse.failed') {
        message = 'Invalid JSON body';
    } else if (status === 500) {
        console.error(err);
        message = 'Internal server error';
    }

    res.status(status).json({ error: message });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Portfolio API is running at http://localhost:${PORT}`);
    });
}

module.exports = app;
