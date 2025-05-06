import type { IPermission } from '@/modules/permissions/repositories/retrieve-all.repository'

import type { IRetrieveRoleRepository } from '../repositories/retrieve.repository'

export interface IInput {
  _id: string
}

export interface IDeps {
  retrieveRoleRepository: IRetrieveRoleRepository
}

export interface IOutput {
  _id: string
  name: string
  permissions: IPermission[]
  notes: string
  created_date: Date
  updated_date: Date
}

export class RetrieveRoleUseCase {
  static async handle(input: IInput, deps: IDeps): Promise<IOutput> {
    // 1. database operation
    const response = await deps.retrieveRoleRepository.handle(input._id)
    // 2. output
    return {
      _id: response._id,
      name: response.name,
      permissions: response.permissions,
      notes: response.notes,
      created_date: response.created_date,
      updated_date: response.updated_date,
    }
  }
}
