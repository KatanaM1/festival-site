import { DataProvider, RaRecord, DeleteParams } from 'react-admin'
import { fetchWithAuth } from './utils/fetchWithAuth'

const apiUrl = '/api'
type ParamsOf<K extends keyof DataProvider> = Parameters<DataProvider[K]>[1]

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetchWithAuth(url, options)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    const error = new Error(`Request failed: ${res.status} ${res.statusText}${text ? ` - ${text}` : ''}`)
    ;(error as any).status = res.status
    throw error
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

export const dataProvider: DataProvider = {
  getList: async <R extends RaRecord = RaRecord>(resource: string, _params: ParamsOf<'getList'>) => {
    const data = await request<R[]>(`${apiUrl}/${resource}`)
    return { data, total: data.length }
  },
  getOne: async <R extends RaRecord = RaRecord>(resource: string, params: ParamsOf<'getOne'>) => {
    const data = await request<R>(`${apiUrl}/${resource}/${params.id}`)
    return { data }
  },
  getMany: async <R extends RaRecord = RaRecord>(resource: string, params: ParamsOf<'getMany'>) => {
    const all = await request<R[]>(`${apiUrl}/${resource}`)
    const data = all.filter(item => params.ids.includes(item.id))
    return { data }
  },
  getManyReference: async <R extends RaRecord = RaRecord>(resource: string, _params: ParamsOf<'getManyReference'>) => {
    const data = await request<R[]>(`${apiUrl}/${resource}`)
    return { data, total: data.length }
  },
  create: async <R extends RaRecord = RaRecord>(resource: string, params: ParamsOf<'create'>) => {
    const data = await request<R>(`${apiUrl}/${resource}`, { method: 'POST', body: JSON.stringify(params.data) })
    return { data }
  },
  update: async <R extends RaRecord = RaRecord>(resource: string, params: ParamsOf<'update'>) => {
    const data = await request<R>(`${apiUrl}/${resource}/${params.id}`, { method: 'PUT', body: JSON.stringify(params.data) })
    return { data }
  },
  updateMany: async () => { throw new Error('updateMany is not implemented') },
  delete: async <R extends RaRecord = RaRecord>(resource: string, params: DeleteParams<R>) => {
    const data = await request<R>(`${apiUrl}/${resource}/${params.id}`)
    await request<void>(`${apiUrl}/${resource}/${params.id}`, { method: 'DELETE' })
    return { data }
  },
  deleteMany: async (resource: string, params: ParamsOf<'deleteMany'>) => {
    await Promise.all(params.ids.map(id => request<void>(`${apiUrl}/${resource}/${id}`, { method: 'DELETE' })))
    return { data: params.ids }
  },
}