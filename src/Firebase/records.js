import { addDoc, collection, onSnapshot } from 'firebase/firestore';
import { db } from './config.js';

export function createRecord(record) {
  return addDoc(collection(db, 'asistencias'), record);
}

export function subscribeToRecords(collectionName, onData, onError) {
  return onSnapshot(collection(db, collectionName), (snapshot) => {
    onData(snapshot.docs.map((document) => ({ ...document.data(), id: document.id })));
  }, onError);
}
