// 공통 타입 정의

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

// Magazine 관련 타입
export interface Magazine {
  id: string;
  title: string;
  description?: string;
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MagazineListResponse {
  magazines: Magazine[];
  total: number;
  page: number;
  limit: number;
}

