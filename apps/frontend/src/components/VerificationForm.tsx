
import React, { useState } from 'react'
import { useNavigate } from 'react-router'

interface VerificationFormProps {
  onResend?: () => void
  email?: string | null
  authId?: string | null
}

interface VerificationResponse {
  message?: string
  verificationResult?: {
    message?: string
    status?: number
  }
}

const VerificationForm: React.FC<VerificationFormProps> = ({
  onResend,
  email,
  authId,
}) => {
  const navigate = useNavigate()

  const [inputCode, setInputCode] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isVerified, setIsVerified] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const code = inputCode.trim()

    if (!code) {
      setError('Please enter the verification code')
      return
    }

    setError('')
    setIsLoading(true)

    try {
      const result = await fetch('http://localhost:8080/auth/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          email,
          authId,
        }),
      })

      const data: VerificationResponse = await result.json()

      if (!result.ok) {
        throw new Error(
          data.verificationResult?.message ||
          data.message ||
          'Verification failed'
        )
      }

      // Verification successful
      setIsVerified(true)
      setInputCode('')
    } catch (error) {
      console.error(error)

      setError(
        error instanceof Error
          ? error.message
          : 'Invalid verification code. Please try again.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = () => {
    setInputCode('')
    setError('')
    onResend?.()
  }

  // ─────────────────────────────────────────────
  // SUCCESS UI
  // ─────────────────────────────────────────────

  if (isVerified) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-green-100 px-4">
        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl text-center">

          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Account Verified
          </h2>

          <p className="text-gray-600 text-sm mb-6">
            Your account has been successfully verified.
            You can now log in to your account.
          </p>

          <button
            type="button"
            onClick={() => navigate('/login')}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition"
          >
            Continue to Login
          </button>
        </div>
      </div>
    )
  }

  // ─────────────────────────────────────────────
  // VERIFICATION FORM
  // ─────────────────────────────────────────────

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-green-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl"
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
            <svg
              className="w-10 h-10 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 00-2 2z"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          Verification Code
        </h2>

        <p className="text-gray-600 text-center text-sm mb-6">
          We've sent a verification code to{' '}
          {email ? (
            <span className="font-medium text-gray-900">
              {email}
            </span>
          ) : (
            'your email'
          )}
          . Please enter it below to verify your account.
        </p>

        {/* Input */}
        <div className="mb-4">
          <label
            htmlFor="verification-code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Enter Verification Code
          </label>

          <input
            id="verification-code"
            name="verificationCode"
            type="text"
            value={inputCode}
            onChange={(e) => {
              setInputCode(e.target.value.toUpperCase())
              setError('')
            }}
            placeholder="e.g. 03F264"
            autoComplete="one-time-code"
            autoCapitalize="characters"
            spellCheck={false}
            required
            disabled={isLoading}
            aria-invalid={!!error}
            aria-describedby={error ? 'verification-error' : undefined}
            className={`w-full px-4 py-3 text-center text-lg font-mono font-semibold border-2 rounded-lg transition ${
              error
                ? 'border-red-500 focus:outline-none focus:border-red-500'
                : 'border-gray-300 focus:outline-none focus:border-green-500'
            } ${
              isLoading
                ? 'bg-gray-100 text-gray-500'
                : 'bg-white'
            }`}
          />
        </div>

        {/* Error */}
        {error && (
          <p
            id="verification-error"
            role="alert"
            className="text-sm text-red-600 mb-4"
          >
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading || !inputCode.trim()}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition mb-3"
        >
          {isLoading ? 'Verifying...' : 'Confirm Code'}
        </button>

        {/* Resend */}
        <button
          type="button"
          onClick={handleResend}
          disabled={isLoading}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition"
        >
          Resend Code
        </button>

        {/* Help */}
        <p className="text-center text-xs text-gray-500 mt-4">
          Code supports alphanumeric characters (A-Z, 0-9)
        </p>
      </form>
    </div>
  )
}

export default VerificationForm
