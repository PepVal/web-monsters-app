import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';

import { PetAbility } from '../../battles/entities/PetAbility.entity.js';
import { ProgressionEvent } from '../../progression/entities/ProgressionEvent.entity.js';
import { User } from '../../users/entities/User.entity.js';
import { PetEvolution } from './PetEvolution.entity.js';
import { PetSpecies } from './PetSpecies.entity.js';
import { PetStat } from './PetStat.entity.js';

@Entity('user_pets')
export class UserPet {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'name', type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'level', type: 'int', default: 1 })
  level: number;

  @Column({ name: 'total_xp', type: 'bigint', default: 0 })
  totalXp: string;

  @Column({ name: 'status', type: 'varchar', length: 30, default: 'active' })
  status: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date | null;

  // relations
  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @ManyToOne(() => User, (user) => user.pets, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @Column({ name: 'species_id', type: 'uuid' })
  speciesId: string;

  @ManyToOne(() => PetSpecies, (species) => species.userPets, {
    nullable: false,
  })
  @JoinColumn({ name: 'species_id' })
  species: Relation<PetSpecies>;

  @Column({ name: 'evolution_id', type: 'uuid' })
  evolutionId: string;

  @ManyToOne(() => PetEvolution, (evolution) => evolution.userPets, {
    nullable: false,
  })
  @JoinColumn({ name: 'evolution_id' })
  evolution: Relation<PetEvolution>;

  @OneToMany(() => PetStat, (stat) => stat.pet)
  stats: Relation<PetStat[]>;

  @OneToMany(() => ProgressionEvent, (event) => event.pet)
  progressionEvents: Relation<ProgressionEvent[]>;

  @OneToMany(() => PetAbility, (petAbility) => petAbility.pet)
  abilities: Relation<PetAbility[]>;
}
