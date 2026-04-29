import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsEnum, IsNotEmpty, IsObject, IsString } from 'class-validator';
import { EventType } from '../events.types';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'e-1' })
  eventId!: string;

  @IsEnum(EventType)
  @ApiProperty({ enum: Object.values(EventType), example: EventType.USER_SPEECH })
  type!: EventType;

  @IsObject()
  @ApiProperty({
    example: { text: 'Hello there' },
    type: 'object',
    additionalProperties: true,
  })
  payload!: Record<string, unknown>;

  @Type(() => Date)
  @IsDate()
  @ApiProperty({ example: '2026-04-27T15:00:03.000Z', format: 'date-time' })
  timestamp!: Date;
}

