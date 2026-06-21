export interface Profile {
  profileId: number;
  userId: number;
  addressLine1: string;
  phoneNumber: string;
  dateOfBirth: string;
  occupation: string;
  panNumber: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  city: string;
  state: string;
  country: string;
  postalCode: string;
  kycVerified: boolean;
}