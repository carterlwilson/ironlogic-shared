// Admin API response types based on admin-api-spec.json

export interface GymOwner {
  id: string;
  name: string;
  email: string;
}

export interface GymListItem {
  id: string;
  name: string;
  address: string;
  phone?: string;
  email?: string;
  createdAt: string;
  owner?: GymOwner;
  locationCount: number;
  memberCount: number;
}

export interface GymLocation {
  id: string;
  name: string;
  address: string;
}

export interface GymDetails {
  id: string;
  name: string;
  address: string;
  phone?: string;
  email?: string;
  description?: string;
  createdAt: string;
  owner?: GymOwner;
  locations: GymLocation[];
}

export interface OwnerUser {
  id: string;
  name: string;
  email: string;
  assignedGymId?: string;
}

export interface AdminApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type GymsListResponse = AdminApiResponse<GymListItem[]>;
export type GymDetailsResponse = AdminApiResponse<GymDetails>;
export type OwnerUsersResponse = AdminApiResponse<OwnerUser[]>;