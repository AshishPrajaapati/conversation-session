import { Module } from '@nestjs/common';
import { EventsModule } from '../events/events.module';
import { SessionsModule } from '../sessions/sessions.module';
import { SessionRoutingController } from './session/session.routing.controller';
import { EventRoutingController } from './event/event.routing.controller';

@Module({
  imports: [SessionsModule, EventsModule],
  controllers: [SessionRoutingController, EventRoutingController],
})
export class RoutingModule {}

