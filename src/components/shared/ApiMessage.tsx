type ApiMessageProps = {
  message?: string | null
}

export const ApiMessage = ({ message }: ApiMessageProps) => {
  if (!message) {
    return null
  }

  return (
    <p className="rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground">
      {message}
    </p>
  )
}
