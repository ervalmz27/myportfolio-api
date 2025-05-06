import { type IDatabase } from '@point-hub/papi'

import { type IPermissionEntity } from '../permissions/interface'
import { RetrieveAllPermissionRepository } from '../permissions/repositories/retrieve-all.repository'
import { CreateRoleRepository } from './repositories/create.repository'

export interface ISeed {
  name?: string
  permissions?: IPermissionEntity[]
}

export const seed = async (dbConnection: IDatabase, options: Record<string, unknown>) => {
  console.info(`[truncate] roles data`)
  // delete all data inside collection
  await dbConnection.collection('roles').deleteAll(options)
  console.info(`[seed] roles data`)
  // prepare repository
  const createRoleRepository = new CreateRoleRepository(dbConnection, options)
  const retrieveAllPermissionRepository = new RetrieveAllPermissionRepository(dbConnection, options)

  // insert new seeder data
  const permissions = await retrieveAllPermissionRepository.handle({})
  for (const seed of seeds) {
    seed.permissions = permissions.data
    await createRoleRepository.handle(seed)
  }
}

export const seeds: ISeed[] = [{ name: 'Super Admin', permissions: [] }]
