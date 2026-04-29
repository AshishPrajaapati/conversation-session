import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  ConversationEvent,
  ConversationEventSchema,
} from './schemas/conversation-event.schema';
import {
  ConversationSession,
  ConversationSessionSchema,
} from '../sessions/schemas/conversation-session.schema';
import { EventsApi } from './events.api';
import { EventsRepository } from './events.repository';
import { EventsService } from './events.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ConversationEvent.name, schema: ConversationEventSchema },
      { name: ConversationSession.name, schema: ConversationSessionSchema },
    ]),
  ],
  providers: [EventsRepository, EventsService, EventsApi],
  exports: [EventsService, EventsApi],
})
export class EventsModule {}

