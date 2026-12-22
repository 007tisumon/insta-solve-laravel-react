export type UserRole = 'customer' | 'provider' | 'administrator';

export type DhakaArea =
    | 'Mirpur'
    | 'Uttara'
    | 'Dhanmondi'
    | 'Mohammadpur'
    | 'Badda'
    | 'Gulshan'
    | 'Banani'
    | 'Bashundhara'
    | 'Rampura'
    | 'Motijheel';

export type BookingStatus =
    | 'Pending'
    | 'Confirmed'
    | 'Provider assigned'
    | 'Accepted'
    | 'On the way'
    | 'In progress'
    | 'Completed'
    | 'Closed'
    | 'Cancelled'
    | 'Rejected'
    | 'Rescheduled'
    | 'Disputed';

export type PaymentStatus = 'Pending' | 'Paid' | 'Failed' | 'Refunded';

export type ProviderVerificationStatus = 'Pending' | 'Verified' | 'Rejected';

export type ServiceCategory = {
    id: number;
    name: string;
    slug: string;
    description: string;
    icon: string;
};

export type Service = {
    id: number;
    name: string;
    categoryId: number;
    description: string;
    pricingMode: 'Fixed' | 'Inspection';
    price: number;
    duration: string;
    rating: number;
    reviewCount: number;
    image: string;
};

export type Customer = {
    id: number;
    name: string;
    phone: string;
    email: string;
    avatar: string;
};

export type Provider = {
    id: number;
    name: string;
    avatar: string;
    professionalTitle: string;
    experienceYears: number;
    skills: string[];
    serviceAreas: DhakaArea[];
    rating: number;
    reviewCount: number;
    verificationStatus: ProviderVerificationStatus;
    availability: 'Available' | 'Busy' | 'Offline';
};

export type Booking = {
    id: number;
    reference: string;
    customerId: number;
    providerId: number | null;
    serviceId: number;
    area: DhakaArea;
    address: string;
    scheduledDate: string;
    scheduledTime: string;
    bookingStatus: BookingStatus;
    paymentStatus: PaymentStatus;
    amount: number;
    instructions: string;
};

export type Payment = {
    id: number;
    bookingId: number;
    customerName: string;
    providerName: string;
    method: 'Cash' | 'bKash' | 'Nagad';
    amount: number;
    commission: number;
    providerPayout: number;
    status: PaymentStatus;
    paidAt: string | null;
};

export type Review = {
    id: number;
    bookingId: number;
    customerName: string;
    providerName: string;
    serviceName: string;
    rating: number;
    comment: string;
    createdAt: string;
};

export type Complaint = {
    id: number;
    bookingReference: string;
    customerName: string;
    subject: string;
    status: 'Open' | 'Investigating' | 'Resolved';
    createdAt: string;
};

export type Notification = {
    id: number;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning';
    createdAt: string;
    read: boolean;
};

export type DashboardStat = {
    label: string;
    value: string | number;
    change?: string;
    tone?: 'blue' | 'green' | 'amber' | 'purple';
};
