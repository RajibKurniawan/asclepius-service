import { Firestore } from '@google-cloud/firestore';

const db = new Firestore();

const storeData = async (id, data) => {
  const predictionCollection = db.collection('prediction');
  return predictionCollection.doc(id).set(data);
};

export default storeData;
