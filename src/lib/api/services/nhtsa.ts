import { AXIOS_CFG, NHTSA_PATHS } from '@/lib/api/config'
import type {
  DecodeVinResponse,
  VehicleVariableListResponse,
} from '@/lib/api/types/nhtsa'

export const decodeVin = async (vin: string): Promise<DecodeVinResponse> => {
  const { data } = await AXIOS_CFG.get<DecodeVinResponse>(
    NHTSA_PATHS.decodeVin(vin),
  )

  return data
}

export const getVehicleVariableList =
  async (): Promise<VehicleVariableListResponse> => {
    const { data } = await AXIOS_CFG.get<VehicleVariableListResponse>(
      NHTSA_PATHS.vehicleVariableList,
    )

    return data
  }
