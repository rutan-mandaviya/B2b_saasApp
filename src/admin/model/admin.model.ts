import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
  Index,
} from 'sequelize-typescript';
import { Reseller } from '../../reseller/model/reseller.model';
import { Customer } from '../../customer/model/customer.model';
import { Role } from '../interfaces/role.enum';

@Table({
  tableName: 'admins',
  timestamps: true,
  paranoid: true, // Enabling Soft Delete (Best for Audit trails)
})
export class Admin extends Model {
  @Index({ name: 'uuid-index', unique: true }) // Indexing for faster lookups
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    unique: true,
  })
  declare uuid: string;
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @Index({ name: 'email-index', unique: true }) // Indexing for faster login lookups
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  })
  declare email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare password: string;

  @Column({
    type: DataType.ENUM(...Object.values(Role)),
    allowNull: false,
    defaultValue: Role.SUPER_ADMIN,
  })
  declare role: Role;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  declare isActive: boolean;

  // --- Auth Tokens ---
  @Column({
    type: DataType.TEXT, // Using TEXT because tokens can be long
    allowNull: true,
  })
  declare refreshToken: string | null;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare resetToken: string | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare resetTokenExpiry: Date | null;

  // --- Associations (The Hierarchy) ---

  // One Admin can manage multiple Resellers
  @HasMany(() => Reseller)
  declare resellers: Reseller[];

  // One Admin can directly manage multiple Customers
  @HasMany(() => Customer)
  declare customers: Customer[];
}
