import cloudinary from "./cloudinary.js";

export async function uploadImage(file) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "uploads" },
      (error, result) => {
        if (error) return reject(error);

        resolve(result);
      }
    );

    stream.end(file.buffer);
  });
}