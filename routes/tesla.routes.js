import { Router } from 'express';
import {
  getAllTesla,
  getTeslaById,
  postTesla,
  putTesla,
  deleteTesla
} from '../controllers/tesla.controller.js';

const tesla = Router();

tesla.get('/', getAllTesla);
tesla.get('/:id', getTeslaById);
tesla.post('/', postTesla);
tesla.put('/:id', putTesla);
tesla.delete('/:id', deleteTesla);

export default tesla;
