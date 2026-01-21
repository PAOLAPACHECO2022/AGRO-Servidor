const mongoose = require("mongoose");
const Schema = mongoose.Schema;

let productSchema = new Schema(
  {
    name: { type: String, required: true },
    descripcion: { type: String },
    precio: { type: Number },
    cantidad: { type: Number }, // Cambiado a Number
    fecha: { type: Date, default: Date.now },
    estado: {
      type: String,
      enum: ["activo", "inactivo"],
      default: "activo"
    }
  },
  { collection: "products" }
);

module.exports = mongoose.model("Product", productSchema);