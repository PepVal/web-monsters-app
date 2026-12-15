import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  UpdateDateColumn,
  type Relation,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

import { PetEvolutionRequirement } from './PetEvolutionRequirement.entity.js';
import { PetEvolutionStat } from './PetEvolutionStat.entity.js';
import { PetSpecies } from './PetSpecies.entity.js';
import { UserPet } from './UserPet.entity.js';

@Entity('pet_evolutions')
@Unique(['speciesId', 'stage'])
export class PetEvolution {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'stage', type: 'int' })
  stage: number;

  @Column({ name: 'name', type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'image', type: 'varchar', length: 500, nullable: true })
  image: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
  updatedAt: Date | null;

  // relations
  @Column({ name: 'species_id', type: 'uuid' })
  speciesId: string;

  @ManyToOne(() => PetSpecies, (species) => species.evolutions, {
    nullable: false,
  })
  @JoinColumn({ name: 'species_id' })
  species: Relation<PetSpecies>;

  @OneToMany(
    () => PetEvolutionRequirement,
    (requirement) => requirement.evolution,
  )
  requirements: Relation<PetEvolutionRequirement[]>;

  @OneToMany(() => PetEvolutionStat, (stat) => stat.evolution)
  stats: Relation<PetEvolutionStat[]>;

  @OneToMany(() => UserPet, (userPet) => userPet.evolution)
  userPets: Relation<UserPet[]>;
}
