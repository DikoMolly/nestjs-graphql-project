import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SubDepartment } from './entities/sub-department.entity';
import { Repository } from 'typeorm';
import { CreateSubDepartmentInput } from './dto/create-sub-department.input';
import { UpdateSubDepartmentInput } from './dto/update-sub-department.input';
import { Department } from '../departments/entities/department.entity';

@Injectable()
export class SubDepartmentService {
  constructor(
    @InjectRepository(SubDepartment)
    private subDeptRepo: Repository<SubDepartment>,

    @InjectRepository(Department)
    private deptRepo: Repository<Department>,
  ) { }

  async create(input: CreateSubDepartmentInput) {
    const department = await this.deptRepo.findOne({ where: { id: input.departmentId } });
    if (!department) throw new NotFoundException('Department not found');

    const subDept = this.subDeptRepo.create({ name: input.name, department });
    return this.subDeptRepo.save(subDept);
  }

  findAll() {
    return this.subDeptRepo.find({ relations: ['department'] });
  }

async update(input: UpdateSubDepartmentInput) {
  const subDept = await this.subDeptRepo.findOne({
    where: { id: input.id },
    relations: ['department'],
  });

  if (!subDept) throw new NotFoundException('Sub-department not found');

  subDept.name = input.name;
  return this.subDeptRepo.save(subDept); 
}


  async delete(id: number) {
    const result = await this.subDeptRepo.delete(id);
    if (result.affected === 0) throw new NotFoundException('Sub-department not found');
    return true;
  }
}
