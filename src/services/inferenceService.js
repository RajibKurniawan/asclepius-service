import * as tf from "@tensorflow/tfjs-node";
import InputError from "../exceptions/InputError.js";

const predictClassification = async (model, image) => {
  try {
    const tensor = tf.node
      .decodeJpeg(image)
      .resizeNearestNeighbor([224, 224])
      .expandDims()
      .toFloat();

    const prediction = model.predict(tensor);
    const score = prediction.dataSync()[0];

    const result = score > 0.5 ? "Cancer" : "Non-cancer";

    const suggestion =
      result === "Cancer"
        ? "Segera periksa ke dokter!"
        : "Penyakit kanker tidak terdeteksi.";

    const finalResult = {
      result,
      suggestion,
    };

    return finalResult;
  } catch (error) {
    throw new InputError(`Terjadi kesalahan dalam melakukan prediksi`);
  }
};

export default predictClassification;
