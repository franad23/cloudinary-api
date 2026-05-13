import { uploadImage } from "../config/uploadImages.js"

async function saveImage(req, res) {
    try {
        const response = await uploadImage(req.file)
        res.status(201).json({
            message: 'Imagen Guardada!',
            url: response.url
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Error al guardar imagen"
        })
    }
}

export {saveImage}