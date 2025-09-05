import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Apply authentication to all routes
router.use(authenticate);

// @route   GET /api/projects
// @desc    Get user's projects
// @access  Private
router.get('/', (req, res) => {
  res.json({
    success: true,
    projects: []
  });
});

// @route   POST /api/projects
// @desc    Create new project
// @access  Private
router.post('/', (req, res) => {
  res.json({
    success: true,
    message: 'Project creation endpoint - coming soon'
  });
});

export default router;
