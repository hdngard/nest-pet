import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { Post as PostModel } from './posts.model';
import { FilesService } from 'src/files/files.service';
export declare class PostsController {
    private postsService;
    private filesService;
    constructor(postsService: PostsService, filesService: FilesService);
    create(postDto: CreatePostDto, image?: any): Promise<PostModel>;
    getAll(): Promise<PostModel[]>;
    getById(id: number): Promise<PostModel>;
    update(id: number, postDto: CreatePostDto, image?: any): Promise<PostModel>;
    delete(id: number): Promise<void>;
}
