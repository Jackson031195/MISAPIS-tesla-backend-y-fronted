import Tesla from '../models/tesla.model.js';
import mongoose from 'mongoose';

export const getAllTesla = async (req, res) => {
  try {
    const autos = await Tesla.find({}, { __v: 0 });
    if (autos.length === 0) return res.status(404).json({ msg: 'No hay vehículos Tesla registrados' });
    res.status(200).json({ teslas: autos }); // ✅ nombre 'teslas' coincide con el frontend
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener los vehículos' });
  }
};

export const getTeslaById = async (req, res) => {
  const id = req.params.id;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ msg: 'ID no válido' });
    const auto = await Tesla.findById(id);
    if (!auto) return res.status(404).json({ msg: 'Vehículo no encontrado' });
    res.status(200).json({ auto });
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener el vehículo' });
  }
};

export const postTesla = async (req, res) => {
  try {
    const nuevoTesla = new Tesla(req.body);
    await nuevoTesla.save();
    res.status(201).json({ msg: 'Vehículo Tesla agregado', auto: nuevoTesla });
  } catch (error) {
    res.status(500).json({ msg: 'Error al guardar el vehículo' });
  }
};

export const putTesla = async (req, res) => {
  const id = req.params.id;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ msg: 'ID no válido' });
    const actualizado = await Tesla.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!actualizado) return res.status(404).json({ msg: 'Vehículo no encontrado' });
    res.status(200).json({ msg: 'Vehículo actualizado', auto: actualizado });
  } catch (error) {
    res.status(500).json({ msg: 'Error al actualizar el vehículo' });
  }
};

export const deleteTesla = async (req, res) => {
  const id = req.params.id;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ msg: 'ID no válido' });
    const eliminado = await Tesla.findByIdAndDelete(id);
    if (!eliminado) return res.status(404).json({ msg: 'Vehículo no encontrado' });
    res.status(200).json({ msg: 'Vehículo eliminado correctamente', auto: eliminado });
  } catch (error) {
    res.status(500).json({ msg: 'Error al eliminar el vehículo' });
  }
};
