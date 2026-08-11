import { v4 as uuidv4 } from 'uuid';



export const generateCode = (): string => {
  return uuidv4().replace(/-/g, '').slice(0, 6);
}


export const generateVerificationCode = () => {
  const code = generateCode();
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes from now

  return { code, expiresAt };


};


generateVerificationCode()
