import { Injectable } from '@nestjs/common';
import { CreateSessionDto } from './dto/create-session.dto';
import { GetSessionQueryDto } from './dto/get-session-query.dto';
import { SessionWithEventsResponse, SessionsService } from './sessions.service';

@Injectable()
export class SessionsApi {
  constructor(private readonly sessionsService: SessionsService) {}

  async createOrGetSession(input: CreateSessionDto) {
    return this.sessionsService.createOrGetSession(input);
  }

  async getSession(
    sessionId: string,
    query: GetSessionQueryDto,
  ): Promise<SessionWithEventsResponse> {
    return this.sessionsService.getSessionWithEvents(sessionId, query);
  }

  async completeSession(sessionId: string) {
    return this.sessionsService.completeSession(sessionId);
  }
}
