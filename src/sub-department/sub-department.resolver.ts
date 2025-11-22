import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { SubDepartment } from './entities/sub-department.entity';
import { SubDepartmentService } from './sub-department.service';
import { CreateSubDepartmentInput } from './dto/create-sub-department.input';
import { UpdateSubDepartmentInput } from './dto/update-sub-department.input';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/gql-auth.guard';

@Resolver(() => SubDepartment)
export class SubDepartmentResolver {
    constructor(private readonly subDeptService: SubDepartmentService) { }

    @UseGuards(GqlAuthGuard)
    @Mutation(() => SubDepartment)
    createSubDepartment(@Args('input') input: CreateSubDepartmentInput) {
        return this.subDeptService.create(input);
    }

    @UseGuards(GqlAuthGuard)
    @Query(() => [SubDepartment])
    getSubDepartments() {
        return this.subDeptService.findAll();
    }

    @UseGuards(GqlAuthGuard)
    @Mutation(() => SubDepartment)
    updateSubDepartment(@Args('input') input: UpdateSubDepartmentInput) {
        return this.subDeptService.update(input);
    }

    @UseGuards(GqlAuthGuard)
    @Mutation(() => Boolean)
    deleteSubDepartment(@Args('id', { type: () => Int }) id: number) {
        return this.subDeptService.delete(id);
    }
}
