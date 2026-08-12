import { config } from '../../config/index.js';
import { AuthRepository } from '../../repositories/auth/auth.repository.js';
import argon2 from "argon2";
import { SignJWT } from 'jose';
import { LoginHistoryRepository } from '../../repositories/auth/loginHistory.repository.js';



const authRepo = new AuthRepository();
const loginHistoryRepo = new LoginHistoryRepository();


export const loginService = async ({ email, password }: { email: string; password: string }) => {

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

  // step 4: generate jwt token
  const jwtToken = await new SignJWT({
    userId: user.id,
    email: user.email,
    userName: user.user_name,
    role: user.role,
    status: user.status,
    user_name: user.user_name,
  })
      .setProtectedHeader({
      alg: 'HS256',
      typ: 'JWT',
    })
  .setAudience('blog-app')
  .setIssuer('blog-app')
  .setExpirationTime('1h')
  .sign(new TextEncoder().encode(config.jwtSecretKey));


  // // step 5: login history save
  // await loginHistoryRepo.createAppLoginHistory({
  //   authId: user.id,

  // })


  // step 6: return response
  return { success: true, message: 'Login successful', token: jwtToken , status: 200};




}
