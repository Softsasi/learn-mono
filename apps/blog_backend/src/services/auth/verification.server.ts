import { Status } from '@quill/db';
import { AuthRepository } from '../../repositories/auth/auth.repository.js';
import { VerificationRepository } from '../../repositories/verification/verification.repository.js';


const verificationRepository = new VerificationRepository();
const authRepo = new AuthRepository()


export const verifyService = async ({ authId, code }: { authId: string; code: string }) => {



console.log({
  authId,
  code
});

  const verificationRecord = await verificationRepository.findVerificationCode({ authId, code:code.toLocaleLowerCase() });

  if (!verificationRecord) {
    return { error: 'Invalid verification code', status: 400 };
  }


  console.log(verificationRecord);

  // Check if the verification code has expired
  if (verificationRecord.expires_at < new Date()) {
    return { error: 'Verification code has expired', status: 400 };
  }

  // Update the user's account status to 'active'
  await authRepo.updateAccountStatus(authId, Status.ACTIVE);

  console.log(`I'm insidde appp`);


  // update the verification code status to 'used'
  await verificationRepository.updateVerificationCodeStatus({ authId, code, status: 'VERIFIED' });


  return { message: 'Account verified successfully', status: 200 };





}
