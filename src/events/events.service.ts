import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { ConversationEvent } from './schemas/conversation-event.schema';
import { EventsRepository } from './events.repository';

interface MongoDuplicateKeyError {
  code?: number;
}

@Injectable()
export class EventsService {
  constructor(private readonly eventsRepository: EventsRepository) {}

  async addEvent(
    sessionId: string,
    input: CreateEventDto,
  ): Promise<ConversationEvent> {
    const exists = await this.eventsRepository.sessionExists(sessionId);
    if (!exists) {
      throw new NotFoundException(`Session '${sessionId}' not found`);
    }

    try {
      return await this.eventsRepository.createEvent(sessionId, input);
    } catch (error) {
      if (!this.isDuplicateKeyError(error)) {
        throw error;
      }
      const existing = await this.eventsRepository.getEventBySessionAndEventId(
        sessionId,
        input.eventId,
      );
      if (!existing) {
        throw error;
      }

      if (
        existing.type !== input.type ||
        new Date(existing.timestamp).getTime() !== input.timestamp.getTime() ||
        JSON.stringify(existing.payload) !== JSON.stringify(input.payload)
      ) {
        throw new ConflictException(
          `Event '${input.eventId}' already exists with different content`,
        );
      }
      return existing;
    }
  }

  async listEventsForSession(
    sessionId: string,
    offset: number,
    limit: number,
  ): Promise<ConversationEvent[]> {
    return this.eventsRepository.listEventsForSession(sessionId, offset, limit);
  }

  async getAllEventsForSession(sessionId: string): Promise<ConversationEvent[]> {
    const exists = await this.eventsRepository.sessionExists(sessionId);
    if (!exists) {
      throw new NotFoundException(`Session '${sessionId}' not found`);
    }
    return this.eventsRepository.getAllEventsForSession(sessionId);
  }

  async getEventBySessionAndEventId(
    sessionId: string,
    eventId: string,
  ): Promise<ConversationEvent> {
    const exists = await this.eventsRepository.sessionExists(sessionId);
    if (!exists) {
      throw new NotFoundException(`Session '${sessionId}' not found`);
    }

    const event = await this.eventsRepository.getEventBySessionAndEventId(
      sessionId,
      eventId,
    );
    if (!event) {
      throw new NotFoundException(
        `Event '${eventId}' not found in session '${sessionId}'`,
      );
    }

    return event;
  }

  async countEventsForSession(sessionId: string): Promise<number> {
    return this.eventsRepository.countEventsForSession(sessionId);
  }

  private isDuplicateKeyError(error: unknown): boolean {
    const mongoError = error as MongoDuplicateKeyError;
    return mongoError?.code === 11000;
  }
}

