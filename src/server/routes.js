import { postPredictHandler } from './handler.js';

const routes = [
  {
    method: 'POST',
    path: '/predict',
    handler: postPredictHandler,
    options: {
      payload: {
        // Allow image upload
        allow: 'multipart/form-data',
        multipart: true,
      },
    },
  },
];

export default routes;
