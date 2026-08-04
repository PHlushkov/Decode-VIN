type ErrorTextProps = {
  children: string
}

export const ErrorText = ({ children }: ErrorTextProps) => (
  <p role="alert" className="text-sm text-destructive">
    {children}
  </p>
)
