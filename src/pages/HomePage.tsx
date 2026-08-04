import { useState } from 'react'
import { useDecodeVinQuery } from '@/lib/api/queries/nhtsa'
import { PageHeader } from '@/components/shared/PageHeader'
import { DecodeResults } from '@/components/vin/DecodeResults'
import { VinForm } from '@/components/vin/VinForm'
import { VinHistory } from '@/components/vin/VinHistory'
import { getVinHistory, saveVinToHistory } from '@/lib/utils/vin-history'

export const HomePage = () => {
  const [activeVin, setActiveVin] = useState<string | null>(null)
  const [history, setHistory] = useState<string[]>(() => getVinHistory())

  const decodeQuery = useDecodeVinQuery({ vin: activeVin })

  const handleDecode = (vin: string) => {
    setActiveVin(vin)
    setHistory(saveVinToHistory(vin))
  }

  return (
    <main className="flex flex-col gap-8">
      <PageHeader
        title="Decode VIN"
        description="Enter a 17-character VIN to decode vehicle details via the NHTSA API."
      />

      <VinForm
        key={activeVin ?? 'empty'}
        initialVin={activeVin ?? ''}
        isLoading={decodeQuery.isFetching}
        onSubmitVin={handleDecode}
      />

      <VinHistory
        items={history}
        activeVin={activeVin}
        onSelect={handleDecode}
      />

      <DecodeResults
        message={decodeQuery.data?.Message}
        results={decodeQuery.data?.Results}
        isLoading={decodeQuery.isFetching}
        isError={decodeQuery.isError}
        errorMessage={
          decodeQuery.error instanceof Error
            ? decodeQuery.error.message
            : 'Failed to decode VIN'
        }
      />
    </main>
  )
}
