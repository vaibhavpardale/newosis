import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { cyan: '#00F5D4', volt: '#CCFF00', carbon: '#0D0F12' } } }, plugins: [] };
export default config;
