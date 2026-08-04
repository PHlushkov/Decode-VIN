import { ApiMessage } from '@/components/shared/ApiMessage'
import { ErrorText } from '@/components/shared/ErrorText'
import { LoadingText } from '@/components/shared/LoadingText'
import { SectionTitle } from '@/components/shared/SectionTitle'
import { DecodeResultItem } from '@/components/vin/DecodeResultItem'
import type { DecodeVinResultItem } from '@/lib/api/types/nhtsa'
import { getFilledDecodeResults } from '@/lib/utils/decode-results'

type DecodeResultsProps = {
  message?: string | null
  results?: DecodeVinResultItem[]
  isLoading?: boolean
  isError?: boolean
  errorMessage?: string | null
}

export const DecodeResults = ({
  message,
  results = [],
  isLoading = false,
  isError = false,
  errorMessage = null,
}: DecodeResultsProps) => {
  if (isLoading) {
    return <LoadingText>Loading decode results…</LoadingText>
  }

  if (isError) {
    return <ErrorText>{errorMessage ?? 'Failed to decode VIN'}</ErrorText>
  }

  if (!results.length && !message) {
    return null
  }

  const filledResults = getFilledDecodeResults(results)

  return (
    <section
      aria-labelledby="decode-results-heading"
      className="flex flex-col gap-4"
    >
      <SectionTitle id="decode-results-heading">Decode results</SectionTitle>
      <ApiMessage message={message} />

      {filledResults.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No filled values were returned for this VIN.
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {filledResults.map((item) => (
            <DecodeResultItem
              key={`${item.VariableId}-${item.Variable}`}
              item={item}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
