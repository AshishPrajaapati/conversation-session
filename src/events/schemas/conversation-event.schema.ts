import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { EventType } from '../events.types';

export type ConversationEventDocument = HydratedDocument<ConversationEvent>;

@Schema({ versionKey: false, timestamps: true })
export class ConversationEvent {
  @Prop({ required: true, index: true })
  sessionId!: string;

  @Prop({ required: true })
  eventId!: string;

  @Prop({ required: true, enum: Object.values(EventType) })
  type!: EventType;

  @Prop({ required: true, type: SchemaTypes.Mixed })
  payload!: Record<string, unknown>;

  @Prop({ required: true, type: Date, index: true })
  timestamp!: Date;
}

export const ConversationEventSchema =
  SchemaFactory.createForClass(ConversationEvent);

ConversationEventSchema.index({ sessionId: 1, eventId: 1 }, { unique: true });
ConversationEventSchema.index({ sessionId: 1, timestamp: 1, _id: 1 });

