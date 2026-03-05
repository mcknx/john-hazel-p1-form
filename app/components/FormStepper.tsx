'use client'

import { useState } from 'react'
import { FormData, initialFormData } from '../types'
import ProgressBar from './ProgressBar'
import PersonalInfo from './steps/PersonalInfo'
import DonationAmount from './steps/DonationAmount'
import ReviewSubmit from './steps/ReviewSubmit'

const TOTAL_STEPS = 3

export default function FormStepper() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [submitted, setSubmitted] = useState(false)

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const canAdvance = (): boolean => {
    if (currentStep === 1) {
      return formData.firstName.trim() !== '' && formData.lastName.trim() !== '' && formData.email.trim() !== ''
    }
    if (currentStep === 2) {
      return formData.presetAmount !== null || formData.customAmount.trim() !== ''
    }
    return true
  }

  const handleNext = () => {
    if (canAdvance() && currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmit = () => {
    const amount =
      formData.presetAmount !== null
        ? formData.presetAmount
        : formData.customAmount
        ? parseFloat(formData.customAmount)
        : null

    const output = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      donationAmount: amount,
      message: formData.message || undefined,
    }

    console.log(output)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-green-600 text-2xl">✓</span>
          </div>
          <h2 className="text-2xl font-semibold mb-2">Thank you!</h2>
          <p className="text-gray-500">
            Your donation of{' '}
            <span className="font-medium text-gray-700">
              ${formData.presetAmount ?? formData.customAmount}
            </span>{' '}
            has been submitted.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      <div className="max-w-lg w-full">
        <h1 className="text-2xl font-semibold mb-6">Donation Form</h1>

        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          {currentStep === 1 && <PersonalInfo formData={formData} onChange={updateFormData} />}
          {currentStep === 2 && <DonationAmount formData={formData} onChange={updateFormData} />}
          {currentStep === 3 && <ReviewSubmit formData={formData} onChange={updateFormData} />}

          <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canAdvance()}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
              >
                Submit Donation
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
