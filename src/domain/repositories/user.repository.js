import { User } from '../user.model.js';

export class UserRepository {
  async create({ username, passwordHash }) {
    const user = new User({
      username,
      passwordHash
    });

    return user.save();
  }

  async findByUsername(username) {
    return User.findOne({ username });
  }

  async findById(id) {
    return User.findById(id);
  }
}
