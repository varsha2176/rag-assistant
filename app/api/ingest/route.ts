import { NextRequest, NextResponse } from 'next/server';
import { ingestText } from '../../../lib/rag';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text } = body;

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    ingestText(text);

    return NextResponse.json({
      message: 'Text ingested successfully',
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to ingest text' },
      { status: 500 }
    );
  }
}