const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');
const profileModel = require('../models/profileModel');

test('unexpected model error returns HTTP 500 and a safe JSON message', async () => {
    const original = profileModel.getAll;
    profileModel.getAll = () => {
        throw new Error('Simulated model failure');
    };

    const server = app.listen(0, '127.0.0.1');
    try {
        await new Promise(resolve => server.once('listening', resolve));
        const response = await fetch(
            `http://127.0.0.1:${server.address().port}/api/profiles`
        );
        assert.equal(response.status, 500);
        assert.deepEqual(await response.json(), { error: 'Internal server error' });
    } finally {
        profileModel.getAll = original;
        await new Promise(resolve => server.close(resolve));
    }
});
