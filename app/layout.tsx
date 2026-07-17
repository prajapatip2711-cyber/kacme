import type { Metadata } from 'next';
import { Playfair_Display, Poppins } from 'next/font/google';
import './globals.css';
const playfair = Playfair_Display({ subsets:['latin'], variable:'--font-playfair' });
const poppins = Poppins({ subsets:['latin'], weight:['300','400','500','600','700'], variable:'--font-poppins' });
export const metadata: Metadata = { title:"K-a'cme Hair & Beauty Salon | Luxury Salon in Surat", description:'Luxury hair, beauty, makeup and bridal salon in Parle Point, Surat.', metadataBase:new URL('https://kacmesalon.com'), openGraph:{title:"K-a'cme Hair & Beauty Salon",description:'Luxury hair and beauty experience in Surat.',images:['/images/source/salon-front.png']}, twitter:{card:'summary_large_image'} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" className={`${playfair.variable} ${poppins.variable}`}><body>{children}</body></html>; }
