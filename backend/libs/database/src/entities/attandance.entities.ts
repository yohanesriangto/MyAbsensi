import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  Index,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { EmployeeEntity } from './employee.entitites.js';

@Entity('attendances')
@Unique('UQ_attendance_employee_date', ['employeeId', 'attendanceDate'])
@Index('IDX_attendance_date', ['attendanceDate'])
export class AttendanceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'employee_id',
    type: 'int',
  })
  employeeId: number;

  @Column({
    name: 'attendance_date',
    type: 'date',
  })
  attendanceDate: string;

  @Column({
    name: 'check_in',
    type: 'datetime',
  })
  checkIn: Date;

  @Column({
    name: 'photo_path',
    type: 'varchar',
    length: 255,
  })
  photoPath: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 8,
  })
  latitude: string;

  @Column({
    type: 'decimal',
    precision: 11,
    scale: 8,
  })
  longitude: string;

  @Column({
    name: 'location_accuracy',
    type: 'float',
  })
  locationAccuracy: number;

  @ManyToOne(() => EmployeeEntity, (employee) => employee.attendances, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({
    name: 'employee_id',
    referencedColumnName: 'id',
  })
  employee: Relation<EmployeeEntity>;

  @CreateDateColumn({
    name: 'created_at',
    type: 'datetime',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'datetime',
  })
  updatedAt: Date;
}
