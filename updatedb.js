const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/quandb');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const User = mongoose.model('user', userSchema);

const updateUser = async () => {
  try {
    await User.updateOne(
      { age: { $gte: 40 } },
      { name: 'quannew' }
    );
    const userFind = await User.findOne({ name: 'quannew' });
    console.log('Update user:', userFind);
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

updateUser();