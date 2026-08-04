export type DecodeVinResultItem = {
  Value: string | null
  ValueId: string | null
  Variable: string
  VariableId: number
}

export type DecodeVinResponse = {
  Count: number
  Message: string
  SearchCriteria: string | null
  Results: DecodeVinResultItem[]
}

export type VehicleVariableItem = {
  DataType: string
  Description: string
  GroupName: string | null
  ID: number
  Name: string
}

export type VehicleVariableListResponse = {
  Count: number
  Message: string
  SearchCriteria: string | null
  Results: VehicleVariableItem[]
}
