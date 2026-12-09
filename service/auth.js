const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is required");
}

function setUser(user) {
    return jwt.sign(
        {
            _id: user._id,
            email: user.email,
            name: user.name,
        },
        JWT_SECRET
    );
}

function getUser(token) {
    if (!token) return null;
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null;
    }
}

module.exports = {
    setUser,
    getUser,
};
