import { Router } from 'express';
import { AlbumController } from '../controllers/AlbumController';

const router = Router();
const albumController = new AlbumController();

router.get('/', albumController.getAllAlbums);
router.get('/:id', albumController.getAlbumById);
router.post('/', albumController.createAlbum);
router.put('/:id', albumController.updateAlbum);
router.delete('/:id', albumController.deleteAlbum);

export default router;
