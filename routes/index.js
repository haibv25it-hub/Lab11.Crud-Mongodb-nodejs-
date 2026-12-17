const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/quandb');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

// Tạo model (tránh lỗi OverwriteModelError khi nodemon tự reload)
const User = mongoose.models.user || mongoose.model('user', userSchema);

/* GET home page. */
router.get('/', async function (req, res, next) {
  try {
    const userFind = await User.find();
    res.render('index', { ds: userFind });
  } catch (err) {
    next(err);
  }
});

// Gọi form add
router.get('/form-add', function (req, res, next) {
  res.render('form-add', {});
});

// Hàm thêm dữ liệu
router.post('/add', async function (req, res, next) {
  try {
    await User.create(req.body);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

// Xóa dữ liệu theo id
router.get('/form-delete/:id', async function (req, res, next) {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

// Gọi form update
router.get('/form-update/:id', async function (req, res, next) {
  try {
    const userFind = await User.findById(req.params.id);
    res.render('form-update', { user: userFind });
  } catch (err) {
    next(err);
  }
});

// Hàm update dữ liệu
router.post('/update', async function (req, res, next) {
  try {
    await User.findByIdAndUpdate(req.body.id, {
      name: req.body.name,
      age: req.body.age
    });
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

module.exports = router;