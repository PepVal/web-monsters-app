import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

import { Auth } from '../../auth/decorators/auth.decorator.js';
import { PetsService } from '../services/pets.service.js';

@Auth()
@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  // Admin
  @Get()
  findAll() {
    return this.petsService.findAll();
  }

  // User
  @Get('/me')
  findMyPets() {
    return this.petsService.findMyPets();
  }

  @Post()
  create() {
    return this.petsService.create();
  }

  @Put()
  update() {
    return this.petsService.create();
  }

  @Delete()
  remove() {
    return this.petsService.remove();
  }
}
