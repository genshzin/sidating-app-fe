// import type { Post, PostRequest } from "@/interfaces/post.interface";
// import { v4 as uuidv4 } from "uuid";

// const posts: Post[] = [
//   {
//     id: uuidv4(),
//     userId: "user1",
//     imageUrl: "https://i.pinimg.com/1200x/fe/94/d7/fe94d73b7735f1c05d96bd5399020ea9.jpg",
//     caption: "cepat ASAP, ayo naik gunung. #hiking #sunset #nature.",
//     createdAt: new Date("2024-01-15T18:30:00Z"),
//     likes: ["user2", "user3", "user4"],
//   },
//   {
//     id: uuidv4(),
//     userId: "user2",
//     imageUrl: "https://images.unsplash.com/photo-1507626099732-d1c1ec7ab747?w=5000h=5000fit=crop",
//     caption: "ngidam ngidam apple pie!",
//     createdAt: new Date("2024-01-14T09:15:00Z"),
//     likes: ["user1", "user5"],
//   },
//   {
//     id: uuidv4(),
//     userId: "user3",
//     imageUrl: "https://images.unsplash.com/photo-1524942192379-b2874a5d7d7a?w=5000h=5000fit=crop",
//     caption: "Delicious homemade pasta for dinner tonight! Cooking is such a therapeutic activity. Recipe in my bio!",
//     createdAt: new Date("2024-01-13T19:45:00Z"),
//     likes: ["user1", "user2", "user4", "user6"],
//   },
// ];

// export class PostService {
//   private static instance: PostService;

//   public static getInstance(): PostService {
//     if (!PostService.instance) {
//       PostService.instance = new PostService();
//     }
//     return PostService.instance;
//   }

//   createPost(post: PostRequest): Post {
//     const newPost: Post = {
//       ...post,
//       id: uuidv4(),
//       createdAt: new Date(),
//       likes: [],
//     };
//     posts.push(newPost);
//     return newPost;
//   }

//   getAllPosts(): Post[] {
//     return posts;
//   }

//   getPost(id: string): Post | undefined {
//     return posts.find(post => post.id === id);
//   }

//   deletePost(id: string): boolean {
//     const index = posts.findIndex(post => post.id === id);
//     if (index !== -1) {
//       posts.splice(index, 1);
//       return true;
//     }
//     return false;
//   }

//   updatePost(id: string, updatedPost: Partial<PostRequest>): Post | undefined {
//     const post = this.getPost(id);
//     if (post) {
//       Object.assign(post, updatedPost);
//       return post;
//     }
//     return undefined;
//   }

//   likePost(id: string, userId: string): boolean {
//     const post = this.getPost(id);
//     if (post && !post.likes.includes(userId)) {
//       post.likes.push(userId);
//       return true;
//     }
//     return false;
//   }

//   filter(user: string, sort: string): Post[] {
//     return posts.filter(post => post.userId === user).sort((a, b) => {
//       return sort === "asc"
//         ? a.createdAt.getTime() - b.createdAt.getTime()
//         : b.createdAt.getTime() - a.createdAt.getTime();
//     });
//   }

//   sortPosts(sort: string): Post[] {
//     return [...posts].sort((a, b) =>
//       sort === "asc"
//         ? a.createdAt.getTime() - b.createdAt.getTime()
//         : b.createdAt.getTime() - a.createdAt.getTime()
//     );
//   }
// }

// export const postService = PostService.getInstance();
