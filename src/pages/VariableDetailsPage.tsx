import { useParams } from 'react-router-dom'
import { useVehicleVariablesQuery } from '@/lib/api/queries/nhtsa'
import { BackLink } from '@/components/shared/BackLink'
import { ErrorText } from '@/components/shared/ErrorText'
import { LoadingText } from '@/components/shared/LoadingText'
import { VariableDetails } from '@/components/variables/VariableDetails'
import { PATH } from '@/constants/Routes'

export const VariableDetailsPage = () => {
  const { variableId } = useParams<{ variableId: string }>()
  const variablesQuery = useVehicleVariablesQuery()

  const variable = variablesQuery.data?.Results.find(
    (item) => String(item.ID) === variableId,
  )

  return (
    <main className="flex flex-col gap-6">
      <BackLink to={PATH.VARIABLES}>← Back to variables</BackLink>

      {variablesQuery.isLoading ? (
        <LoadingText>Loading variable…</LoadingText>
      ) : null}

      {variablesQuery.isError ? (
        <ErrorText>
          {variablesQuery.error instanceof Error
            ? variablesQuery.error.message
            : 'Failed to load variable'}
        </ErrorText>
      ) : null}

      {!variablesQuery.isLoading && !variablesQuery.isError && !variable ? (
        <p className="text-sm text-muted-foreground">Variable not found.</p>
      ) : null}

      {variable ? <VariableDetails variable={variable} /> : null}
    </main>
  )
}
