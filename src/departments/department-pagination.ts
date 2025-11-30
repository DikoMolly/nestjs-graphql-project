import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Department } from './entities/department.entity';

@ObjectType()
export class PaginationMeta {
  @Field(() => Int)
  total: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  lastPage: number;
}

@ObjectType()
export class DepartmentPaginationResponse {
  @Field(() => [Department])
  data: Department[];

  @Field(() => PaginationMeta)
  meta: PaginationMeta;
}

