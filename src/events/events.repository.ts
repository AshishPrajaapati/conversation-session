import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateEventDto } from './dto/create-event.dto';
import {
  ConversationEvent,
  ConversationEventDocument,
} from './schemas/conversation-event.schema';
import {
  ConversationSession,
  ConversationSessionDocument,
} from '../sessions/schemas/conversation-session.schema';

@Injectable()
export class EventsRepository {
  constructor(
    @InjectModel(ConversationEvent.name)
    private readonly eventModel: Model<ConversationEventDocument>,
    @InjectModel(ConversationSession.name)
    private readonly sessionModel: Model<ConversationSessionDocument>,
  ) {}

  async sessionExists(sessionId: string): Promise<boolean> {
    const count = await this.sessionModel.countDocuments({ sessionId }).exec();
    return count > 0;
  }

  async createEvent(
    sessionId: string,
    input: CreateEventDto,
  ): Promise<ConversationEvent> {
    return this.eventModel.create({
      sessionId,
      eventId: input.eventId,
      type: input.type,
      payload: input.payload,
      timestamp: input.timestamp,
    });
  }

  async getEventBySessionAndEventId(
    sessionId: string,
    eventId: string,
  ): Promise<ConversationEvent | null> {
    return this.eventModel.findOne({ sessionId, eventId }).lean().exec();
  }

  async listEventsForSession(
    sessionId: string,
    offset: number,
    limit: number,
  ): Promise<ConversationEvent[]> {
    return this.eventModel
      .find({ sessionId })
      .sort({ timestamp: 1, _id: 1 })
      .skip(offset)
      .limit(limit)
      .lean()
      .exec();
  }

  async getAllEventsForSession(sessionId: string): Promise<ConversationEvent[]> {
    return this.eventModel
      .find({ sessionId })
      .sort({ timestamp: 1, _id: 1 })
      .lean()
      .exec();
  }

  async countEventsForSession(sessionId: string): Promise<number> {
    return this.eventModel.countDocuments({ sessionId }).exec();
  }
}

