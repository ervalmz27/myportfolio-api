import type { IPagination, IQuery } from '@point-hub/papi'

import { type IPermission, type IRetrieveAllPermissionRepository } from '../repositories/retrieve-all.repository'

export interface INestedBoolean {
  [key: string]: boolean | { [key: string]: boolean }
}

export interface IInput {
  query: IQuery
}

export interface IDeps {
  retrieveAllPermissionRepository: IRetrieveAllPermissionRepository
}

export interface IOutput {
  data: IPermission[]
  pagination: IPagination
}

export class RetrieveAllPermissionUseCase {
  static async handle(input: IInput, deps: IDeps): Promise<IOutput> {
    // 1. database operation
    const response = await deps.retrieveAllPermissionRepository.handle(input.query)
    // 2. output
    return response
  }
}
