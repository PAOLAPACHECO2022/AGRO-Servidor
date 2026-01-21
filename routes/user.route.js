const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ ok: false, message: "Usuario no encontrado" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ ok: false, message: "Contraseña incorrecta" });

    res.json({ ok: true, id: user.cedula, user });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

router.post("/register", async (req, res) => {
  try {
    const { password, ...userData } = req.body;
    if (userData._id === "" || userData._id === null) delete userData._id;

    const newUser = new User({ ...userData, password });
    await newUser.save();
    res.status(201).json({ ok: true, message: "Usuario registrado" });
  } catch (error) { res.status(400).json({ ok: false, error: error.message }); }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findOne({ cedula: req.params.id });
    if (!user) return res.status(404).json({ message: "No encontrado" });
    res.json(user);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

module.exports = router;