import { Firestore } from '@google-cloud/firestore';

const db = new Firestore();

const storeData = async (data) => {
  const predictionCollection = db.collection('prediction');
  return predictionCollection.doc(data.id).set(data);
};

const getHistoriesData = async () => {
  const snapshot = await db.collection('prediction').get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    history: doc.data(),
  }));
};

export default {
  storeData,
  getHistoriesData,
};

