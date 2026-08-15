import { createRouter } from 'nextrush';
import { registerService } from '../../services/auth/register.service.js';
import type { RegisterRequestBody } from '../../types/index.js';
import { verifyService } from '../../services/auth/verification.server.js';
import { loginService } from '../../services/auth/login.service.js';
export const authRouter = createRouter();

authRouter.post('/register', async (ctx) => {

  const { email, password, first_name, last_name } = ctx.body as RegisterRequestBody;

  if (!email || !password || !first_name || !last_name) {
    ctx.status = 400;
    ctx.json({ message: 'All fields are required' });
    return;
  }

  console.log("[auth-router]: i'm Pass");

  // Implement registration logic here

  const result = await registerService({ email, password, first_name, last_name });

  ctx.json({ message: 'User registered successfully', result });


});


authRouter.post('/verify', async (ctx) => {
  const { code, email, authId } = ctx.body as { code: string; email: string; authId: string };

  if (!code || !email || !authId) {
    ctx.status = 400;
    ctx.json({ message: 'All fields are required' });
    return;
  }


  // Implement verification logic here

  const verificationResult = await verifyService({ authId, code });



  ctx.json({ message: 'Verification successful',  verificationResult});
});


authRouter.post('/login',async (ctx)=>{

  const { email, password } = ctx.body as { email: string; password: string };

  const ip = ctx.ip;
  const agent = ctx.headers['user-agent'] || '';


  if (!email || !password) {
    ctx.status = 400;
    ctx.json({ message: 'Email and password are required' });
    return;
  }

  // Implement login logic here
  // For example, you can call a login service to authenticate the user
  const loginResult = await loginService({ email, password, ip, agent });



  if (!loginResult.success) {
    ctx.status = loginResult.status;
    ctx.json({ message: loginResult.message });
    return;
  }



  if(!loginResult.token){
    ctx.status = 500;
    ctx.json({ message: 'Internal server error' });
    return;
  }

  ctx.json({ message: 'Login successful', loginResult });
})
