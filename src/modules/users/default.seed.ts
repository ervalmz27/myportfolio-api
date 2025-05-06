import { type IDatabase } from '@point-hub/papi'

import { RetrieveAllRoleRepository } from '../roles/repositories/retrieve-all.repository'
import { CreateUserRepository } from './repositories/create.repository'

export interface ISeed {
  username?: string
  trimmed_username?: string
  name?: string
  email?: string
  trimmed_email?: string
  password?: string
  is_email_verified?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  role?: any
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const seed = async (dbConnection: IDatabase, options: any) => {
  console.info(`[truncate] users data`)
  // delete all data inside collection
  await dbConnection.collection('users').deleteAll(options)
  // insert new seeder data
  const createUserRepository = new CreateUserRepository(dbConnection, options)
  const retrieveAllRoleRepository = new RetrieveAllRoleRepository(dbConnection, options)
  const roles = await retrieveAllRoleRepository.handle({})
  for (const seed of seeds) {
    seed.role = roles.data[0]
    await createUserRepository.handle(seed)
  }
}

export const seeds: ISeed[] = [
  {
    name: 'admin',
    username: 'admin',
    email: 'admin@example.com',
    trimmed_username: 'admin',
    trimmed_email: 'admin@example.com',
    password: await Bun.password.hash('Admin123!'),
    is_email_verified: true,
  },
]
