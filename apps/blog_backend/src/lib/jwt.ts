import { SignJWT } from 'jose';
import { config } from '../config/index.js';




export const generateJWT = async (payload: object, expiresIn: string) => {
  return  await new SignJWT({
    ...payload
  })
      .setProtectedHeader({
      alg: 'HS256',
      typ: 'JWT',
    })
  .setAudience('blog-app')
  .setIssuer('blog-app')
  .setExpirationTime(expiresIn)
  .sign(new TextEncoder().encode(config.jwtSecretKey));
}
