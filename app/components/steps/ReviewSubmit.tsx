import { FormData } from '../../types'

type ReviewSubmitProps = {
  formData: FormData
  onChange: (updates: Partial<FormData>) => void
}

export default function ReviewSubmit({ formData, onChange }: ReviewSubmitProps) {
  const amount =
    formData.presetAmount !== null
      ? `$${formData.presetAmount}`
      : formData.customAmount
      ? `$${formData.customAmount}`
      : 'Not selected'

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium mb-4">Review & Submit</h2>

      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Summary</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <span className="text-gray-500">Name:</span>
          <span>{formData.firstName} {formData.lastName}</span>
          <span className="text-gray-500">Email:</span>
          <span>{formData.email}</span>
          <span className="text-gray-500">Amount:</span>
          <span className="font-medium">{amount}</span>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm mb-1">
          Message (optional)
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => onChange({ message: e.target.value })}
          rows={3}
          placeholder="Add a personal message..."
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
  )
}
