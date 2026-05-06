import { Post } from './posts.model';
import { CreatePostDto } from './dto/create-post.dto';
export declare class PostsService {
    private postRepository;
    constructor(postRepository: typeof Post);
    createPost(dto: CreatePostDto & {
        image?: string;
    }): Promise<Post>;
    getAllPosts(): Promise<Post[]>;
    getPostById(id: number): Promise<Post>;
    updatePost(id: number, dto: CreatePostDto & {
        image?: string;
    }): Promise<Post>;
    deletePost(id: number): Promise<void>;
}
