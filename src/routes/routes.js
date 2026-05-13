import { Router } from "express";
import { saveImage } from "../controllers/images.controllers.js";
import { upload } from "../middleware/multer.js";

const routes = Router();

routes.post('/', upload.single('image'), saveImage)

export {routes}