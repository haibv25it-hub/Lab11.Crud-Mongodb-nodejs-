const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/quandb');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const User = mongoose.model('user', userSchema);

const deleteUser = async () => {
  try {
    await User.deleteOne({ name: 'le' });
    const userFind = await User.findOne({ name: 'le' });
    console.log('Delete user:', userFind);
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

deleteUser();