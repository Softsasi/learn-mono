
import React from 'react'
import VerificationForm from '../components/VerificationForm'

const Verification = () => {
  const [email, setEmail] = React.useState<string | null>(null)
  const [authId, setAuthId] = React.useState<string | null>(null)

  React.useEffect(() => {
    const storedEmail = localStorage.getItem('email')
    const storedAuthId = localStorage.getItem('authId')

    if (storedEmail) {
      setEmail(storedEmail)
    }

    if (storedAuthId) {
      setAuthId(storedAuthId)
    }
  }, [])

  const handleResend = () => {
    console.log('Resend code')
  }

  return (
    <VerificationForm
      email={email}
      authId={authId}
      onResend={handleResend}
    />
  )
}

export default Verification
