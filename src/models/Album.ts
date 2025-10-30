export interface Album {
  id: string;
  name: string;
  description?: string;
  cover_photo_id?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateAlbumDto {
  name: string;
  description?: string;
}

export interface UpdateAlbumDto {
  name?: string;
  description?: string;
  cover_photo_id?: string;
}
