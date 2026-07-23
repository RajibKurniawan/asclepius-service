import db from "./firestore";

const getHistoriesData = async () => {
  const snapshot = await db.collection('prediction').get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    history: doc.data(),
  }));
};

export default getHistoriesData;
