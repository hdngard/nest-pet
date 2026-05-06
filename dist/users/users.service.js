"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const users_model_1 = require("./users.model");
const sequelize_1 = require("@nestjs/sequelize");
const roles_service_1 = require("../roles/roles.service");
const posts_model_1 = require("../posts/posts.model");
let UsersService = class UsersService {
    userRepository;
    postRepository;
    rolesService;
    constructor(userRepository, postRepository, rolesService) {
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.rolesService = rolesService;
    }
    async createUser(dto) {
        const user = await this.userRepository.create(dto);
        const role = await this.rolesService.getRoleByValue('ADMIN');
        if (role) {
            await user.$set('roles', [role.id]);
            user.roles = [role];
        }
        return user;
    }
    async getAllUsers() {
        const users = await this.userRepository.findAll({ include: { all: true } });
        return users;
    }
    async getUserByEmail(email) {
        const user = await this.userRepository.findOne({
            where: { email },
            include: { all: true },
        });
        return user;
    }
    async addRole(dto) {
        const user = await this.userRepository.findByPk(dto.userId);
        const role = await this.rolesService.getRoleByValue(dto.value);
        if (role && user) {
            await user.$add('roles', role.id);
            return dto;
        }
        throw new common_1.HttpException('User or role not found', common_1.HttpStatus.NOT_FOUND);
    }
    async banUser(dto) {
        const user = await this.userRepository.findByPk(dto.userId);
        if (user) {
            user.banned = true;
            user.banReason = dto.banReason;
            await user.save();
            return dto;
        }
        throw new common_1.HttpException('User or role not found', common_1.HttpStatus.NOT_FOUND);
    }
    async getUserById(id) {
        const user = await this.userRepository.findByPk(id, {
            include: { all: true },
        });
        if (!user) {
            throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
        }
        return user;
    }
    async getUserPosts(userId) {
        const user = await this.userRepository.findByPk(userId);
        if (!user) {
            throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
        }
        const posts = await this.postRepository.findAll({
            where: { userId },
            include: { all: true },
            order: [['id', 'DESC']],
        });
        return posts;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(users_model_1.User)),
    __param(1, (0, sequelize_1.InjectModel)(posts_model_1.Post)),
    __metadata("design:paramtypes", [Object, Object, roles_service_1.RolesService])
], UsersService);
//# sourceMappingURL=users.service.js.map