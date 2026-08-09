import { v4 as uuidv4 } from 'uuid';

export const generateVerificationCode = (): string => {
  const code = uuidv4().replace(/-/g, '').slice(0, 6);
  return code;
};


generateVerificationCode()
