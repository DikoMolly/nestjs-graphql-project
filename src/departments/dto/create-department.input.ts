import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, MinLength, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

@InputType()
export class SubDepartmentInput {
    @Field()
    @IsNotEmpty()
    @MinLength(2)
    name: string;
}

@InputType()
export class CreateDepartmentInput {
    @Field()
    @IsNotEmpty()
    @MinLength(2)
    name: string;

    @Field(() => [SubDepartmentInput], { nullable: true })
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => SubDepartmentInput)
    subDepartments?: SubDepartmentInput[];
}
