export const DECODE_VIN_QUERY_KEY = ['decodeVin'] as const

export const DECODE_VIN_DETAIL_QUERY_KEY = (vin: string) =>
  [...DECODE_VIN_QUERY_KEY, vin] as const

export const VEHICLE_VARIABLES_QUERY_KEY = ['vehicleVariables'] as const
