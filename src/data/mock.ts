import type { Customer, Inquiry } from '../types'

export const MARKETERS = ['Andini Putri', 'Bagus Pradana', 'Citra Hastuti', 'Dimas Setiawan', 'Erlangga Wibowo']

export const CUSTOMERS: Customer[] = [
  { id: 'C-001', name: 'PT Samudera Berkat',  marketing: 'Andini', phone: '0812-3456-7890', mobile: '0856-1111-2222', email: 'hendra@samudera.co.id',   city: 'Surabaya',   country: 'Indonesia', status: 'Baru',      date: '30 Apr', active: true  },
  { id: 'C-002', name: 'CV Nusantara Trans',  marketing: 'Bagus',  phone: '0821-9876-5432', mobile: '0877-3333-4444', email: 'dewi@nusantaratrans.com',  city: 'Jakarta',    country: 'Indonesia', status: 'Dihubungi', date: '30 Apr', active: true  },
  { id: 'C-003', name: 'PT Maju Bersama',     marketing: 'Andini', phone: '0815-2233-4455', mobile: '0813-5555-6666', email: 'ahmad@majubersama.co.id',  city: 'Semarang',   country: 'Indonesia', status: 'Qualified', date: '29 Apr', active: true  },
  { id: 'C-004', name: 'PT Bahari Mandiri',   marketing: 'Citra',  phone: '0822-6677-8899', mobile: '0819-7777-8888', email: 'siti@baharimandiri.com',   city: 'Makassar',   country: 'Indonesia', status: 'Handover',  date: '28 Apr', active: true  },
  { id: 'C-005', name: 'CV Tirta Jaya',       marketing: 'Bagus',  phone: '0813-1122-3344', mobile: '0856-9999-0000', email: 'budi@tirtajaya.co.id',     city: 'Medan',      country: 'Indonesia', status: 'Baru',      date: '27 Apr', active: true  },
  { id: 'C-006', name: 'PT Lautan Mas',       marketing: 'Dimas',  phone: '0856-7788-9900', mobile: '0812-2244-6688', email: 'rina@lautanmas.com',       city: 'Balikpapan', country: 'Indonesia', status: 'Dihubungi', date: '26 Apr', active: true  },
  { id: 'C-007', name: 'PT Karya Anugerah',   marketing: 'Citra',  phone: '0877-5544-3322', mobile: '0821-1357-2468', email: 'joko@karyaanugerah.co.id', city: 'Bandung',    country: 'Indonesia', status: 'Qualified', date: '25 Apr', active: false },
  { id: 'C-008', name: 'CV Mitra Bahari',     marketing: 'Andini', phone: '0819-4433-2211', mobile: '0815-8642-1357', email: 'sri@mitrabahari.com',      city: 'Denpasar',   country: 'Indonesia', status: 'Handover',  date: '24 Apr', active: true  },
]

export const INQUIRIES: Inquiry[] = [
  { id: 'INQ-047', marketing: 'Andini', customer: 'PT Samudera Berkat', incoterm: 'FOB', pol: 'Surabaya',   pod: 'Singapore', qty: '3 x 20ft',  commodity: 'Electronic Goods',  quotation: 'SUDAH', date: '30 Apr', status: 'QUOTED'      },
  { id: 'INQ-046', marketing: 'Bagus',  customer: 'CV Nusantara Trans', incoterm: 'DDP', pol: 'Jakarta',    pod: 'Bandung',   qty: '2 truk',    commodity: 'General Cargo',     quotation: 'BELUM', date: '30 Apr', status: 'IN PROGRESS' },
  { id: 'INQ-045', marketing: 'Andini', customer: 'PT Maju Bersama',    incoterm: 'CIF', pol: 'Semarang',   pod: 'Batam',     qty: '1 x 40ft',  commodity: 'Machinery Parts',   quotation: 'BELUM', date: '29 Apr', status: 'OPEN'        },
  { id: 'INQ-044', marketing: 'Dimas',  customer: 'PT Lautan Mas',      incoterm: 'FOB', pol: 'Balikpapan', pod: 'Surabaya',  qty: '18 ton',    commodity: 'Coal',              quotation: 'SUDAH', date: '29 Apr', status: 'DEAL'        },
  { id: 'INQ-043', marketing: 'Bagus',  customer: 'CV Tirta Jaya',      incoterm: 'EXW', pol: 'Medan',      pod: 'Pekanbaru', qty: '1 truk',    commodity: 'FMCG',              quotation: 'BELUM', date: '28 Apr', status: 'IN PROGRESS' },
  { id: 'INQ-042', marketing: 'Citra',  customer: 'PT Karya Anugerah',  incoterm: 'CFR', pol: 'Bandung',    pod: 'Makassar',  qty: '2 x 20ft',  commodity: 'Textile',           quotation: 'SUDAH', date: '27 Apr', status: 'DEAL'        },
  { id: 'INQ-041', marketing: 'Andini', customer: 'CV Mitra Bahari',    incoterm: 'FOB', pol: 'Denpasar',   pod: 'Surabaya',  qty: '1 x 40ft',  commodity: 'Furniture',         quotation: 'BELUM', date: '26 Apr', status: 'OPEN'        },
  { id: 'INQ-040', marketing: 'Citra',  customer: 'PT Bahari Mandiri',  incoterm: 'DDP', pol: 'Makassar',   pod: 'Pare-Pare', qty: '3 truk',    commodity: 'Building Material', quotation: 'SUDAH', date: '25 Apr', status: 'CANCEL'      },
]

export const CUSTOMER_STATUS_COLOR: Record<string, string> = {
  'Baru':      'oklch(0.55 0.15 250)',
  'Dihubungi': 'oklch(0.55 0.16 200)',
  'Qualified': 'oklch(0.6 0.16 155)',
  'Handover':  'oklch(0.55 0.18 270)',
}

export const INQUIRY_STATUS_COLOR: Record<string, string> = {
  'OPEN':        'oklch(0.55 0.15 250)',
  'IN PROGRESS': 'oklch(0.55 0.16 200)',
  'QUOTED':      'oklch(0.55 0.14 270)',
  'DEAL':        'oklch(0.55 0.16 145)',
  'CANCEL':      'oklch(0.55 0.18 25)',
}
