import { Request, Response } from 'express';
import { PhotoService } from '../services/PhotoService';

export class PhotoController {
  private photoService: PhotoService;

  constructor() {
    this.photoService = new PhotoService();
  }

  getAllPhotos = async (req: Request, res: Response): Promise<void> => {
    try {
      const { album_id } = req.query;
      const photos = await this.photoService.getAllPhotos(album_id as string);
      res.json({ success: true, data: photos });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  getPhotoById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const photo = await this.photoService.getPhotoById(id);

      if (!photo) {
        res.status(404).json({ success: false, error: 'Photo not found' });
        return;
      }

      res.json({ success: true, data: photo });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  uploadPhoto = async (req: Request, res: Response): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({ success: false, error: 'No file uploaded' });
        return;
      }

      const { album_id, tags, description } = req.body;

      if (!album_id) {
        res.status(400).json({ success: false, error: 'album_id is required' });
        return;
      }

      const photoData = {
        album_id,
        filename: req.file.filename,
        original_name: req.file.originalname,
        file_path: req.file.path,
        mime_type: req.file.mimetype,
        size: req.file.size,
        tags: tags ? JSON.parse(tags) : undefined,
        description,
      };

      const photo = await this.photoService.createPhoto(photoData);
      res.status(201).json({ success: true, data: photo });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  updatePhoto = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const photo = await this.photoService.updatePhoto(id, req.body);
      res.json({ success: true, data: photo });
    } catch (error) {
      const statusCode = error instanceof Error && error.message === 'Photo not found' ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  deletePhoto = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      await this.photoService.deletePhoto(id);
      res.json({ success: true, message: 'Photo deleted successfully' });
    } catch (error) {
      const statusCode = error instanceof Error && error.message === 'Photo not found' ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  searchPhotos = async (req: Request, res: Response): Promise<void> => {
    try {
      const { tags } = req.query;

      if (!tags) {
        res.status(400).json({ success: false, error: 'tags parameter is required' });
        return;
      }

      const tagArray = (tags as string).split(',').map(tag => tag.trim());
      const photos = await this.photoService.searchPhotosByTags(tagArray);
      res.json({ success: true, data: photos });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };
}
