import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateSessionDto } from './dto/create-session.dto';
import { GetSessionQueryDto } from './dto/get-session-query.dto';
import { ConversationEvent } from '../events/schemas/conversation-event.schema';
import { ConversationSession } from './schemas/conversation-session.schema';
import { EventsService } from '../events/events.service';
import { SessionsRepository } from './sessions.repository';
import { SessionStatus } from './sessions.types';

export interface SessionWithEventsResponse {
  session: ConversationSession;
  events: ConversationEvent[];
  pagination: {
    offset: number;
    limit: number;
    count: number;
    total?: number;
  };
}

interface MongoDuplicateKeyError {
  code?: number;
}

@Injectable()
export class SessionsService {
  constructor(
    private readonly sessionsRepository: SessionsRepository,
    private readonly eventsService: EventsService,
  ) {}

  async createOrGetSession(
    input: CreateSessionDto,
  ): Promise<ConversationSession> {
    try {
      return await this.sessionsRepository.createSession(input);
    } catch (error) {
      if (!this.isDuplicateKeyError(error)) {
        throw error;
      }
      const existing = await this.sessionsRepository.getSessionBySessionId(
        input.sessionId,
      );
      if (!existing) {
        throw error;
      }
      return existing;
    }
  }

  async getSessionWithEvents(
    sessionId: string,
    query: GetSessionQueryDto,
  ): Promise<SessionWithEventsResponse> {
    const session = await this.sessionsRepository.getSessionBySessionId(sessionId);
    if (!session) {
      throw new NotFoundException(`Session '${sessionId}' not found`);
    }

    const events = await this.eventsService.listEventsForSession(
      sessionId,
      query.offset,
      query.limit,
    );

    const response: SessionWithEventsResponse = {
      session,
      events,
      pagination: {
        offset: query.offset,
        limit: query.limit,
        count: events.length,
      },
    };

    if (query.includeTotal) {
      response.pagination.total =
        await this.eventsService.countEventsForSession(sessionId);
    }

    return response;
  }

  async completeSession(sessionId: string): Promise<ConversationSession> {
    const session = await this.sessionsRepository.getSessionBySessionId(sessionId);
    if (!session) {
      throw new NotFoundException(`Session '${sessionId}' not found`);
    }

    if (session.status !== SessionStatus.COMPLETED) {
      await this.sessionsRepository.setSessionCompleted(sessionId, new Date());
    }

    const updated = await this.sessionsRepository.getSessionBySessionId(sessionId);
    if (!updated) {
      throw new NotFoundException(`Session '${sessionId}' not found`);
    }
    return updated;
  }

  private isDuplicateKeyError(error: unknown): boolean {
    const mongoError = error as MongoDuplicateKeyError;
    return mongoError?.code === 11000;
  }
}
