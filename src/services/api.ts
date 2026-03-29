import axios from 'axios'
import type { OppoGrSettingRequest, OppoGrSettingResponse } from '../types'

const API_BASE_URL = '/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const railApi = {
  queryOppoGrSetting: async (params: OppoGrSettingRequest): Promise<OppoGrSettingResponse> => {
    const response = await apiClient.get<OppoGrSettingResponse>('/rail/oppo-gr/setting', { params })
    return response.data
  },
}

export default apiClient
