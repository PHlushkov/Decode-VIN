type LoadingTextProps = {
  children: string
}

export const LoadingText = ({ children }: LoadingTextProps) => (
  <p className="text-sm text-muted-foreground">{children}</p>
)
