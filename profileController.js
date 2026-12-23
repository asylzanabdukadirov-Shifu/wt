const profileModel = require('../models/profileModel');
const httpError = require('../middleware/httpError');

function getAllProfiles(req, res) {
    res.status(200).json(profileModel.getAll());
}

function getProfile(req, res, next) {
    const profile = profileModel.getById(req.profileId);
    if (!profile) return next(httpError(404, 'Profile not found'));

    res.status(200).json(profile);
}

function createProfile(req, res) {
    const profile = profileModel.create(req.profileData);
    res.status(201).json(profile);
}

function updateProfile(req, res, next) {
    const profile = profileModel.update(req.profileId, req.profileData);
    if (!profile) return next(httpError(404, 'Profile not found'));

    res.status(200).json(profile);
}

function deleteProfile(req, res, next) {
    const profile = profileModel.remove(req.profileId);
    if (!profile) return next(httpError(404, 'Profile not found'));

    res.status(200).json({ message: 'Profile deleted', profile });
}

module.exports = {
    getAllProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
};
