const profiles = [
    {
        id: 1,
        name: 'Aruzhan Karimova',
        email: 'aruzhan@example.com',
        title: 'Backend Developer',
        bio: 'Builds REST APIs and enjoys working with databases.',
        skills: ['JavaScript', 'Node.js']
    },
    {
        id: 2,
        name: 'Miras Sadykov',
        email: 'miras@example.com',
        title: 'UI Designer',
        bio: 'Designs user-friendly interfaces for web applications.',
        skills: ['Figma', 'HTML', 'CSS']
    }
];

let nextId = 3;

function getAll() {
    return profiles;
}

function getById(id) {
    return profiles.find(profile => profile.id === id);
}

function create(data) {
    const profile = { id: nextId++, ...data };
    profiles.push(profile);
    return profile;
}

function update(id, data) {
    const index = profiles.findIndex(profile => profile.id === id);
    if (index === -1) return null;

    profiles[index] = { id, ...data };
    return profiles[index];
}

function remove(id) {
    const index = profiles.findIndex(profile => profile.id === id);
    if (index === -1) return null;

    return profiles.splice(index, 1)[0];
}

module.exports = { getAll, getById, create, update, remove };
