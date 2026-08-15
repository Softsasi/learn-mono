import { config } from '../../config/index.js';
import { AuthRepository } from '../../repositories/auth/auth.repository.js';
import argon2 from "argon2";
import { SignJWT } from 'jose';
import { LoginHistoryRepository } from '../../repositories/auth/loginHistory.repository.js';
import { generateJWT } from '../../lib/jwt.js';



const authRepo = new AuthRepository();
const loginHistoryRepo = new LoginHistoryRepository();



export const loginService = async ({ email, password, ip, agent }: { email: string; password: string, ip: string, agent: string| string[] }) => {

  // step 1: find user
  const user = await authRepo.findUserByEmail(email);

  if (!user) {
    return { success: false, message: 'User not found' , status: 404};
  }


  // step 2: acount status check
  if (user.status !== 'ACTIVE') {
    return { success: false, message: 'Account is not active' , status: 403};
  }

  // step imagine: policy check ( 1. ip address, 2. device, 3. location)


  // step 3: password check
  const matchCheck = await argon2.verify(user.password, password, {
    secret: Buffer.from(config.argon2SecretKey, 'utf-8'),
  });

  if (!matchCheck) {
    return { success: false, message: 'Invalid credentials' , status: 401};
  }



  const accessToekn = await generateJWT({ id: user.id, email: user.email, role: user.role, userName: user.user_name, status: user.status}, '1h');

  const refreshToken = await generateJWT({ id: user.id, email: user.email, role: user.role, userName: user.user_name, status: user.status}, '7d');

  const jwtToken = {
    accessToken: accessToekn,
    refreshToken: refreshToken
  }


  const user_agent = Array.isArray(agent) ? agent.join(', ') : agent;


  // step 5: login history save
  await loginHistoryRepo.createAppLoginHistory({
    authId: user.id,
    ip_address: ip,
    user_agent: user_agent,
    location: 'unknown',
    login_attempt: 1
  })


  


  // step 7: return response
  return { success: true, message: 'Login successful', token: jwtToken , status: 200};




}
