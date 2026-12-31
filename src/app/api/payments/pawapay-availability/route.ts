import { NextRequest, NextResponse } from 'next/server';
import {
  fetchPawaPayDepositAvailability,
  getPawaPayConfigForCountry,
} from '@/lib/pawapay';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const countryParam = searchParams.get('country') || 'CD';
  const countryConfig = getPawaPayConfigForCountry(countryParam);

  const availability = await fetchPawaPayDepositAvailability(countryConfig?.countryCode3);

  return NextResponse.json(
    {
      country: countryConfig?.countryCode || countryParam,
      availability,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    }
  );
}
