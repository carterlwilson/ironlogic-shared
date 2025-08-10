// IronLogic API Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  gymMemberships: GymMembership[];
  gymCount: number;
  currentGymId?: string; // Selected gym context for session
}

export interface Gym {
  id: string;
  name: string;
  description?: string;
  address: string;
  phone: string;
  email: string;
  ownerId?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GymMembership {
  gym: Gym;
  role: 'owner' | 'trainer' | 'client';
  status: 'active' | 'inactive';
  joinedAt: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  phone?: string;
}

export interface Coach {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'trainer';
  scheduleCount?: number;
}

export interface ActivityGroup {
  id: string;
  name: string;
  templateCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityTemplate {
  id: string;
  name: string;
  description?: string;
  activityGroupId: string;
  activityGroup?: ActivityGroup;
  createdAt: string;
  updatedAt: string;
}

export interface BenchmarkTemplate {
  id: string;
  name: string;
  notes?: string;
  benchmarkType: 'Lift' | 'Other';
  createdAt: string;
  updatedAt: string;
}

export interface Benchmark {
  id: string;
  type: 'Lift' | 'Other';
  name: string;
  notes?: string;
  clientId: string;
  benchmarkTemplateId: string;
  benchmarkTemplate?: BenchmarkTemplate;
  recordedAt: string;
  
  // Lift-specific fields (optional)
  weight?: number;
  
  // Other-specific fields (optional) 
  measurementNotes?: string;
  value?: number;
  unit?: string;
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  userId: string;
  gymId: string;
  programId?: string;
  programTemplate?: Program;
  weight?: number;
  membershipStatus: 'active' | 'inactive' | 'suspended';
  
  // Program progression tracking
  currentBlock: number;
  currentWeek: number;
  programStartDate?: string;
  lastProgressionUpdate?: string;
  
  joinedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Program {
  id: string;
  name: string;
  isTemplate: boolean;
  gymId: string;
  createdBy: string;
  clientId?: string;
  templateId?: string;
  blocks: Block[];
  createdAt: string;
  updatedAt: string;
}

export interface Block {
  id: string;
  name?: string;
  weeks: Week[];
  groupTargetPercentages: GroupPercentage[];
}

export interface Week {
  id: string;
  name?: string;
  days: Day[];
  groupTargetPercentages: GroupPercentage[];
}

export interface Day {
  id: string;
  name: string;
  activities: Activity[];
}

export interface Activity {
  id: string;
  type: 'PrimaryLift' | 'AccessoryLift' | 'Other';
  name: string;
  notes?: string;
  activityGroupId: string;
  activityGroup?: ActivityGroup;
  sets?: number;
  repetitions?: number;
  percentOfMax?: number;
  benchmarkTemplateId?: string;
  benchmarkTemplate?: BenchmarkTemplate;
  measurementNotes?: string;
  order: number;
}

export interface GroupPercentage {
  id: string;
  groupId: string;
  groupName?: string;
  percentage: number;
}


export interface WeeklySchedule {
  id: string;
  name: string;
  description?: string;
  
  // Coach-based scheduling
  coachId: string; // References User with gym role 'trainer'/'owner'
  gymId: string;
  
  // Template/Active schedule distinction
  isTemplate: boolean;
  templateId?: string;
  weekStartDate?: string;
  
  days: WeeklyScheduleDay[];
  createdAt: string;
  updatedAt: string;
}

export interface WeeklyScheduleDay {
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  timeSlots: TimeSlot[];
}

export interface TimeSlot {
  startTime: string; // "09:00", "18:30", etc.
  endTime: string; // "10:00", "19:30", etc.
  maxCapacity: number;
  clientIds: string[];
  locationId: string; // Required - specifies where the session takes place
  notes?: string;
  activityType?: string; // Type of class/session
}

// Legacy interface for backward compatibility
export interface Schedule {
  id: string;
  name: string;
  description?: string;
  days: ScheduleDay[];
}

export interface ScheduleDay {
  dayOfWeek: number;
  timeSlots: TimeSlot[];
}

// API Response Types
export interface SuccessResponse<T> {
  success: true;
  data: T;
  count?: number;
  message?: string;
  meta?: {
    userRole: 'owner' | 'trainer' | 'client';
    gymId: string;
    locationId?: string;
  };
}

export interface ErrorResponse {
  success: false;
  message: string;
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;

// Gym Creation Types
export interface CreateGymRequest {
  name: string;
  description?: string;
  address: string;
  phone: string;
  email: string;
}

export interface CreateGymResponse {
  success: true;
  data: Gym;
}

// User Management Types
export interface UserListItem {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  isActive: boolean;
  gymMembership?: {
    gymId: string;
    gymName: string;
    role: 'owner' | 'trainer' | 'client';
    status: 'active' | 'inactive';
    joinedAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
  role: 'admin' | 'user';
  gymMembership?: {
    gymId: string;
    role: 'owner' | 'trainer' | 'client';
    status: 'active' | 'inactive';
  };
}

export interface UpdateUserRequest {
  email?: string;
  name?: string;
  role?: 'admin' | 'user';
  isActive?: boolean;
  gymMembership?: {
    gymId: string;
    role: 'owner' | 'trainer' | 'client';
    status: 'active' | 'inactive';
  } | null; // null to remove gym membership
}

export interface UserSearchParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'email' | 'role' | 'createdAt' | 'gymName';
  sortOrder?: 'asc' | 'desc';
  role?: 'admin' | 'user';
  gymId?: string;
  isActive?: boolean;
}

export interface PaginatedResponse<T> {
  success: true;
  data: T[];
  count: number;
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface CreateUserResponse {
  success: true;
  data: UserListItem;
}

export interface UpdateUserResponse {
  success: true;
  data: UserListItem;
}

// Workout Session Types
export interface WorkoutSession {
  id: string;
  clientId: string;
  gymId: string;
  programId: string;
  block: number;
  week: number;
  day: number;
  startedAt: string;
  completedAt?: string;
  completedSets: CompletedSet[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CompletedSet {
  activityId: string;
  setNumber: number;
  completedAt: string;
}

export interface CurrentWorkoutData {
  client: Client;
  program: Program;
  currentBlock: any;
  currentWeek: any;
  currentDay: any;
  activities: Activity[];
  session?: WorkoutSession;
}

export interface SetCompletionResult {
  success: boolean;
  session: WorkoutSession;
  exerciseCompleted: boolean;
  nextExerciseId?: string;
}