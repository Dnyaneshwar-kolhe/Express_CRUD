const fs = require("fs");
const path = require("path");

const filepath = path.join(__dirname, "../data/users.json");

// Read users
function readUsers() {
    const data = fs.readFileSync(filepath, "utf-8");
    return JSON.parse(data);
}

// Write Users
function writeUsers(data) {
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

// Get - All users 
exports.getUsers = (req, res) => {
    const users = readUsers();
    res.json(users);
};

// Get by userId
exports.getUsersById = (req, res) => {
    const users = readUsers();
    const user = users.find(u => String(u.id) === String(req.params.id));
    if (!user) {
        return res.status(404).send("User Not Found");
    }
    res.json(user);
};

// Post - Add User
exports.addUsers = (req, res) => {
    const users = readUsers();

    const maxId = users.length > 0 ? Math.max(...users.map(u => Number(u.id) || 0)) : 0;
    const newUser = {
        id: String(maxId + 1),
        name: req.body.name,
        email: req.body.email
    };

    users.push(newUser);
    writeUsers(users);
    res.status(201).json(newUser);
};

// Put - Update user
exports.upadteUsers = (req, res) => {
    const users = readUsers();
    const index = users.findIndex(u => String(u.id) === String(req.params.id));
    if (index === -1) {
        return res.status(404).send("User Not Found");
    }

    users[index].name = req.body.name || users[index].name;
    users[index].email = req.body.email || users[index].email;
    writeUsers(users);
    res.send("User updated successfully");
};

// Delete user
exports.deleteUsers = (req, res) => {
    const users = readUsers();
    const filteredUsers = users.filter(u => String(u.id) !== String(req.params.id));

    if (filteredUsers.length === users.length) {
        return res.status(404).send("User Not Found");
    }

    writeUsers(filteredUsers);
    res.send("User deleted successfully");
};