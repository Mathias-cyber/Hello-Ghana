export type Language = 'fr' | 'en';

export type City = 'Accra' | 'Kumasi' | 'Cape Coast' | 'Takoradi' | 'Tamale';

export type CourseCategory = 'general' | 'intensive' | 'business' | 'beginners' | 'exam_prep';

export type BookingStatus = 'En attente' | 'Paiement en cours' | 'Confirmée' | 'Annulée' | 'Terminée';

export type PaymentMethod = 'orange_money' | 'mtn_momo' | 'card_whatsapp';

export type UserRole = 'client' | 'admin';

export interface Certificate {
  id: string;
  name: string;
  organization: string;
  minWeeksRequired: number;
  description: string;
  sampleImageUrl?: string;
}

export interface Course {
  id: string;
  schoolId: string;
  name: string;
  category: CourseCategory;
  description: string;
  minDurationWeeks: number;
  maxDurationWeeks: number;
  hoursPerWeek: number;
  registrationFeeEur: number;
  tuitionFeePerWeekEur: number;
  materialIncluded: boolean;
  examIncluded: boolean;
  certificateAwarded: string;
  levelRequired: string;
  enrollmentRequirements: string[];
}

export interface Testimonial {
  id: string;
  schoolId: string;
  studentName: string;
  studentCountry: string;
  studentPhoto: string;
  courseTaken: string;
  durationWeeks: number;
  rating: number;
  comment: string;
  date: string;
}

export interface School {
  id: string;
  name: string;
  logo: string;
  bannerImage: string;
  galleryImages: string[];
  city: City;
  neighborhood: string;
  address: string;
  lat: number;
  lng: number;
  description: string;
  shortDescription: string;
  history: string;
  foundedYear: number;
  totalStudents: number;
  internationalRatio: string;
  teachingMethods: string[];
  campusAmenities: string[];
  website?: string;
  phone: string;
  email: string;
  accreditation: string;
  verified: boolean;
  rating: number;
  reviewsCount: number;
  startingPriceEur: number;
  hasAccommodation: boolean;
  courses: Course[];
  testimonials: Testimonial[];
  certificates: Certificate[];
}

export interface Booking {
  id: string;
  userId: string;
  schoolId: string;
  courseId: string;
  schoolName: string;
  courseName: string;
  startDate: string;
  durationWeeks: number;
  tuitionFeeEur: number;
  registrationFeeEur: number;
  accommodationOption: 'none' | 'shared_dorm' | 'private_studio' | 'host_family';
  accommodationFeeEur: number;
  totalAmountEur: number;
  paymentMethod: PaymentMethod;
  paymentStatus: BookingStatus;
  paymentReference?: string;
  createdAt: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  studentCountry: string;
  notes?: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface SiteSettings {
  officialWhatsAppNumber: string;
  officialEmail: string;
  contactAddress: string;
  currencySymbol: string;
  exchangeRateEurToGhs: number;
  orangeMoneyInstructions: string;
  mtnMoMoInstructions: string;
  whatsappPaymentNotice: string;
}
