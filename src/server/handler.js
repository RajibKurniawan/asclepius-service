import crypto from 'crypto';
import predictClassification from '../services/inferenceService.js';
import storeData from '../services/storeData.js';
import getHistoriesData from '../services/getHistoriesData.js';

export const postPredictHandler = async (request, h) => {
  const { image } = request.payload;
  const { model } = request.server.app;

  const {
    result,
    suggestion,
  } = await predictClassification(model, image);

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const data = {
    id,
    result,
    suggestion,
    createdAt,
  };

  await storeData(data);

  const response = h.response({
    status: 'success',
    message: 'Model is predicted successfully',
    data,
  });

  response.code(201);
  return response;
};

export const getPredictionHistoriesHandler = async () => {
  const histories = await getHistoriesData();

  return {
    status: 'success',
    data: histories,
  };
};
