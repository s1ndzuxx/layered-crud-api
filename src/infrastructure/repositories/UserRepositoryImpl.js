const UserRepository = require("../../domain/repositories/UserRepository")
const UserModel = require("../mongo/UserModel")

class UserRepositoryImpl extends UserRepository {
  async create(user) {
    return UserModel.create(user)
  }

  async findAll() {
    return UserModel.find()
  }

  async findById(id) {
    return UserModel.findById(id)
  }
}

module.exports = UserRepositoryImpl
