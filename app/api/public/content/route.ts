
import {NextResponse} from 'next/server';
import {getSiteContent,getTestimonials} from '../../../lib/content';
export const dynamic='force-dynamic';
export async function GET(){return NextResponse.json({content:await getSiteContent(),testimonials:await getTestimonials()});}
