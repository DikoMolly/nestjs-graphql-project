import { Module } from '@nestjs/common';
import { DepartmentsService } from './department.service';
import { DepartmentsResolver } from './department.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Department } from './entities/department.entity';
import { SubDepartment } from '../sub-department/entities/sub-department.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Department, SubDepartment])],
    providers: [DepartmentsService, DepartmentsResolver],
})
export class DepartmentsModule { }
