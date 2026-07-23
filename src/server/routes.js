import { postPredictHandler, getPredictionHistoriesHandler } from "./handler.js";

const routes = [
  {
    method: "POST",
    path: "/predict",
    handler: postPredictHandler,
    options: {
      payload: {
        // Allow image upload
        allow: "multipart/form-data",
        multipart: true,
        maxBytes: 1000000,
      },
    },
  },
  {
    method: 'GET',
    path: '/predict/histories',
    handler: getPredictionHistoriesHandler,
  },
];

export default routes;
