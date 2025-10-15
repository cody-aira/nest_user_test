import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type GroupDocument = HydratedDocument<Group>;

@Schema()
export class Group {
  @Prop()
  _id: string;

  @Prop()
  name: string;

  @Prop()
  permission: string;
}

export const GroupSchema = SchemaFactory.createForClass(Group);