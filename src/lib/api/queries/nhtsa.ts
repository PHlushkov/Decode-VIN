import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import {
  DECODE_VIN_DETAIL_QUERY_KEY,
  VEHICLE_VARIABLES_QUERY_KEY,
} from '@/lib/api/queries/nhtsa-keys'
import { decodeVin, getVehicleVariableList } from '@/lib/api/services/nhtsa'
import type {
  DecodeVinResponse,
  VehicleVariableListResponse,
} from '@/lib/api/types/nhtsa'

type UseDecodeVinQueryParams = {
  vin: string | null
}

export const useDecodeVinQuery = ({
  vin,
}: UseDecodeVinQueryParams): UseQueryResult<DecodeVinResponse, Error> => {
  return useQuery({
    queryKey: DECODE_VIN_DETAIL_QUERY_KEY(vin ?? ''),
    queryFn: () => decodeVin(vin!),
    enabled: Boolean(vin),
  })
}

export const useVehicleVariablesQuery = (): UseQueryResult<
  VehicleVariableListResponse,
  Error
> => {
  return useQuery({
    queryKey: VEHICLE_VARIABLES_QUERY_KEY,
    queryFn: getVehicleVariableList,
  })
}
