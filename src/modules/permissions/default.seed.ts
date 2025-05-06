import { type IDatabase } from '@point-hub/papi'

import { CreatePermissionRepository } from './repositories/create.repository'

export const seed = async (dbConnection: IDatabase, options: Record<string, unknown>) => {
  console.info(`[seed] permissions data`)
  // delete all data inside collection
  await dbConnection.collection('permissions').deleteAll(options)
  // prepare repository
  const createPermissionRepository = new CreatePermissionRepository(dbConnection, options)

  // insert new seeder data
  for (const seed of seeds) {
    await createPermissionRepository.handle(seed)
  }
}

export const seeds = [
  { group: 'users', name: 'users:read' },
  { group: 'users', name: 'users:create' },
  { group: 'users', name: 'users:update' },
  { group: 'users', name: 'users:delete' },
  { group: 'roles', name: 'roles:read' },
  { group: 'roles', name: 'roles:create' },
  { group: 'roles', name: 'roles:update' },
  { group: 'roles', name: 'roles:delete' },
  { group: 'companies', name: 'companies:read' },
  { group: 'companies', name: 'companies:create' },
  { group: 'companies', name: 'companies:update' },
  { group: 'companies', name: 'companies:delete' },
  { group: 'banks', name: 'banks:read' },
  { group: 'banks', name: 'banks:create' },
  { group: 'banks', name: 'banks:update' },
  { group: 'banks', name: 'banks:delete' },
  { group: 'owners', name: 'owners:read' },
  { group: 'owners', name: 'owners:create' },
  { group: 'owners', name: 'owners:update' },
  { group: 'owners', name: 'owners:delete' },
  { group: 'deposits', name: 'deposits:read' },
  { group: 'deposits', name: 'deposits:create' },
  { group: 'deposits', name: 'deposits:update' },
  { group: 'deposits', name: 'deposits:delete' },
  { group: 'insurances', name: 'insurances:read' },
  { group: 'insurances', name: 'insurances:create' },
  { group: 'insurances', name: 'insurances:update' },
  { group: 'insurances', name: 'insurances:delete' },
]
