import { Session } from '../session.model.js';

export class SessionRepository {
  async create({ userId, expiresAt }) {
    const session = new Session({
      userId,
      expiresAt
    });

    return session.save();
  }

  async findById(id) {
    return Session.findById(id);
  }

  async deleteById(id) {
    return Session.findByIdAndDelete(id);
  }
}
