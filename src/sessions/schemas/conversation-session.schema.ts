import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { SessionStatus } from '../sessions.types';

export type ConversationSessionDocument = HydratedDocument<ConversationSession>;

@Schema({ versionKey: false, timestamps: true })
export class ConversationSession {
  @Prop({ required: true, unique: true, index: true })
  sessionId!: string;

  @Prop({
    required: true,
    enum: Object.values(SessionStatus),
    default: SessionStatus.INITIATED,
    index: true,
  })
  status!: SessionStatus;

  @Prop({ required: true })
  language!: string;

  @Prop({ required: true, type: Date })
  startedAt!: Date;

  @Prop({ type: Date, default: null })
  endedAt!: Date | null;

  @Prop({ type: SchemaTypes.Mixed, required: false })
  metadata?: Record<string, unknown>;
}

export const ConversationSessionSchema =
  SchemaFactory.createForClass(ConversationSession);
