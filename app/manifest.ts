import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'สำนักกฎหมายเที่ยงธรรมทนายความ — ทนายเดชอุดม อุบลราชธานี',
    short_name: 'เที่ยงธรรมทนายความ',
    description:
      'หาทนาย จ้างทนาย ปรึกษากฎหมายออนไลน์ รับว่าความคดีแพ่ง อาญา ครอบครัว มรดก ที่ดิน ทั่วราชอาณาจักร',
    start_url: '/th',
    scope: '/',
    display: 'standalone',
    background_color: '#f4f1ea',
    theme_color: '#111a29',
    lang: 'th-TH',
    dir: 'auto',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
