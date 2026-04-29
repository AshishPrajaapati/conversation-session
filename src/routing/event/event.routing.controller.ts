import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { EventsApi } from '../../events/events.api';
import { CreateEventDto } from '../../events/dto/create-event.dto';
import { ConversationEventResponseDto } from '../../events/dto/responses/conversation-event.response.dto';

@Controller('api/v1/sessions/:sessionId/events')
@ApiTags('Events')
export class EventRoutingController {
  constructor(private readonly eventsApi: EventsApi) {}

  @Get()
  @ApiOperation({ summary: 'Get all events for a session' })
  @ApiOkResponse({ type: ConversationEventResponseDto, isArray: true })
  async getAllEventsForSession(
    @Param('sessionId') sessionId: string,
  ): Promise<ConversationEventResponseDto[]> {
    return this.eventsApi.getAllEventsForSession(sessionId);
  }

  @Get(':eventId')
  @ApiOperation({ summary: 'Get event detail by sessionId and eventId' })
  @ApiOkResponse({ type: ConversationEventResponseDto })
  async getEventDetail(
    @Param('sessionId') sessionId: string,
    @Param('eventId') eventId: string,
  ): Promise<ConversationEventResponseDto> {
    return this.eventsApi.getEventBySessionAndEventId(sessionId, eventId);
  }

  @Post()
  @ApiOperation({ summary: 'Add an immutable event to a session' })
  @ApiBody({
    type: CreateEventDto,
    examples: {
      sample: {
        value: {
          eventId: 'e-1',
          type: 'user_speech',
          payload: { text: 'Hello there' },
          timestamp: '2026-04-27T15:00:03.000Z',
        },
      },
    },
  })
  @ApiOkResponse({ type: ConversationEventResponseDto })
  async addEvent(
    @Param('sessionId') sessionId: string,
    @Body() input: CreateEventDto,
  ): Promise<ConversationEventResponseDto> {
    return this.eventsApi.addEvent(sessionId, input);
  }
}

