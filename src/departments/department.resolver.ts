import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { DepartmentsService } from './department.service';
import { CreateDepartmentInput } from './dto/create-department.input';
import { UpdateDepartmentInput } from './dto/update-department.input';
import { Department } from './entities/department.entity';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/gql-auth.guard';

@Resolver(() => Department)
export class DepartmentsResolver {
    constructor(private readonly departmentsService: DepartmentsService) { }

    @UseGuards(GqlAuthGuard)
    @Mutation(() => Department)
    createDepartment(@Args('input') input: CreateDepartmentInput) {
        return this.departmentsService.create(input);
    }

    @UseGuards(GqlAuthGuard)
    @Query(() => [Department])
    getDepartments() {
        return this.departmentsService.findAll();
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
