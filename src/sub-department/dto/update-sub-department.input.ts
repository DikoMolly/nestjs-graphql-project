import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty, MinLength, IsInt } from 'class-validator';

@InputType()
export class UpdateSubDepartmentInput {
  @Field(() => Int)
  @IsInt()
  id: number;

  @Field()
  @IsNotEmpty()
  @MinLength(2)
  name: string;
}
