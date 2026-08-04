type SectionTitleProps = {
  id: string
  children: string
}

export const SectionTitle = ({ id, children }: SectionTitleProps) => (
  <h2 id={id} className="text-lg font-medium">
    {children}
  </h2>
)
