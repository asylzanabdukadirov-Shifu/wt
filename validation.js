const httpError = require('./httpError');

function validateId(req, res, next) {
    const id = Number(req.params.id);
    if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id < 1) {
        return next(httpError(400, 'ID must be a positive integer'));
    }

    req.profileId = id;
    next();
}

function validateProfile(req, res, next) {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return next(httpError(400, 'Request body must be a JSON object'));
    }

    const required = ['name', 'email', 'title', 'bio'];
    const missing = required.filter(field =>
        typeof body[field] !== 'string' || body[field].trim() === ''
    );

    if (missing.length > 0) {
        return next(httpError(400, 'Required fields: ' + missing.join(', ')));
    }

    const email = body.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return next(httpError(400, 'Email format is invalid'));
    }

    if (body.skills !== undefined && (
        !Array.isArray(body.skills) ||
        body.skills.some(skill => typeof skill !== 'string' || skill.trim() === '')
    )) {
        return next(httpError(400, 'Skills must be an array of non-empty strings'));
    }

    req.profileData = {
        name: body.name.trim(),
        email,
        title: body.title.trim(),
        bio: body.bio.trim(),
        skills: (body.skills || []).map(skill => skill.trim())
    };

    next();
}

module.exports = { validateId, validateProfile };
