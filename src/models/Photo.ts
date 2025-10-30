export interface Photo {
  id: string;
  album_id: string;
  filename: string;
  original_name: string;
  file_path: string;
  mime_type: string;
  size: number;
  width?: number;
  height?: number;
  tags?: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface CreatePhotoDto {
  album_id: string;
  filename: string;
  original_name: string;
  file_path: string;
  mime_type: string;
  size: number;
  width?: number;
  height?: number;
  tags?: string[];
  description?: string;
}

export interface UpdatePhotoDto {
  tags?: string[];
  description?: string;
}
