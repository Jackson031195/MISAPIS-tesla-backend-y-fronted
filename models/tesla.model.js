import mongoose from "mongoose";

const teslaSchema = new mongoose.Schema({
  modelo: {
    type: String,
    required: true
  },
  año: {
    type: Number,
    required: true
  },
  autonomia: {
    type: Number, // km por carga
    required: false
  },
  precio: {
    type: Number,
    required: true
  },
  disponible: {
    type: Boolean,
    default: true
  },
  img: {
    type: String ,
    requerid: true
  }
});

const Tesla = mongoose.model('Tesla', teslaSchema);

export default Tesla;

