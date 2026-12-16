import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { User } from '../entities/User.entity.js';
import {
  PostgresError,
  ResponseClient,
} from 'src/common/utils/ResponseClient.js';
import { UserBootstrapDto } from '../dtos/user.dto.js';
import { ClerkClient } from 'src/auth/providers/clerk-client.js';
import { Role } from 'src/auth/entities/Role.entity.js';
import { AuthRolesEnum } from 'src/auth/constants/Roles.js';
import { UserRole } from 'src/auth/entities/UserRole.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly dataSource: DataSource,
    private readonly clerkClient: ClerkClient,
  ) {}

  async bootstrapUser(clerkId: string, data: UserBootstrapDto) {
    // check if the user exists on clerk
    const clerkUser = await this.clerkClient.getUserInfo(clerkId);
    if (!clerkUser) {
      return ResponseClient.failed(
        'User not found try to login or sign up again',
        HttpStatus.NOT_FOUND,
      );
    }
    // check if the user exists on own DB
    const transaction = this.dataSource.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    try {
      // create user on own DB (upsert to avoid duplicates)
      const savedUser = await transaction.manager.upsert(
        User,
        {
          clerkId,
          timezone: data.timezone,
          firstName: clerkUser.firstName ?? undefined,
          lastName: clerkUser.lastName ?? undefined,
          email: clerkUser.emailAddresses[0].emailAddress,
          avatar: clerkUser.imageUrl ?? undefined,
          banned: clerkUser.banned ?? false,
        },
        {
          conflictPaths: ['clerkId'],
          skipUpdateIfNoValuesChanged: true,
        },
      );
      // save default roles to the user
      const defaultRole = await transaction.manager.findOne(Role, {
        where: { code: AuthRolesEnum.PLAYER },
      });
      if (!defaultRole) {
        throw new Error('Default role not found');
      }
      await transaction.manager.upsert(
        UserRole,
        {
          userId: savedUser.identifiers[0].id,
          roleId: defaultRole.id,
        },
        {
          conflictPaths: ['userId', 'roleId'],
          skipUpdateIfNoValuesChanged: true,
        },
      );
      // save default pet
      // ...
      // complete onboarding
      await this.clerkClient.completeOnboarding(clerkId);
      // commit transaction
      await transaction.commitTransaction();
    } catch (error) {
      console.error(error);
      await transaction.rollbackTransaction();
      return ResponseClient.customFailed(
        error as PostgresError,
        HttpStatus.BAD_REQUEST,
      );
    } finally {
      await transaction.release();
    }
    return ResponseClient.success('Successfully created user');
  }

  async findOwnUserByClerkId(clerkId: string) {
    const user = await this.userRepository.findOne({
      where: { clerkId },
      relations: { userRoles: { role: true } },
    });
    if (!user) return null;
    const userRoles = user.userRoles.map((userRole) => userRole.role.code);
    return { id: user.id, roles: userRoles };
  }

  async findMe(clerkId: string, userId: number) {
    const user = await this.userRepository.findOne({
      where: { clerkId, id: userId },
      relations: { userRoles: { role: true } },
    });
    if (!user) {
      return ResponseClient.failed('User not found', HttpStatus.NOT_FOUND);
    }
    return ResponseClient.success(user);
  }
}
