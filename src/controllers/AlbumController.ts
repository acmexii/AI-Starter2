import { Request, Response } from 'express';
import { AlbumService } from '../services/AlbumService';

export class AlbumController {
  private albumService: AlbumService;

  constructor() {
    this.albumService = new AlbumService();
  }

  getAllAlbums = async (req: Request, res: Response): Promise<void> => {
    try {
      const albums = await this.albumService.getAllAlbums();
      res.json({ success: true, data: albums });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  getAlbumById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const result = await this.albumService.getAlbumWithStats(id);

      if (!result) {
        res.status(404).json({ success: false, error: 'Album not found' });
        return;
      }

      res.json({ success: true, data: result });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  createAlbum = async (req: Request, res: Response): Promise<void> => {
    try {
      const album = await this.albumService.createAlbum(req.body);
      res.status(201).json({ success: true, data: album });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  updateAlbum = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const album = await this.albumService.updateAlbum(id, req.body);
      res.json({ success: true, data: album });
    } catch (error) {
      const statusCode = error instanceof Error && error.message === 'Album not found' ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  deleteAlbum = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      await this.albumService.deleteAlbum(id);
      res.json({ success: true, message: 'Album deleted successfully' });
    } catch (error) {
      const statusCode = error instanceof Error && error.message === 'Album not found' ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };
}
