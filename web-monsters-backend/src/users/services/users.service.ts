import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../entities/User.entity.js';
import { ResponseClient } from 'src/common/utils/ResponseClient.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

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
