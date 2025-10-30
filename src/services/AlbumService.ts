import { AlbumRepository } from '../repositories/AlbumRepository';
import { PhotoRepository } from '../repositories/PhotoRepository';
import { Album, CreateAlbumDto, UpdateAlbumDto } from '../models/Album';

export class AlbumService {
  private albumRepository: AlbumRepository;
  private photoRepository: PhotoRepository;

  constructor() {
    this.albumRepository = new AlbumRepository();
    this.photoRepository = new PhotoRepository();
  }

  async getAllAlbums(): Promise<Album[]> {
    return this.albumRepository.findAll();
  }

  async getAlbumById(id: string): Promise<Album | undefined> {
    return this.albumRepository.findById(id);
  }

  async createAlbum(data: CreateAlbumDto): Promise<Album> {
    if (!data.name || data.name.trim().length === 0) {
      throw new Error('Album name is required');
    }
    return this.albumRepository.create(data);
  }

  async updateAlbum(id: string, data: UpdateAlbumDto): Promise<Album> {
    const album = await this.albumRepository.update(id, data);
    if (!album) {
      throw new Error('Album not found');
    }
    return album;
  }

  async deleteAlbum(id: string): Promise<void> {
    const deleted = await this.albumRepository.delete(id);
    if (!deleted) {
      throw new Error('Album not found');
    }
  }

  async getAlbumWithStats(id: string): Promise<{ album: Album; photoCount: number } | undefined> {
    const album = await this.albumRepository.findById(id);
    if (!album) {
      return undefined;
    }

    const photoCount = await this.albumRepository.getPhotoCount(id);
    return { album, photoCount };
  }
}
