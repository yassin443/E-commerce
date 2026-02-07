const express =  require('express');
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/authmiddleware');
const adminMiddleware = require ('../middleware/adminmiddleware');
const router = express.Router();

router.get('/admin', authMiddleware, adminMiddleware, userController.getAllUsers  );
router.get('/:id', authMiddleware,adminMiddleware,   userController.getUserById);
router.put('/:id', authMiddleware, adminMiddleware, userController.updateUser);
router.put('/role/:id', authMiddleware,adminMiddleware, userController.updateUserRole);
router.delete('/:id', authMiddleware,adminMiddleware, userController.deleteUser);

module.exports = router;