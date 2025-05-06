import { BaseFactory, type IDatabase } from '@point-hub/papi'

import { type IRoleEntity } from './interface'
import { CreateRoleRepository } from './repositories/create.repository'

export default class RoleFactory extends BaseFactory<IRoleEntity> {
  constructor(public dbConnection: IDatabase) {
    super()
  }

  definition() {
    return {
      created_date: new Date(),
    }
  }

  async create() {
    const createRoleRepository = new CreateRoleRepository(this.dbConnection)
    return await createRoleRepository.handle(this.makeOne())
  }
}
