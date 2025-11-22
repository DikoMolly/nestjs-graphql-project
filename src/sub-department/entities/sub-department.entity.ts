// sub-department.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Department } from '../../departments/entities/department.entity';

@ObjectType()
@Entity()
export class SubDepartment {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;


  @Field(() => Department)  
  @ManyToOne(() => Department, (department) => department.subDepartments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'departmentId' })
  department: Department;

  @Column()
  departmentId: number;
}
