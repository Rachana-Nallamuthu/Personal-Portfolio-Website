const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.post('/seed', async (req, res) => {
  try {
    await Project.deleteMany();
    await Project.insertMany([
      { title: 'E-Commerce Platform', description: 'Full-stack shopping app with cart, orders, and admin dashboard.', techStack: ['React', 'Node.js', 'MongoDB'], githubUrl: 'https://github.com/praveena-Boopathi/ecommerce-platform', featured: true, order: 1 },
      { title: 'Blog Platform', description: 'Blogging platform with comments, authentication and RESTful API.', techStack: ['React', 'Express', 'MongoDB'], githubUrl: 'https://github.com/praveena-Boopathi/blog-platform', featured: true, order: 2 },
      { title: 'Task Management App', description: 'Task tracker with CRUD, auth, real-time updates and responsive design.', techStack: ['React', 'Node.js', 'MongoDB'], githubUrl: 'https://github.com/praveena-Boopathi/task-management-app', featured: true, order: 3 },
    ]);
    res.json({ message: 'Projects seeded' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
