const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.post("/create-product", async (req, res, next) => {
  try {
    const data = await Product.create(req.body);
    res.json(data);
  } catch (error) { next(error); }
});

router.get("/", async (req, res, next) => {
  try {
    const data = await Product.find();
    res.json(data);
  } catch (error) { next(error); }
});

router.get("/edit-product/:id", async (req, res, next) => {
  try {
    const data = await Product.findById(req.params.id);
    if (!data) return res.status(404).json({ msg: "No encontrado" });
    res.json(data);
  } catch (error) { next(error); }
});

router.put("/update-product/:id", async (req, res, next) => {
  try {
    const data = await Product.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(data);
  } catch (error) { next(error); }
});

router.delete("/delete-product/:id", async (req, res, next) => {
  try {
    await Product.findByIdAndRemove(req.params.id);
    res.status(200).json({ msg: "Eliminado correctamente" });
  } catch (error) { next(error); }
});

module.exports = router;