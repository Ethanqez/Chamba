import mongoose, { mongo } from "mongoose";

export default (req, res, next) => {
    if (mongoose.connection.readyState === 1) {
        next()
        return
    }
    res.json({
        error: "No hay conexion a la base de datos"
    })
}