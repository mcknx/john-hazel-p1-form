import { FormData } from '../../types'

type PersonalInfoProps = {
  formData: FormData
  onChange: (updates: Partial<FormData>) => void
}

export default function PersonalInfo({ formData, onChange }: PersonalInfoProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium mb-4">Personal Information</h2>
      <div>
        <label htmlFor="firstName" className="block text-sm mb-1">
          First name <span className="text-red-500">*</span>
        </label>
        <input
          id="firstName"
          type="text"
          value={formData.firstName}
          onChange={(e) => onChange({ firstName: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div>
        <label htmlFor="lastName" className="block text-sm mb-1">
          Last name <span className="text-red-500">*</span>
        </label>
        <input
          id="lastName"
          type="text"
          value={formData.lastName}
          onChange={(e) => onChange({ lastName: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => onChange({ email: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
  )
}
