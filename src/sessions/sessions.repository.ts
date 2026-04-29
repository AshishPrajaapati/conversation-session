import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSessionDto } from './dto/create-session.dto';
import {
  ConversationSession,
  ConversationSessionDocument,
} from './schemas/conversation-session.schema';
import { SessionStatus } from './sessions.types';

@Injectable()
export class SessionsRepository {
  constructor(
    @InjectModel(ConversationSession.name)
    private readonly sessionModel: Model<ConversationSessionDocument>,
  ) {}

  async createSession(input: CreateSessionDto): Promise<ConversationSession> {
    return this.sessionModel.create({
      sessionId: input.sessionId,
      status: input.status ?? SessionStatus.INITIATED,
      language: input.language,
      startedAt: input.startedAt,
      endedAt: input.endedAt ?? null,
      metadata: input.metadata,
    });
  }

  async getSessionBySessionId(
    sessionId: string,
  ): Promise<ConversationSession | null> {
    return this.sessionModel.findOne({ sessionId }).lean().exec();
  }

  async setSessionCompleted(sessionId: string, endedAt: Date): Promise<void> {
    await this.sessionModel
      .updateOne(
        { sessionId, status: { $ne: SessionStatus.COMPLETED } },
        { $set: { status: SessionStatus.COMPLETED, endedAt } },
      )
      .exec();
  }

}
