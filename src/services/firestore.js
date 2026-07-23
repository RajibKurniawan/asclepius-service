import { Firestore } from '@google-cloud/firestore';

const db = new Firestore();
const collectionName = 'predictions'

const storeData = async (data) => {
  const predictionCollection = db.collection(collectionName);
  return predictionCollection.doc(data.id).set(data);
};

const getHistoriesData = async () => {
  const snapshot = await db.collection(collectionName).get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    history: doc.data(),
  }));
};

export default {
  storeData,
  getHistoriesData,
};

