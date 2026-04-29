import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateSessionDto } from '../../sessions/dto/create-session.dto';
import { GetSessionQueryDto } from '../../sessions/dto/get-session-query.dto';
import { SessionsApi } from '../../sessions/sessions.controller';
import { SessionWithEventsResponseDto } from '../../sessions/dto/responses/session-with-events.response.dto';
import { ConversationSessionResponseDto } from '../../sessions/dto/responses/conversation-session.response.dto';

@Controller('api/v1/sessions')
@ApiTags('Sessions')
export class SessionRoutingController {
  constructor(private readonly sessionsApi: SessionsApi) {}

  @Post()
  @ApiOperation({
    summary: 'Create or get a conversation session',
  })
  @ApiBody({
    type: CreateSessionDto,
    examples: {
      sample: {
        value: {
          sessionId: 's-1001',
          status: 'initiated',
          language: 'en',
          startedAt: '2026-04-27T15:00:00.000Z',
          metadata: { source: 'ivr' },
        },
      },
    },
  })
  @ApiOkResponse({ type: ConversationSessionResponseDto })
  async createOrGetSession(
    @Body() input: CreateSessionDto,
  ): Promise<ConversationSessionResponseDto> {
    return this.sessionsApi.createOrGetSession(input);
  }

  @Get(':sessionId')
  @ApiOperation({ summary: 'Get a session and its events' })
  @ApiParam({ name: 'sessionId', type: String, example: 's-1001' })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 0 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 50 })
  @ApiQuery({
    name: 'includeTotal',
    required: false,
    type: Boolean,
    example: true,
  })
  @ApiOkResponse({ type: SessionWithEventsResponseDto })
  async getSession(
    @Param('sessionId') sessionId: string,
    @Query() query: GetSessionQueryDto,
  ): Promise<SessionWithEventsResponseDto> {
    return this.sessionsApi.getSession(sessionId, query);
  }

  @Post(':sessionId/complete')
  @ApiOperation({ summary: 'Complete a session' })
  @ApiOkResponse({ type: ConversationSessionResponseDto })
  async completeSession(
    @Param('sessionId') sessionId: string,
  ): Promise<ConversationSessionResponseDto> {
    return this.sessionsApi.completeSession(sessionId);
  }
}

