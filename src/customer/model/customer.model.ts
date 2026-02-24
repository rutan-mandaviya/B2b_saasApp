import {
  Table,
  Column,
  Model,
  DataType,
  BelongsTo,
  ForeignKey,
  Index,
} from 'sequelize-typescript';
import { Reseller } from '../../reseller/model/reseller.model';
import { Admin } from '../../admin/model/admin.model';

@Table({ tableName: 'customers', timestamps: true, paranoid: true })
export class Customer extends Model {
  @Index // Search fast karne ke liye
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    unique: true,
  })
  declare uuid: string;

  @Column({ allowNull: false })
  declare name: string;

  @Column({ allowNull: false, unique: true, validate: { isEmail: true } })
  declare email: string;

  @Column({
    type: DataType.ENUM('BASIC', 'PREMIUM'),
    defaultValue: 'BASIC',
  })
  declare planType: string;

  @Column({
    type: DataType.ENUM('ACTIVE', 'SUSPENDED'),
    defaultValue: 'ACTIVE',
  })
  declare status: string;

  // --- Foreign Keys ---

  // Agar Reseller ne banaya toh ye ID bhari jayegi
  @ForeignKey(() => Reseller)
  @Column({ type: DataType.INTEGER, allowNull: true })
  declare resellerId: number;

  // Agar Admin ne directly banaya (Ya super admin ne)
  @ForeignKey(() => Admin)
  @Column({ type: DataType.INTEGER, allowNull: true })
  declare adminId: number;

  // --- Associations ---

  @BelongsTo(() => Reseller)
  declare reseller: Reseller;

  @BelongsTo(() => Admin)
  declare admin: Admin;
}
