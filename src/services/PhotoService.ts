import { PhotoRepository } from '../repositories/PhotoRepository';
import { AlbumRepository } from '../repositories/AlbumRepository';
import { Photo, CreatePhotoDto, UpdatePhotoDto } from '../models/Photo';
import fs from 'fs/promises';

export class PhotoService {
  private photoRepository: PhotoRepository;
  private albumRepository: AlbumRepository;

  constructor() {
    this.photoRepository = new PhotoRepository();
    this.albumRepository = new AlbumRepository();
  }

  async getAllPhotos(albumId?: string): Promise<Photo[]> {
    return this.photoRepository.findAll(albumId);
  }

  async getPhotoById(id: string): Promise<Photo | undefined> {
    return this.photoRepository.findById(id);
  }

  async createPhoto(data: CreatePhotoDto): Promise<Photo> {
    // Verify album exists
    const album = await this.albumRepository.findById(data.album_id);
    if (!album) {
      throw new Error('Album not found');
    }

    return this.photoRepository.create(data);
  }

  async updatePhoto(id: string, data: UpdatePhotoDto): Promise<Photo> {
    const photo = await this.photoRepository.update(id, data);
    if (!photo) {
      throw new Error('Photo not found');
    }
    return photo;
  }

  async deletePhoto(id: string): Promise<void> {
    const photo = await this.photoRepository.findById(id);
    if (!photo) {
      throw new Error('Photo not found');
    }

    // Delete physical file
    try {
      await fs.unlink(photo.file_path);
    } catch (error) {
      console.error('Error deleting file:', error);
      // Continue with database deletion even if file deletion fails
    }

    const deleted = await this.photoRepository.delete(id);
    if (!deleted) {
      throw new Error('Photo not found');
    }
  }

  async searchPhotosByTags(tags: string[]): Promise<Photo[]> {
    if (!tags || tags.length === 0) {
      return [];
    }
    return this.photoRepository.searchByTags(tags);
  }
}
