import { Injectable } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { ConversationEvent } from './schemas/conversation-event.schema';
import { EventsService } from './events.service';

@Injectable()
export class EventsApi {
  constructor(private readonly eventsService: EventsService) {}

  async addEvent(sessionId: string, input: CreateEventDto) {
    return this.eventsService.addEvent(sessionId, input);
  }

  async getAllEventsForSession(sessionId: string): Promise<ConversationEvent[]> {
    return this.eventsService.getAllEventsForSession(sessionId);
  }

  async getEventBySessionAndEventId(
    sessionId: string,
    eventId: string,
  ): Promise<ConversationEvent> {
    return this.eventsService.getEventBySessionAndEventId(sessionId, eventId);
  }
}

