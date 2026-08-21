import { ClinicInfo, DoctorProfile, ServiceItem } from '../types';

export const CLINIC_INFO: ClinicInfo = {
  name: 'The Shree Clinic',
  established: 2021,
  phone: '8591573997',
  phoneDisplay: '+91 85915 73997',
  addressLine1: 'S. No. 8, Rangwala Building',
  addressLine2: "D'Lima Street, Dockyard Road",
  cityStateZip: 'Mumbai, Maharashtra 400010',
  fullAddress: "S. No. 8, Rangwala Building, D'Lima Street, Dockyard Road, Mumbai, Maharashtra 400010",
  landmark: 'Near Dockyard Station',
  consultationFeeDisplay: '₹300 - ₹500',
  consultationFeeNote: 'Consultation fee may vary. Please confirm the current fee when booking.',
  mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=The+Shree+Clinic+Rangwala+Building+D+Lima+Street+Dockyard+Road+Mumbai+400010",
  // Accurate OpenStreetMap / Google Maps embed centered around D'Lima Street, Dockyard Road Mumbai
  mapsEmbedUrl: "https://maps.google.com/maps?q=Rangwala%20Building,%20D%20Lima%20Street,%20Dockyard%20Road,%20Mumbai%20400010&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export const DOCTOR_PROFILE: DoctorProfile = {
  name: 'Dr. Pranesh Patil',
  qualifications: 'MD-General Medicine (Ay)',
  titles: ['Consultant Physician', 'Cosmetologist'],
  experience: '4+ Years of Experience',
  education: 'Maharashtra University of Health Sciences (MUHS), Nashik',
  languages: ['English', 'Hindi'],
  registration: '82225 - MCIM, 2016',
  bio: 'Dr. Pranesh Patil brings compassionate clinical expertise, personalized assessment, and dedicated care to patients in Dockyard Road and South Mumbai. With qualifications in General Medicine from MUHS Nashik and specialized practice in Cosmetology, he focuses on holistic diagnosis and attentive individual treatment plans.',
  image: './IMG_20260821_182912.jpg',
};

export const CLINIC_SERVICES: ServiceItem[] = [
  {
    id: 'general-consultation',
    title: 'General Consultation',
    description: 'Professional consultation for common health concerns and medical conditions.',
    category: 'general',
    iconName: 'Stethoscope',
  },
  {
    id: 'general-illness',
    title: 'General Illness',
    description: 'Assessment and management of common illnesses and health complaints.',
    category: 'general',
    iconName: 'Activity',
  },
  {
    id: 'hypertension-management',
    title: 'Hypertension Management',
    description: 'Medical consultation and management support for high blood pressure.',
    category: 'chronic',
    iconName: 'HeartPulse',
  },
  {
    id: 'diabetes-management',
    title: 'Diabetes Management',
    description: 'Consultation and ongoing management guidance for diabetes-related concerns.',
    category: 'chronic',
    iconName: 'ShieldAlert',
  },
  {
    id: 'fever-treatment',
    title: 'Fever Treatment',
    description: 'Evaluation and treatment guidance for fever and associated symptoms.',
    category: 'general',
    iconName: 'Thermometer',
  },
  {
    id: 'infection-care',
    title: 'Infection Care',
    description: 'Medical consultation for common infections and related health concerns.',
    category: 'general',
    iconName: 'ShieldCheck',
  },
  {
    id: 'skin-disease-treatments',
    title: 'Skin Disease Treatments',
    description: 'Consultation for selected skin-related concerns.',
    category: 'specialized',
    iconName: 'Sparkles',
  },
  {
    id: 'trichology',
    title: 'Trichology',
    description: 'Consultation related to hair and scalp concerns.',
    category: 'specialized',
    iconName: 'Layers',
  },
  {
    id: 'cosmetology',
    title: 'Cosmetology',
    description: 'Professional consultation for cosmetic and appearance-related concerns.',
    category: 'cosmetic',
    iconName: 'Sparkle',
  },
];

export interface ClinicTiming {
  day: string;
  isSunday: boolean;
  slots: string[];
}

export const CLINIC_TIMINGS: ClinicTiming[] = [
  {
    day: 'Monday – Saturday',
    isSunday: false,
    slots: ['10:30 AM – 1:30 PM', '6:30 PM – 9:30 PM'],
  },
  {
    day: 'Sunday',
    isSunday: true,
    slots: ['10:30 AM – 1:30 PM (Morning Only)'],
  },
];

/**
 * Calculates current clinic status based on Indian Standard Time (IST - UTC+5:30)
 */
export function getClinicStatus(): {
  isOpen: boolean;
  statusText: string;
  nextSessionText: string;
} {
  try {
    const now = new Date();
    // Convert to IST
    const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
    const istOffset = 5.5 * 3600000;
    const istDate = new Date(utcTime + istOffset);

    const day = istDate.getDay(); // 0 is Sunday, 1 is Monday ... 6 is Saturday
    const hours = istDate.getHours();
    const minutes = istDate.getMinutes();
    const currentMinutes = hours * 60 + minutes;

    // Slot 1: 10:30 AM to 1:30 PM -> 10*60+30 = 630 to 13*60+30 = 810
    const slot1Start = 10 * 60 + 30; // 630
    const slot1End = 13 * 60 + 30; // 810

    // Slot 2: 6:30 PM to 9:30 PM -> 18*60+30 = 1110 to 21*60+30 = 1290
    const slot2Start = 18 * 60 + 30; // 1110
    const slot2End = 21 * 60 + 30; // 1290

    if (day === 0) {
      // Sunday: Only Slot 1
      if (currentMinutes >= slot1Start && currentMinutes <= slot1End) {
        return {
          isOpen: true,
          statusText: 'Open Now (Sunday Morning Session)',
          nextSessionText: 'Closes at 1:30 PM today',
        };
      } else if (currentMinutes < slot1Start) {
        return {
          isOpen: false,
          statusText: 'Closed Currently',
          nextSessionText: 'Opens today at 10:30 AM',
        };
      } else {
        return {
          isOpen: false,
          statusText: 'Closed for the day',
          nextSessionText: 'Opens Monday at 10:30 AM',
        };
      }
    } else {
      // Monday to Saturday
      if (currentMinutes >= slot1Start && currentMinutes <= slot1End) {
        return {
          isOpen: true,
          statusText: 'Open Now (Morning Session)',
          nextSessionText: 'Morning session ends at 1:30 PM',
        };
      } else if (currentMinutes >= slot2Start && currentMinutes <= slot2End) {
        return {
          isOpen: true,
          statusText: 'Open Now (Evening Session)',
          nextSessionText: 'Evening session ends at 9:30 PM',
        };
      } else if (currentMinutes < slot1Start) {
        return {
          isOpen: false,
          statusText: 'Closed Currently',
          nextSessionText: 'Opens today at 10:30 AM',
        };
      } else if (currentMinutes < slot2Start) {
        return {
          isOpen: false,
          statusText: 'Afternoon Break',
          nextSessionText: 'Evening session starts at 6:30 PM',
        };
      } else {
        return {
          isOpen: false,
          statusText: 'Closed for the night',
          nextSessionText: 'Opens tomorrow at 10:30 AM',
        };
      }
    }
  } catch {
    return {
      isOpen: true,
      statusText: 'Consultation Hours: 10:30 AM – 1:30 PM & 6:30 PM – 9:30 PM',
      nextSessionText: 'Mon–Sat (Morning & Evening), Sun (Morning)',
    };
  }
}
