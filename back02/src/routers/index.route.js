import userModel from '../models/user.models.js';
import { Router } from "express";
const indexRouter = Router();

indexRouter.get('/empleados', async (req, res) => {
  const documentos = await userModel.find();
  res.status(200).json(documentos);
}); 

indexRouter.post('/empleados', async (req, res) => {
  const {id, nombre, puesto} = req.body;
  const document = {id, nombre, puesto};
  try{ 
    const newUser = new userModel(document);
    await newUser.save();
    res.status(200).json({
      message: 'Empleado guardado correctamente', document
    });
  }catch(error){
    res.status(500).json({error: 'Error al guardar el empleado'});
  }
});
export default indexRouter;