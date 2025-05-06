import type { IDatabase, IPagination, IPipeline, IQuery } from '@point-hub/papi'

import { collectionName } from '../entity'

export interface IPermission {
  group: string
  name: string
}

export interface IRetrieveAllPermissionOutput {
  data: IPermission[]
  pagination: IPagination
}

export interface IRetrieveAllPermissionRepository {
  handle(query: IQuery): Promise<IRetrieveAllPermissionOutput>
}

export class RetrieveAllPermissionRepository implements IRetrieveAllPermissionRepository {
  constructor(
    public database: IDatabase,
    public options?: Record<string, unknown>,
  ) {}

  async handle(query: IQuery): Promise<IRetrieveAllPermissionOutput> {
    const pipeline: IPipeline[] = []
    query.page_size = 99999
    const response = await this.database.collection(collectionName).aggregate(pipeline, query, this.options)

    return {
      data: response.data as unknown as IPermission[],
      pagination: response.pagination,
    }
  }
}
