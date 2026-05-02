export type CustomerStatus = 'Baru' | 'Dihubungi' | 'Qualified' | 'Handover'

export interface Customer {
  id: string
  name: string
  marketing: string
  phone: string
  mobile: string
  email: string
  city: string
  country: string
  status: CustomerStatus
  date: string
  active: boolean
}

export type InquiryStatus = 'OPEN' | 'IN PROGRESS' | 'QUOTED' | 'DEAL' | 'CANCEL'

export interface Inquiry {
  id: string
  marketing: string
  customer: string
  incoterm: string
  pol: string
  pod: string
  qty: string
  commodity: string
  quotation: 'BELUM' | 'SUDAH'
  date: string
  status: InquiryStatus
}
