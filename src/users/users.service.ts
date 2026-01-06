import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  EntityManager,
  EntityRepository,
  RequiredEntityData,
} from '@mikro-orm/postgresql';
import { User } from './entities/user.entity';
import { InjectRepository } from '@mikro-orm/nestjs';
import * as bcrypt from 'bcrypt';
import { ChangeUserPreferredNotificationChannelDto } from './dto/change-user-preferred-channel.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: EntityRepository<User>,
    private em: EntityManager,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existing = await this.userRepo.findOne({
      phoneNumber: createUserDto.phoneNumber,
    });
    if (existing) {
      throw new BadRequestException('User Already Exists');
    }

    const hashedPassword: string = await bcrypt.hash(
      createUserDto.password,
      10,
    );

    const user = this.userRepo.create({
      phoneNumber: createUserDto.phoneNumber,
      fullName: createUserDto.fullName,
      password: hashedPassword,
    } as RequiredEntityData<User>);

    this.em.persist(user);
    await this.em.flush();

    return user;
  }

  async findAll(): Promise<User[]> {
    const users = await this.userRepo.findAll();
    return users;
  }

  async getUserByPhone(phone: string): Promise<User> {
    const user = await this.userRepo.findOne({ phoneNumber: phone });
    if (!user) {
      throw new NotFoundException('User Not Found!');
    }
    return user;
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepo.findOne({ uid: id });
    if (!user) {
      throw new NotFoundException('User not found!');
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.userRepo.findOne({ uid: id });
    if (!user) throw new NotFoundException('User Not Found!');

    this.userRepo.assign(user, updateUserDto);

    this.em.persist(user);
    await this.em.flush();
    return user;
  }

  async remove(id: number) {
    const deleteCount = await this.userRepo.nativeDelete({ uid: id });
    if (!deleteCount) throw new NotFoundException('User Not Found');

    return { message: 'User removed successfully' };
  }

  async changeNotificationChannel(
    dto: ChangeUserPreferredNotificationChannelDto,
    userId: number,
  ) {
    const user = await this.userRepo.findOne({ uid: userId });
    if (!user) throw new NotFoundException('User Not Found');

    user.preferredChannel = dto.channel;

    await this.em.flush();

    return {
      message: 'changed the user preferred channel!',
      channel: user.preferredChannel,
    };
  }
}
