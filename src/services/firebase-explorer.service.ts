import { collection, getDocs, query, limit, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export class FirebaseExplorerService {
  async exploreCollections(): Promise<any> {
    try {
      console.log('🔍 Explorando colecciones de Firebase...');

      // Lista de colecciones comunes que podrían existir en Simonkey
      const collectionsToCheck = [
        'users',
        'sessions',
        'user_sessions',
        'analytics',
        'subscriptions',
        'concepts',
        'subjects',
        'questions',
        'answers',
        'progress',
        'activity',
        'metrics',
        'usage',
        'events'
      ];

      const results: any = {};

      for (const collectionName of collectionsToCheck) {
        try {
          const collectionRef = collection(db, collectionName);
          const q = query(collectionRef, limit(1));
          const snapshot = await getDocs(q);

          if (!snapshot.empty) {
            const doc = snapshot.docs[0];
            results[collectionName] = {
              exists: true,
              sampleDocument: doc.data(),
              documentCount: snapshot.size
            };
            console.log(`✅ Colección '${collectionName}' encontrada con datos`);
          } else {
            results[collectionName] = {
              exists: true,
              empty: true
            };
            console.log(`📝 Colección '${collectionName}' existe pero está vacía`);
          }
        } catch (error: any) {
          results[collectionName] = {
            exists: false,
            error: error.message
          };
          console.log(`❌ Colección '${collectionName}' no accesible: ${error.message}`);
        }
      }

      return results;
    } catch (error) {
      console.error('Error explorando Firebase:', error);
      throw error;
    }
  }

  async getCollectionSample(collectionName: string, sampleSize: number = 5) {
    try {
      const collectionRef = collection(db, collectionName);
      const q = query(collectionRef, limit(sampleSize));
      const snapshot = await getDocs(q);

      return snapshot.docs.map(doc => ({
        id: doc.id,
        data: doc.data()
      }));
    } catch (error) {
      console.error(`Error obteniendo muestra de ${collectionName}:`, error);
      return [];
    }
  }
}