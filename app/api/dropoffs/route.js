import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const market = searchParams.get('market');

    let query = supabase
      .from('dropoffs')
      .select('*')
      .order('created_at', { ascending: false });

    if (market) {
      query = query.eq('market', market);
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    const { data, error } = await supabase
      .from('dropoffs')
      .insert([{
        market: body.market,
        product: body.product,
        packs_dropped: parseInt(body.packsDropped),
        free_samples: parseInt(body.freeSamples) || 0,
        recipient_name: body.recipientName || null,
        price: parseFloat(body.price),
        commission: parseFloat(body.commission)
      }])
      .select();

    if (error) throw error;

    return NextResponse.json(data[0]);
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
