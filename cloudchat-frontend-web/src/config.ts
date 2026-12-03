


const fallbackApiUrl = 'http://localhost:8080';


export const rawApiUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
export const API_BASE_URL = (rawApiUrl || fallbackApiUrl).replace(/\/+$/, '');



const fallbackWsUrl = 'ws://localhost:8080/ws-chat';

export const rawWsUrl = (import.meta.env.VITE_WS_URL as string | undefined)?.trim();
export const WS_URL = (rawWsUrl || fallbackWsUrl).replace(/\/+$/, '');


export const isDev = Boolean(import.meta.env.DEV);