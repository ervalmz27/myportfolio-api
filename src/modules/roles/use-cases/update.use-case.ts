import type { ISchemaValidation } from '@point-hub/papi'

import type { IPermission } from '@/modules/permissions/repositories/retrieve-all.repository'
import { type IAuth } from '@/modules/users/interface'

import { RoleEntity } from '../entity'
import { type IUpdateRoleRepository } from '../repositories/update.repository'
import { updateValidation } from '../validations/update.validation'

export interface IInput {
  auth: IAuth
  _id: string
  data: {
    name?: string
    permissions?: IPermission[]
    notes?: string
    updated_by: {
      _id: string
      label: string
      email: string
    }
  }
}

export interface IDeps {
  schemaValidation: ISchemaValidation
  updateRoleRepository: IUpdateRoleRepository
}

export interface IOutput {
  matched_count: number
  modified_count: number
}

export class UpdateRoleUseCase {
  static async handle(input: IInput, deps: IDeps): Promise<IOutput> {
    // 1. validate schema
    await deps.schemaValidation(input.data, updateValidation)
    // 2. define entity
    const roleEntity = new RoleEntity({
      name: input.data.name,
      permissions: input.data.permissions,
      notes: input.data.notes ?? '',
      updated_by: {
        _id: input.auth._id,
        label: input.auth.name,
        email: input.auth.email,
      },
    })
    roleEntity.generateDate('updated_date')
    // 3. database operation
    const response = await deps.updateRoleRepository.handle(input._id, roleEntity.data)
    // 4. output
    return {
      matched_count: response.matched_count,
      modified_count: response.modified_count,
    }
  }
}
