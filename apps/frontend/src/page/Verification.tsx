import React from 'react'
import VerificationForm from '../components/VerificationForm'

const Verification = () => {

  const [email, setEmail] = React.useState<string | null>(null);
  const [authId, setAuthId] = React.useState<string | null>(null);

  React.useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    const storedAuthId = localStorage.getItem('authId');

    if (storedEmail) {
      setEmail(storedEmail);
    }

    if (storedAuthId) {
      setAuthId(storedAuthId);
    }
  }, []);







  const handleResend = () => {
    console.log('Resend code')
    // Add your resend logic here
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-green-100 px-4">
      <VerificationForm

        email={email}
        authId={authId}
     
        onResend={handleResend}
      />
    </div>
  )
}

export default Verification
