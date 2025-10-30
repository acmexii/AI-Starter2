import { Router } from 'express';
import { PhotoController } from '../controllers/PhotoController';
import { upload } from '../middleware/upload';

const router = Router();
const photoController = new PhotoController();

router.get('/', photoController.getAllPhotos);
router.get('/search', photoController.searchPhotos);
router.get('/:id', photoController.getPhotoById);
router.post('/', upload.single('photo'), photoController.uploadPhoto);
router.put('/:id', photoController.updatePhoto);
router.delete('/:id', photoController.deletePhoto);

export default router;
