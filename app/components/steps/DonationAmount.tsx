import { FormData } from '../../types'

type DonationAmountProps = {
  formData: FormData
  onChange: (updates: Partial<FormData>) => void
}

const PRESET_AMOUNTS = [10, 25, 50, 100]

export default function DonationAmount({ formData, onChange }: DonationAmountProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium mb-4">Donation Amount</h2>
      <div>
        <span className="block text-sm mb-2">Select an amount</span>
        <div className="flex gap-2 flex-wrap mb-3">
          {PRESET_AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => onChange({ presetAmount: amt, customAmount: '' })}
              className={`px-4 py-2 border rounded transition-colors ${
                formData.presetAmount === amt
                  ? 'border-blue-600 bg-blue-50 text-blue-700 font-medium'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="customAmount" className="block text-sm mb-1">
          Or enter a custom amount
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
          <input
            id="customAmount"
            type="number"
            min="1"
            step="0.01"
            placeholder="0.00"
            value={formData.customAmount}
            onChange={(e) => onChange({ customAmount: e.target.value, presetAmount: null })}
            className="w-full border border-gray-300 rounded pl-7 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  )
}
