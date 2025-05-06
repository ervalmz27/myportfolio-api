import type { IPermission } from '../permissions/repositories/retrieve-all.repository'

export interface IRoleEntity {
  _id?: string
  name?: string
  notes?: string
  permissions?: IPermission[]
  created_by?: {
    _id?: string
    label?: string
    email?: string
  }
  updated_by?: {
    _id?: string
    label?: string
    email?: string
  }
  created_date?: Date
  updated_date?: Date
}
