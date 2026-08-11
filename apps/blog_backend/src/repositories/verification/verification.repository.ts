import { prisma, VerificationTokenStatus } from '@quill/db';


export class VerificationRepository {
  async createVerificationCode({ authId, code, expiresAt }: { authId: string; code: string; expiresAt: Date }) {
    return await prisma.verfication_token.create({
      data: {
        code,
        authId,
        expires_at: expiresAt
      },
    });
  }


  async findVerificationCode({ authId, code }: { authId: string; code: string }) {
    return await prisma.verfication_token.findFirst({
      where: {
        authId,
        code,
      },
    });
  }


  async deleteVerificationCode({ authId, code }: { authId: string; code: string }) {
    return await prisma.verfication_token.deleteMany({
      where: {
        authId,
        code,
      },
    });
  }


  async updateVerificationCodeStatus({ authId, code, status }: { authId: string; code: string; status: VerificationTokenStatus }) {
    return await prisma.verfication_token.updateMany({
      where: {
        authId,
        code,
      },
      data: {
        status,
      },
    });
  }



}
