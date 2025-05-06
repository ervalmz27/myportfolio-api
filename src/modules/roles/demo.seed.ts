import { type IDatabase } from '@point-hub/papi'

import { type IPermission, RetrieveAllPermissionRepository } from '../permissions/repositories/retrieve-all.repository'
import { CreateRoleRepository } from './repositories/create.repository'

export interface ISeed {
  name?: string
  permissions?: IPermission[]
}

export const seed = async (dbConnection: IDatabase, options: Record<string, unknown>) => {
  console.info(`[seed] roles data`)
  // prepare repository
  const createRoleRepository = new CreateRoleRepository(dbConnection, options)
  const retrieveAllpermissionRepository = new RetrieveAllPermissionRepository(dbConnection, options)
  const updateMasterNumber = new UpdateMasterNumber(dbConnection, options)

  // insert new seeder data
  const permissions = await retrieveAllpermissionRepository.handle({})

  for (let index = 1; index <= 30; index++) {
    const seed: ISeed = {}
    seed.name = `ROLE ${index.toString().padStart(2, '0')}`
    seed.permissions = permissions.data
    await createRoleRepository.handle(seed)
    await updateMasterNumber.handle('roles')
  }
}
