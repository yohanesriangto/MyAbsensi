import 'dotenv/config';
import bcrypt from 'bcrypt';

import { AppDataSource } from '../data-source.js';
import { UserEntity } from '../entities/user.entities.js';
import { EmployeeEntity } from '../entities/employee.entitites.js';
import { UserRole } from '../../../common/src/enum/user-role-enum.js';

async function seed() {
  try {
    await AppDataSource.initialize();

    console.log('Database connected successfully');

    const hrdPassword = process.env.SEED_HRD_PASSWORD;
    const employeePassword = process.env.SEED_EMPLOYEE_PASSWORD;

    if (!hrdPassword || !employeePassword) {
      throw new Error('Seed passwords are not configured');
    }

    const hashedHrdPassword = await bcrypt.hash(hrdPassword, 12);

    const hashedEmployeePassword = await bcrypt.hash(employeePassword, 12);

    await AppDataSource.transaction(async (manager) => {
      const userRepository = manager.getRepository(UserEntity);

      const employeeRepository = manager.getRepository(EmployeeEntity);

      const existingHrd = await userRepository.findOne({
        where: {
          employeeId: 'HRD001',
        },
      });

      if (!existingHrd) {
        const hrd = userRepository.create({
          employeeId: 'HRD001',
          email: 'hrd@worktrack.test',
          password: hashedHrdPassword,
          role: UserRole.HRD,
          isActive: true,
        });

        await userRepository.save(hrd);

        console.log('HRD account created');
      } else {
        if (existingHrd.role !== UserRole.HRD) {
          throw new Error('HRD001 has an unexpected role');
        }

        console.log('HRD account already exists');
      }

      const employees = [
        {
          employeeId: 'EMP001',
          email: 'budi@worktrack.test',
          fullName: 'Budi Santoso',
          department: 'IT',
          position: 'Software Engineer',
          phone: null,
        },
        {
          employeeId: 'EMP002',
          email: 'andi@worktrack.test',
          fullName: 'Andi Pratama',
          department: 'Finance',
          position: 'Finance Staff',
          phone: null,
        },
        {
          employeeId: 'EMP003',
          email: 'siti@worktrack.test',
          fullName: 'Siti Rahma',
          department: 'Marketing',
          position: 'Marketing Staff',
          phone: null,
        },
      ];

        for (const data of employees) {
        let user = await userRepository.findOne({
          where: {
            employeeId: data.employeeId,
          },
        });

       if (!user) {
          user = userRepository.create({
            employeeId: data.employeeId,
            email: data.email,
            password: hashedEmployeePassword,
            role: UserRole.EMPLOYEE,
            isActive: true,
          });

          user = await userRepository.save(user);

          console.log(`User ${data.employeeId} created`);
        } else {
          if (user.role !== UserRole.EMPLOYEE || user.email !== data.email) {
            throw new Error(`Conflicting user: ${data.employeeId}`);
          }

          console.log(`User ${data.employeeId} already exists`);
        }

       const existingEmployee = await employeeRepository.findOne({
          where: {
            userId: user.id,
          },
        });

        if (!existingEmployee) {
          const employee = employeeRepository.create({
            userId: user.id,
            fullName: data.fullName,
            department: data.department,
            position: data.position,
            phone: data.phone,
          });

          await employeeRepository.save(employee);

          console.log(`Employee ${data.fullName} created`);
        } else {
          console.log(`Employee ${data.fullName} already exists`);
        }
      }
    });

    console.log('Database seeding completed successfully');
  } catch (error) {
    console.error('Database seeding failed:', error);

    process.exitCode = 1;
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();

      console.log('Database connection closed');
    }
  }
}

void seed();
