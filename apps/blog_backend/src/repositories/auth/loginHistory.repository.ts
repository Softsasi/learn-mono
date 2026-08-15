import {type login_history, prisma} from '@quill/db'

export type CreateAppLoginHistoryInput = Omit<login_history, 'id' | 'created_at' | 'login_time'>

export class LoginHistoryRepository {

  async createAppLoginHistory({ authId, ip_address, user_agent, location, login_attempt }: CreateAppLoginHistoryInput) {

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
