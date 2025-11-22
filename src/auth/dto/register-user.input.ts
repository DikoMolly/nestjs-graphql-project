import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, MinLength } from 'class-validator';

@InputType()
export class RegisterUserInput {
  @Field()
  @IsNotEmpty()
  @MinLength(2)
  username: string;

  @Field()
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
