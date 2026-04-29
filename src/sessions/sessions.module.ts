import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  ConversationSession,
  ConversationSessionSchema,
} from './schemas/conversation-session.schema';
import { EventsModule } from '../events/events.module';
import { SessionsApi } from './sessions.controller';
import { SessionsRepository } from './sessions.repository';
import { SessionsService } from './sessions.service';

@Module({
  imports: [
    EventsModule,
    MongooseModule.forFeature([
      { name: ConversationSession.name, schema: ConversationSessionSchema },
    ]),
  ],
  controllers: [],
  providers: [SessionsService, SessionsRepository, SessionsApi],
  exports: [SessionsService, SessionsApi],
})
export class SessionsModule {}
