const User = require("../models/User");

exports.signupUser = async (req, res) => {
  try {
    console.log("Signup request body:", req.body);

    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const normalizedEmail = email.toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({
      name,
      email: normalizedEmail,
      phone,
      password
    });

    await user.save();

    return res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Server error during signup" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    console.log("Login request body:", req.body);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const normalizedEmail = email.toLowerCase();

    const admins = [
      { email: "viswadh963@gmail.com", password: "varsha@17", name: "Viswadh" },
      { email: "bharath.budhireddy05@gmail.com", password: "B.bharath@123", name: "Bharath" }
    ];

    const admin = admins.find(
      (a) => a.email === normalizedEmail && a.password === password
    );

    if (admin) {
      return res.status(200).json({
        role: "admin",
        name: admin.name
      });
    }
    // normal user login from database
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    return res.status(200).json({
      role: "user",
      name: user.name
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Server error during login" });
  }
};