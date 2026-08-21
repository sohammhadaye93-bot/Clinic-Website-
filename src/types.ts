export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'general' | 'chronic' | 'specialized' | 'cosmetic';
  iconName: string;
}

export interface DoctorProfile {
  name: string;
  qualifications: string;
  titles: string[];
  experience: string;
  education: string;
  languages: string[];
  registration: string;
  bio: string;
  image?: string;
}

export interface ClinicInfo {
  name: string;
  established: number;
  phone: string;
  phoneDisplay: string;
  addressLine1: string;
  addressLine2: string;
  cityStateZip: string;
  fullAddress: string;
  landmark: string;
  consultationFeeDisplay: string;
  consultationFeeNote: string;
  mapsSearchUrl: string;
  mapsEmbedUrl: string;
}

export interface AppointmentFormData {
  patientName: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  reasonForVisit: string;
  additionalNotes?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  message: string;
}
