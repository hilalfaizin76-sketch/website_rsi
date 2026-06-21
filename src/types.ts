export interface Article {
  id: string;
  title: string;
  tag: string;
  image: string;
  summary: string;
  content: string;
  date: string;
  author: string;
}

export interface DoctorSchedule {
  id: string;
  name: string;
  specialty: string;
  days: string[];
  hours: string;
}

export interface Booking {
  id: string;
  patientName: string;
  patientNik: string;
  phone: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  specialty: string;
  doctorName: string;
  bookingDate: string;
  queueNumber: string;
  createdAt: string;
}
