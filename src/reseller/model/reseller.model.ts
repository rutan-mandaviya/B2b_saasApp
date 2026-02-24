import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
  BelongsTo,
  ForeignKey,
  Index,
} from 'sequelize-typescript';
import { Customer } from '../../customer/model/customer.model';
import { Admin } from '../../admin/model/admin.model';

@Table({ tableName: 'resellers', timestamps: true, paranoid: true })
export class Reseller extends Model {
  @Index
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    unique: true,
  })
  declare uuid: string;

  @Column({ allowNull: false })
  declare name: string;

  // Added Email for Login & Searching
  @Index({ name: 'reseller-email-index', unique: true })
  @Column({
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  })
  declare email: string;

  // Added Password for Authentication
  @Column({ allowNull: false })
  declare password: string;

  // --- Auth Tokens ---
  @Column({
    type: DataType.TEXT,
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

  @Column({ type: DataType.FLOAT, defaultValue: 0 })
  declare commissionPercentage: number;

  @Column({
    type: DataType.ENUM('ACTIVE', 'SUSPENDED'),
    defaultValue: 'ACTIVE',
  })
  declare status: string;

  @ForeignKey(() => Admin)
  @Column({ type: DataType.INTEGER })
  declare adminId: number;

  // --- Associations ---

  @HasMany(() => Customer)
  declare customers: Customer[];

  @BelongsTo(() => Admin)
  declare admin: Admin;
}
