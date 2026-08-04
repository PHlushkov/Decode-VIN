import { SectionTitle } from '@/components/shared/SectionTitle'
import type { VehicleVariableItem } from '@/lib/api/types/nhtsa'

type VariableDetailsProps = {
  variable: VehicleVariableItem
}

export const VariableDetails = ({ variable }: VariableDetailsProps) => (
  <article className="flex flex-col gap-4">
    <header className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight">{variable.Name}</h1>
      <p className="text-sm text-muted-foreground">
        ID: {variable.ID}
        {variable.GroupName ? ` · Group: ${variable.GroupName}` : ''}
        {variable.DataType ? ` · Type: ${variable.DataType}` : ''}
      </p>
    </header>

    <section aria-labelledby="variable-description-heading">
      <SectionTitle id="variable-description-heading">Description</SectionTitle>
      <div
        className="prose prose-sm mt-2 max-w-none text-sm leading-relaxed text-muted-foreground [&_li]:ml-4 [&_li]:list-disc [&_p]:mb-2"
        dangerouslySetInnerHTML={{ __html: variable.Description }}
      />
    </section>
  </article>
)
