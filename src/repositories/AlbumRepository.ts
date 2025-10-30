import { v4 as uuidv4 } from 'uuid';
import db from '../database/connection';
import { Album, CreateAlbumDto, UpdateAlbumDto } from '../models/Album';

export class AlbumRepository {
  async findAll(): Promise<Album[]> {
    return db.all<Album>(
      'SELECT * FROM albums ORDER BY created_at DESC'
    );
  }

  async findById(id: string): Promise<Album | undefined> {
    return db.get<Album>(
      'SELECT * FROM albums WHERE id = ?',
      [id]
    );
  }

  async create(data: CreateAlbumDto): Promise<Album> {
    const now = new Date().toISOString();
    const album: Album = {
      id: uuidv4(),
      name: data.name,
      description: data.description,
      created_at: now,
      updated_at: now,
    };

    await db.run(
      `INSERT INTO albums (id, name, description, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?)`,
      [album.id, album.name, album.description, album.created_at, album.updated_at]
    );

    return album;
  }

  async update(id: string, data: UpdateAlbumDto): Promise<Album | undefined> {
    const existing = await this.findById(id);
    if (!existing) {
      return undefined;
    }

    const updates: string[] = [];
    const params: any[] = [];

    if (data.name !== undefined) {
      updates.push('name = ?');
      params.push(data.name);
    }
    if (data.description !== undefined) {
      updates.push('description = ?');
      params.push(data.description);
    }
    if (data.cover_photo_id !== undefined) {
      updates.push('cover_photo_id = ?');
      params.push(data.cover_photo_id);
    }

    if (updates.length === 0) {
      return existing;
    }

    updates.push('updated_at = ?');
    params.push(new Date().toISOString());
    params.push(id);

    await db.run(
      `UPDATE albums SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    return this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) {
      return false;
    }

    await db.run('DELETE FROM albums WHERE id = ?', [id]);
    return true;
  }

  async getPhotoCount(albumId: string): Promise<number> {
    const result = await db.get<{ count: number }>(
      'SELECT COUNT(*) as count FROM photos WHERE album_id = ?',
      [albumId]
    );
    return result?.count || 0;
  }
}
