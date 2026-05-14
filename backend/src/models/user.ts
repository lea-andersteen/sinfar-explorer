
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import { z } from "zod";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id_user!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;
}

export const userSchema = z.object({
  id_user: z.number().optional(),
  email: z.string().trim().pipe(z.email()),
  password: z.string().min(6),
});

export const userByIdSchema = z.object({
  id_user: z.coerce.number().min(1),
});

