import type {
  ApiResponse,
  AuthUser,
  Category,
  Clue,
  CreateClueInput,
  CreateReportInput,
  LoginInput,
  LostReport,
  MyClue,
  RegisterInput,
  ReportDetail,
  ReportStatus,
  UpdateClueInput,
  UpdateReportInput,
  UserOption,
} from '../types';

const API_BASE_URL = 'http://localhost:3000/api';

/** Error จาก API พร้อม HTTP status และรายละเอียด validation (ถ้ามี) */
export class ApiError extends Error {
  status: number;
  details: string[];

  constructor(message: string, status: number, details: string[] = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

interface ErrorBody {
  message?: string;
  errors?: string[];
}

/** ฟังก์ชันกลางสำหรับเรียก API: แปลง response เป็น ApiResponse<T> และโยน ApiError เมื่อไม่สำเร็จ */
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const hasBody = init.body !== undefined;
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: hasBody ? { 'Content-Type': 'application/json', ...init.headers } : init.headers,
    });
  } catch {
    throw new ApiError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้', 0);
  }

  const json: (Partial<ApiResponse<T>> & ErrorBody) | null = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      json?.message ?? `HTTP error! status: ${res.status}`,
      res.status,
      json?.errors ?? [],
    );
  }
  return json?.data as T;
}

// ---------- Reports ----------

export async function getReports(category?: Category): Promise<LostReport[]> {
  // ใช้ request() กลาง เพื่อให้โยน ApiError เมื่อเชื่อมต่อ Backend ไม่ได้
  // ทำให้ useQuery ตั้งค่า isError = true และแสดง Error Feedback ที่ Dashboard
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  const data = await request<LostReport[]>(`/reports${query}`);
  return data ?? [];
}

export function getReportById(id: number): Promise<ReportDetail> {
  return request<ReportDetail>(`/reports/${id}`);
}

/** รายการแจ้งหายของผู้ใช้คนนี้ (หน้า My Lost) */
export function getMyReports(userId: number): Promise<LostReport[]> {
  return request<LostReport[]>(`/users/${userId}/reports`);
}

export function createReport(input: CreateReportInput): Promise<LostReport> {
  return request<LostReport>('/reports', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateReport(id: number, input: UpdateReportInput): Promise<LostReport> {
  return request<LostReport>(`/reports/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export function updateReportStatus(id: number, status: ReportStatus): Promise<LostReport> {
  return request<LostReport>(`/reports/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function deleteReport(id: number): Promise<void> {
  return request<void>(`/reports/${id}`, { method: 'DELETE' });
}



// ---------- Clues ----------

export function createClue(input: CreateClueInput): Promise<Clue> {
  return request<Clue>('/clues', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateClue(id: number, input: UpdateClueInput): Promise<Clue> {
  return request<Clue>(`/clues/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export function deleteClue(id: number): Promise<void> {
  return request<void>(`/clues/${id}`, { method: 'DELETE' });
}

// ---------- Users ----------

export function getUsers(): Promise<UserOption[]> {
  return request<UserOption[]>('/users');
}


interface UserHistory {
  cluesHistory: MyClue[];
  reportsHistory: LostReport[];
}

export async function getMyClues(userId: number): Promise<MyClue[]> {
  const data = await request<UserHistory>(`/users/${userId}/history`);
  return data.cluesHistory;
}

// ---------- Auth ----------

export function registerUser(input: RegisterInput): Promise<AuthUser> {
  return request<AuthUser>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function loginUser(input: LoginInput): Promise<AuthUser> {
  return request<AuthUser>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}