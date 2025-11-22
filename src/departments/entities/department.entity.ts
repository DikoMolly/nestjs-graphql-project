import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { SubDepartment } from '../../sub-department/entities/sub-department.entity';

@ObjectType()   
@Entity()
export class Department {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    name: string;

    @Field(() => [SubDepartment], { nullable: true })  
    @OneToMany(() => SubDepartment, sub => sub.department, { cascade: true })
    subDepartments: SubDepartment[];
}
