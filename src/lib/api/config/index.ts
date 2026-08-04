import axios from 'axios'

const API_URL = import.meta.env.VITE_NHTSA_API_BASE_URL ?? ''

export const AXIOS_CFG = axios.create({
  baseURL: API_URL,
})

export const NHTSA_PATHS = {
  decodeVin: (vin: string) =>
    `/vehicles/decodevin/${encodeURIComponent(vin)}?format=json`,
  vehicleVariableList: '/vehicles/getvehiclevariablelist?format=json',
} as const
