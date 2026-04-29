import { ApiProperty } from '@nestjs/swagger';
import { ConversationEventResponseDto } from '../../../events/dto/responses/conversation-event.response.dto';
import { ConversationSessionResponseDto } from './conversation-session.response.dto';
import { PaginationResponseDto } from './pagination.response.dto';

export class SessionWithEventsResponseDto {
  @ApiProperty({ type: ConversationSessionResponseDto })
  session!: ConversationSessionResponseDto;

  @ApiProperty({ type: ConversationEventResponseDto, isArray: true })
  events!: ConversationEventResponseDto[];

  @ApiProperty({ type: PaginationResponseDto })
  pagination!: PaginationResponseDto;
}

