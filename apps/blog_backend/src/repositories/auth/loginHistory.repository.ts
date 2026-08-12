import {type login_history, prisma} from '@quill/db'

export class LoginHistoryRepository {

  async createAppLoginHistory({ authId, ip_address, user_agent, location, login_attempt }: login_history) {

    const newLoginHistory = await prisma.login_history.create({
      data: {
        authId,
        ip_address,
        user_agent,
        location,
        login_attempt,
      }
    })

    return newLoginHistory;
  }





}
