import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { PetEvolution } from './PetEvolution.entity.js';
import { UserPet } from './UserPet.entity.js';

@Entity('pet_species')
export class PetSpecies {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'name', type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'image', type: 'varchar', length: 500, nullable: true })
  image: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @OneToMany(() => PetEvolution, (evolution) => evolution.species)
  evolutions: PetEvolution[];

  @OneToMany(() => UserPet, (userPet) => userPet.species)
  userPets: UserPet[];
}
