import admin from 'firebase-admin';

if (!admin.apps.length && process.env.FIREBASE_PROJECT_ID) {
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: privateKey,
    }),
  });
}

// Export functions that check if Firebase is initialized
export const db = () => {
  if (!admin.apps.length) {
    throw new Error('Firebase Admin not initialized. Please check environment variables.');
  }
  return admin.firestore();
};

export const auth = () => {
  if (!admin.apps.length) {
    throw new Error('Firebase Admin not initialized. Please check environment variables.');
  }
  return admin.auth();
};

export { admin };