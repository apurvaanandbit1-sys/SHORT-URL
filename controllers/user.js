const bcrypt = require("bcryptjs");
const User = require("../models/user");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.render("signup", { error: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render("signup", { error: "Email already registered. Please log in." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            name,
            email,
            password: hashedPassword,
        });

        return res.redirect("/login");
    } catch (err) {
        return res.render("signup", { error: "Failed to create account. Please try again." });
    }
}

async function handleUserLogin(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.render("login", {
                error: "Please enter both email and password",
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.render("login", {
                error: "Invalid Username or Password",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render("login", {
                error: "Invalid Username or Password",
            });
        }

        const token = setUser(user);
        res.cookie("uid", token, { httpOnly: true });
        return res.redirect("/");
    } catch (err) {
        return res.render("login", {
            error: "An error occurred during login. Please try again.",
        });
    }
}

async function handleUserLogout(req, res) {
    res.clearCookie("uid");
    return res.redirect("/login");
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
    handleUserLogout,
};
