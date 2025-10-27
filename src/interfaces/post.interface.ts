export interface Post {
  id: string;
  userProfileId: string;
  userProfileName: string;
  imageUrl: string;
  caption: string;
  createdAt: Date;
  likes: string[];
  likeCount: number;
  timeAgo: string;
}

export interface PostRequest {
  id?: string;
  userProfileId: string;
  imageUrl: string;
  caption: string;
}

export interface LikePostRequest {
  id: string;
  userProfileId: string;
}


