import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const WHATSAPP_NUMBER = '919752477577'
export const PHONE_NUMBER = '+919752477577'
export const BUSINESS_NAME = 'Amit Travels'
export const BUSINESS_FULL_NAME = 'Amit Travels – Car Rental in Jabalpur'
export const BUSINESS_ADDRESS = 'Niranjan Vihar, University Road, South Civil Lines, Pachpedi, South Civil Lines, Jabalpur, Madhya Pradesh – 482001'
export const BUSINESS_WEBSITE = 'amittravelsjbp.com'

export function whatsappLink(message) {
  const text = encodeURIComponent(message || 'Hello Amit Travels, I want to book a taxi. Please share availability and fare details.')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}

export function telLink() {
  return `tel:${PHONE_NUMBER}`
}
