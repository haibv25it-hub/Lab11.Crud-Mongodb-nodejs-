const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/quandb');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const User = mongoose.model('user', userSchema);

const findUser = async () => {
  try {
    const userFind = await User.find();
    console.log('Find user:', userFind);
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

findUser();