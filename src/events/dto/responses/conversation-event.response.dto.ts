import { ApiProperty } from '@nestjs/swagger';
import { EventType } from '../../events.types';

export class ConversationEventResponseDto {
  @ApiProperty({ example: 'e-1' })
  eventId!: string;

  @ApiProperty({ enum: Object.values(EventType), example: EventType.USER_SPEECH })
  type!: EventType;

  @ApiProperty({
    example: { text: 'Hello there' },
    type: 'object',
    additionalProperties: true,
  })
  payload!: Record<string, unknown>;

  @ApiProperty({ example: '2026-04-27T15:00:03.000Z', format: 'date-time' })
  timestamp!: Date;
}

