import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { validateVin } from '@/lib/validation/vin'

type VinFormProps = {
  initialVin?: string
  isLoading?: boolean
  onSubmitVin: (vin: string) => void
}

export const VinForm = ({
  initialVin = '',
  isLoading = false,
  onSubmitVin,
}: VinFormProps) => {
  const [vin, setVin] = useState(initialVin)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const result = validateVin(vin)
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Invalid VIN')
      return
    }

    setError(null)
    onSubmitVin(result.data.vin.toUpperCase())
  }

  const handleChange = (value: string) => {
    setVin(value.toUpperCase())
    if (error) {
      setError(null)
    }
  }

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="vin">VIN code</Label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            id="vin"
            name="vin"
            value={vin}
            onChange={(event) => handleChange(event.target.value)}
            placeholder="1FTFW1CT5DFC10312"
            maxLength={17}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'vin-error' : undefined}
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Decoding…' : 'Decode'}
          </Button>
        </div>
        {error ? (
          <p id="vin-error" role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    </form>
  )
}
