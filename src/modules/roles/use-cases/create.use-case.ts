import { type IObjClean } from '@point-hub/express-utils'
import type { ISchemaValidation } from '@point-hub/papi'

import type { IPermission } from '@/modules/permissions/repositories/retrieve-all.repository'
import { type IAuth } from '@/modules/users/interface'

import { RoleEntity } from '../entity'
import { type ICreateRoleRepository } from '../repositories/create.repository'
import { createValidation } from '../validations/create.validation'

export interface IInput {
  auth: IAuth
  data: {
    name: string
    permissions?: IPermission[]
    notes: string
  }
}

export interface IDeps {
  objClean: IObjClean
  createRoleRepository: ICreateRoleRepository
  schemaValidation: ISchemaValidation
}

export interface IOutput {
  inserted_id: string
}

export class CreateRoleUseCase {
  static async handle(input: IInput, deps: IDeps): Promise<IOutput> {
    // 1. validate schema
    await deps.schemaValidation(input.data, createValidation)
    // 2. define entity
    const roleEntity = new RoleEntity({
      name: input.data.name,
      permissions: input.data.permissions,
      notes: input.data.notes,
      created_by: {
        _id: input.auth._id,
        label: input.auth.name,
        email: input.auth.email,
      },
    })
    roleEntity.generateDate('created_date')
    roleEntity.data = deps.objClean(roleEntity.data)
    // 3. database operation
    const response = await deps.createRoleRepository.handle(roleEntity.data)
    // 4. output
    return { inserted_id: response.inserted_id }
  }
}
