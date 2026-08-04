import { useVehicleVariablesQuery } from '@/lib/api/queries/nhtsa'
import { ErrorText } from '@/components/shared/ErrorText'
import { LoadingText } from '@/components/shared/LoadingText'
import { PageHeader } from '@/components/shared/PageHeader'
import { VariablesList } from '@/components/variables/VariablesList'

export const VariablesPage = () => {
  const variablesQuery = useVehicleVariablesQuery()

  return (
    <main className="flex flex-col gap-6">
      <PageHeader
        title="Vehicle variables"
        description="Full list of NHTSA vehicle variables with short descriptions."
      />

      {variablesQuery.isLoading ? (
        <LoadingText>Loading variables…</LoadingText>
      ) : null}

      {variablesQuery.isError ? (
        <ErrorText>
          {variablesQuery.error instanceof Error
            ? variablesQuery.error.message
            : 'Failed to load variables'}
        </ErrorText>
      ) : null}

      {variablesQuery.data ? (
        <VariablesList variables={variablesQuery.data.Results} />
      ) : null}
    </main>
  )
}
