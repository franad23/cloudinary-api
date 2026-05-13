import mongoose from "mongoose";

const Image = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    url: {
        type: String,
        require: true
    }
    },{
        timestamps: true,
    }
)

export default mongoose.model('Image', Image)