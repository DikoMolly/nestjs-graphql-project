import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty, MinLength, IsInt } from 'class-validator';

@InputType()
export class CreateSubDepartmentInput {
  @Field()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @Field(() => Int)
  @IsInt()
  departmentId: number; 
}
