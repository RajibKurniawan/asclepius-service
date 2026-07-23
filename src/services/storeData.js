import { Firestore } from '@google-cloud/firestore';

const db = new Firestore();

const storeData = async (data) => {
  const predictionCollection = db.collection('prediction');
  return predictionCollection.doc(data.id).set(data);
};

export default storeData;
