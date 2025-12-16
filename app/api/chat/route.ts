import { NextRequest, NextResponse } from 'next/server';
import { askQuestion } from '../../../lib/rag';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question } = body;

    if (!question || typeof question !== 'string') {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    const answer = askQuestion(question);

    return NextResponse.json({
      answer,
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process question' },
      { status: 500 }
    );
  }
}