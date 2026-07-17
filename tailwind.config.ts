import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'], theme: { extend: { colors: { ivory:'#FAF7F5', cream:'#F1ECE6', gold:'#C8A96A', ink:'#141414' }, fontFamily: { display:['var(--font-playfair)'], sans:['var(--font-poppins)'] } } }, plugins: [] } satisfies Config;
