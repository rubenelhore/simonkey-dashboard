import { NextResponse } from 'next/server';
import { FirebaseExplorerService } from '@/services/firebase-explorer.service';

export async function GET() {
  try {
    const explorerService = new FirebaseExplorerService();

    console.log('🚀 Iniciando exploración de Firebase...');
    const collections = await explorerService.exploreCollections();

    // Obtener muestras de las colecciones que existen
    const samples: any = {};
    for (const [collectionName, info] of Object.entries(collections)) {
      if ((info as any).exists && !(info as any).empty) {
        samples[collectionName] = await explorerService.getCollectionSample(collectionName, 3);
      }
    }

    return NextResponse.json({
      success: true,
      collections,
      samples,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error explorando Firebase:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}