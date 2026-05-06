import { User } from './users.model';
import { CreateUserDto } from './dto/create-user.dto';
import { RolesService } from 'src/roles/roles.service';
import { AddRoleDto } from './dto/add-role.dto';
import { BanUserDto } from './dto/ban-user.dto';
import { Post } from 'src/posts/posts.model';
export declare class UsersService {
    private userRepository;
    private postRepository;
    private rolesService;
    constructor(userRepository: typeof User, postRepository: typeof Post, rolesService: RolesService);
    createUser(dto: CreateUserDto): Promise<User>;
    getAllUsers(): Promise<User[]>;
    getUserByEmail(email: string): Promise<User | null>;
    addRole(dto: AddRoleDto): Promise<AddRoleDto>;
    banUser(dto: BanUserDto): Promise<BanUserDto>;
    getUserById(id: number): Promise<User>;
    getUserPosts(userId: number): Promise<Post[]>;
}
