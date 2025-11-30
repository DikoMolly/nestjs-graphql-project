import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { DepartmentsService } from './department.service';
import { CreateDepartmentInput } from './dto/create-department.input';
import { UpdateDepartmentInput } from './dto/update-department.input';
import { Department } from './entities/department.entity';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { DepartmentPaginationResponse } from './department-pagination';

@Resolver(() => Department)
export class DepartmentsResolver {
    constructor(private readonly departmentsService: DepartmentsService) { }

    @UseGuards(GqlAuthGuard)
    @Mutation(() => Department)
    createDepartment(@Args('input') input: CreateDepartmentInput) {
        return this.departmentsService.create(input);
    }

    
    @Query(() => DepartmentPaginationResponse)
    getDepartments(
        @Args('page', { type: () => Number, nullable: true }) page: number = 1,
        @Args('limit', { type: () => Number, nullable: true }) limit: number = 10,
    ) {
        return this.departmentsService.findAll(page, limit);
    }


    @UseGuards(GqlAuthGuard)
    @Mutation(() => Department)
    updateDepartment(@Args('input') input: UpdateDepartmentInput) {
        return this.departmentsService.update(input);
    }

    @UseGuards(GqlAuthGuard)
    @Mutation(() => Boolean)
    deleteDepartment(@Args('id') id: number) {
        return this.departmentsService.delete(id);
    }
}
