const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/quandb')
  .then(() => console.log('Connected to quandb'))
  .catch((err) => console.error('Connection error:', err));

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const User = mongoose.model('user', userSchema);

const createUsers = async () => {
  try {
    const created = await User.create([
      { name: 'le', age: 41 },
      { name: 'the', age: 22 }
    ]);
    console.log('Created users:', created);
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

createUsers();