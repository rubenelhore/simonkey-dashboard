import { db } from '@/lib/firebase-admin';
import {
  DocumentData,
  QueryDocumentSnapshot,
  Timestamp,
  FieldValue
} from 'firebase-admin/firestore';

export class FirebaseService {
  protected get db() {
    return db();
  }

  // Obtener usuarios activos por período
  async getActiveUsers(startDate: Date, endDate: Date): Promise<number> {
    const snapshot = await this.db
      .collection('studySessions')
      .where('startTime', '>=', Timestamp.fromDate(startDate))
      .where('startTime', '<=', Timestamp.fromDate(endDate))
      .get();

    const uniqueUsers = new Set<string>();

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      if (data.userId) {
        uniqueUsers.add(data.userId);
      }
    });

    return uniqueUsers.size;
  }

  // Distribución de suscripciones
  async getSubscriptionDistribution() {
    const snapshot = await this.db.collection('users').get();

    const distribution = {
      free: 0,
      pro: 0,
      school: 0,
      university: 0
    };

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      const subscription = data.subscription || 'free';
      if (subscription in distribution) {
        distribution[subscription as keyof typeof distribution]++;
      }
    });

    const total = Object.values(distribution).reduce((a, b) => a + b, 0);

    return Object.entries(distribution).map(([type, count]) => ({
      type,
      count,
      percentage: total > 0 ? (count / total) * 100 : 0
    }));
  }

  // Obtener usuarios registrados entre fechas
  async getUsersRegisteredBetween(startDate: Date, endDate: Date): Promise<string[]> {
    const snapshot = await this.db
      .collection('users')
      .where('createdAt', '>=', Timestamp.fromDate(startDate))
      .where('createdAt', '<=', Timestamp.fromDate(endDate))
      .get();

    return snapshot.docs.map(doc => doc.id);
  }

  // Obtener usuarios activos entre fechas (retorna IDs)
  async getActiveUsersBetween(startDate: Date, endDate: Date): Promise<string[]> {
    const snapshot = await this.db
      .collection('studySessions')
      .where('startTime', '>=', Timestamp.fromDate(startDate))
      .where('startTime', '<=', Timestamp.fromDate(endDate))
      .get();

    const uniqueUsers = new Set<string>();

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      if (data.userId) {
        uniqueUsers.add(data.userId);
      }
    });

    return Array.from(uniqueUsers);
  }

  // Obtener sesiones entre fechas
  async getSessionsBetween(startDate: Date, endDate: Date): Promise<DocumentData[]> {
    const snapshot = await this.db
      .collection('studySessions')
      .where('startTime', '>=', Timestamp.fromDate(startDate))
      .where('startTime', '<=', Timestamp.fromDate(endDate))
      .get();

    return snapshot.docs.map(doc => doc.data());
  }

  // Obtener total de usuarios
  async getTotalUsers(): Promise<number> {
    const snapshot = await this.db.collection('users').count().get();
    return snapshot.data().count;
  }

  // Obtener estadísticas de una colección
  async getCollectionStats(collectionName: string, field?: string) {
    const snapshot = await this.db.collection(collectionName).get();

    if (!field) {
      return {
        count: snapshot.size,
        lastUpdated: new Date()
      };
    }

    let sum = 0;
    let count = 0;

    snapshot.docs.forEach(doc => {
      const data = doc.data();
      if (data[field] && typeof data[field] === 'number') {
        sum += data[field];
        count++;
      }
    });

    return {
      count: snapshot.size,
      average: count > 0 ? sum / count : 0,
      sum,
      lastUpdated: new Date()
    };
  }
}