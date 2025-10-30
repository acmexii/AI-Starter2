import { v4 as uuidv4 } from 'uuid';
import db from '../database/connection';
import { Photo, CreatePhotoDto, UpdatePhotoDto } from '../models/Photo';

export class PhotoRepository {
  async findAll(albumId?: string): Promise<Photo[]> {
    if (albumId) {
      return db.all<Photo>(
        'SELECT * FROM photos WHERE album_id = ? ORDER BY created_at DESC',
        [albumId]
      );
    }
    return db.all<Photo>(
      'SELECT * FROM photos ORDER BY created_at DESC'
    );
  }

  async findById(id: string): Promise<Photo | undefined> {
    return db.get<Photo>(
      'SELECT * FROM photos WHERE id = ?',
      [id]
    );
  }

  async create(data: CreatePhotoDto): Promise<Photo> {
    const now = new Date().toISOString();
    const photo: Photo = {
      id: uuidv4(),
      album_id: data.album_id,
      filename: data.filename,
      original_name: data.original_name,
      file_path: data.file_path,
      mime_type: data.mime_type,
      size: data.size,
      width: data.width,
      height: data.height,
      tags: data.tags ? JSON.stringify(data.tags) : undefined,
      description: data.description,
      created_at: now,
      updated_at: now,
    };

    await db.run(
      `INSERT INTO photos (id, album_id, filename, original_name, file_path,
        mime_type, size, width, height, tags, description, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        photo.id,
        photo.album_id,
        photo.filename,
        photo.original_name,
        photo.file_path,
        photo.mime_type,
        photo.size,
        photo.width,
        photo.height,
        photo.tags,
        photo.description,
        photo.created_at,
        photo.updated_at,
      ]
    );

    return photo;
  }

  async update(id: string, data: UpdatePhotoDto): Promise<Photo | undefined> {
    const existing = await this.findById(id);
    if (!existing) {
      return undefined;
    }

    const updates: string[] = [];
    const params: any[] = [];

    if (data.tags !== undefined) {
      updates.push('tags = ?');
      params.push(JSON.stringify(data.tags));
    }
    if (data.description !== undefined) {
      updates.push('description = ?');
      params.push(data.description);
    }

    if (updates.length === 0) {
      return existing;
    }

    updates.push('updated_at = ?');
    params.push(new Date().toISOString());
    params.push(id);

    await db.run(
      `UPDATE photos SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    return this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) {
      return false;
    }

    await db.run('DELETE FROM photos WHERE id = ?', [id]);
    return true;
  }

  async searchByTags(tags: string[]): Promise<Photo[]> {
    // Simple tag search - matches any photo that contains any of the tags
    const conditions = tags.map(() => 'tags LIKE ?').join(' OR ');
    const params = tags.map(tag => `%"${tag}"%`);

    return db.all<Photo>(
      `SELECT * FROM photos WHERE ${conditions} ORDER BY created_at DESC`,
      params
    );
  }
}
