type PageHeaderProps = {
  title: string
  description?: string
}

export const PageHeader = ({ title, description }: PageHeaderProps) => (
  <header className="flex flex-col gap-2">
    <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
    {description ? (
      <p className="text-sm text-muted-foreground">{description}</p>
    ) : null}
  </header>
)
