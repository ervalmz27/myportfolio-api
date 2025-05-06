import type { IDatabase, IPipeline } from '@point-hub/papi'

import type { IPermission } from '@/modules/permissions/repositories/retrieve-all.repository'
import { type IAuthLookup } from '@/modules/users/interface'

import { collectionName } from '../entity'

export interface IRetrieveRoleOutput {
  _id: string
  name: string
  notes: string
  permissions: IPermission[]
  created_by: IAuthLookup
  updated_by: IAuthLookup
  created_date: Date
  updated_date: Date
}
export interface IRetrieveRoleRepository {
  handle(_id: string): Promise<IRetrieveRoleOutput>
}

export class RetrieveRoleRepository implements IRetrieveRoleRepository {
  constructor(
    public database: IDatabase,
    public options?: Record<string, unknown>,
  ) {}

  async handle(_id: string): Promise<IRetrieveRoleOutput> {
    const pipeline: IPipeline[] = []

    pipeline.push(...this.aggregateFilters(_id))

    const response = await this.database.collection(collectionName).aggregate(pipeline, {}, this.options)

    return {
      _id: `${response.data[0]['_id']}`,
      name: `${response.data[0]['name']}`,
      permissions: response.data[0]['permissions'] as IPermission[],
      notes: `${response.data[0]['notes'] ?? ''}`,
      created_by: response.data[0]['created_by'] as IAuthLookup,
      updated_by: response.data[0]['updated_by'] as IAuthLookup,
      created_date: response.data[0]['created_date'] as Date,
      updated_date: response.data[0]['updated_date'] as Date,
    }
  }

  private aggregateFilters(_id: string) {
    return [{ $match: { _id: _id } }]
  }
}
