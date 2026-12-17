// Codex 生成初稿。按后端约定校验公开科室目录，拒绝不匹配的响应。
import axios from 'axios'

export interface Department {
  id: number
  name: string
}

function isDepartment(row: unknown): row is Department {
  if (!row || typeof row !== 'object') return false
  return 'id' in row && Number.isSafeInteger(row.id) &&
    'name' in row && typeof row.name === 'string' && row.name.trim().length > 0
}

export async function getDepartments(signal: AbortSignal): Promise<Department[]> {
  const { data } = await axios.get<unknown>('/api/v1/departments', { timeout: 8000, signal })
  if (!Array.isArray(data) || !data.every(isDepartment)) {
    throw new Error('Invalid department response')
  }
  return data
}
