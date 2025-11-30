import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Department } from './entities/department.entity';
import { SubDepartment } from '../sub-department/entities/sub-department.entity';
import { Repository } from 'typeorm';
import { CreateDepartmentInput } from './dto/create-department.input';
import { UpdateDepartmentInput } from './dto/update-department.input';

@Injectable()
export class DepartmentsService {
    constructor(
        @InjectRepository(Department)
        private readonly departmentRepo: Repository<Department>,
        @InjectRepository(SubDepartment)
        private readonly subDeptRepo: Repository<SubDepartment>,
    ) { }

    async create(input: CreateDepartmentInput) {
        const dept = this.departmentRepo.create({ name: input.name });
        if (input.subDepartments?.length) {
            dept.subDepartments = input.subDepartments.map(sub => this.subDeptRepo.create({ name: sub.name }));
        }
        return this.departmentRepo.save(dept);
    }


    async findAll(page: number = 1, limit: number = 10) {
        const [data, total] = await this.departmentRepo.findAndCount({
            relations: ['subDepartments'],
            skip: (page - 1) * limit,
            take: limit,
            order: { id: 'ASC' },
        });

        return {
            data,
            meta: {
                total,
                page,
                lastPage: Math.ceil(total / limit),
            },
        };
    }


    async update(input: UpdateDepartmentInput) {
        const dept = await this.departmentRepo.findOne({ where: { id: input.id } });
        if (!dept) throw new Error('Department not found');
        dept.name = input.name;
        return this.departmentRepo.save(dept);
    }

    async delete(id: number) {
        await this.departmentRepo.delete(id);
        return true;
    }
}
