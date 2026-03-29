export interface OppoGrSettingRequest {
  typProductModel?: string
  typCarGr?: string
  typMacHoisting?: string
  typCarSling?: string
  typElecFeatLwd?: string
  dimTravelHeightH?: number
  valRatedSpeed?: number
}

export interface OppoGrSettingResponse {
  result?: string
  matchedRule?: string
}

export interface RailCategory {
  value: string
  label: string
}

export interface ControllerOption {
  value: string
  label: string
}

export interface FieldConfig {
  key: string
  label: string
  type: 'text' | 'number' | 'select'
  options?: string[]
  unit?: string
  required?: boolean
}

export interface FieldOption {
  value: string
  label: string
}
