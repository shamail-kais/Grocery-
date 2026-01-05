import React from 'react';
import { Heart, MessageCircle, Share2, Grid } from 'lucide-react';

// Mock data for the profile and posts
const profileData = {
    username: 'johndoe',
    name: 'John Doe',
    posts: 245,
    followers: 56700,
    following: 890,
    avatar: 'placeholder-avatar.jpg'
};

const mockPosts = [
    { id: 1, likes: 10, comments: 2, imageUrl: 'placeholder-1.jpg' },
    { id: 2, likes: 10, comments: 2, imageUrl: 'placeholder-2.jpg' },
    { id: 3, likes: 10, comments: 2, imageUrl: 'placeholder-3.jpg' },
    { id: 4, likes: 10, comments: 2, imageUrl: 'placeholder-4.jpg' },
    { id: 5, likes: 10, comments: 2, imageUrl: 'placeholder-5.jpg' },
    { id: 6, likes: 10, comments: 2, imageUrl: 'placeholder-6.jpg' },
];

const ProfileContent = () => {
    
    // Sub-component for a single profile statistic
    const StatItem = ({ count, label }) => (
        <div className="text-center">
            <div className="text-xl font-bold">{count}</div>
            <div className="text-sm text-gray-500">{label}</div>
        </div>
    );
    
    // Sub-component for a single Post Card
    const PostCard = ({ post }) => (
        <div className="group relative aspect-square bg-gray-200 cursor-pointer overflow-hidden">
            {/* Placeholder for the image */}
            <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500">
                {/* <img src={post.imageUrl} alt={`Post ${post.id}`} className="object-cover w-full h-full" /> */}
                Post Image
            </div>
            
            {/* Overlay for hover interaction */}
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex space-x-6 text-white text-lg font-bold">
                    <span className="flex items-center"><Heart className="w-5 h-5 mr-1 fill-white" /> {post.likes}</span>
                    <span className="flex items-center"><MessageCircle className="w-5 h-5 mr-1 fill-white" /> {post.comments}</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto py-4">
            
            {/* Profile Header */}
            <header className="flex items-center space-x-12 border-b border-gray-200 pb-10 mb-8">
                
                {/* Avatar */}
                <div className="w-32 h-32 rounded-full bg-gray-300 overflow-hidden shrink-0">
                    {/* <img src={profileData.avatar} alt="Profile Avatar" className="object-cover w-full h-full" /> */}
                </div>
                
                {/* Stats and Actions */}
                <div className="flex flex-col space-y-4">
                    <div className="flex items-center space-x-6">
                        <h2 className="text-2xl font-light">{profileData.username}</h2>
                        <button className="bg-blue-500 text-white text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-blue-600 transition-colors">
                            Edit Profile
                        </button>
                    </div>

                    <div className="flex space-x-10">
                        <StatItem count={profileData.posts} label="posts" />
                        <StatItem count={(profileData.followers / 1000).toFixed(1) + 'K'} label="followers" />
                        <StatItem count={profileData.following} label="following" />
                    </div>

                    <div className="text-sm">
                        <p className="font-semibold">{profileData.name}</p>
                        <p className="text-gray-600">Travel Agency Owner | React Developer | Global Visas & Ticketing</p>
                    </div>
                </div>
            </header>
            
            {/* Post Feed Navigation/Tabs */}
            <div className="flex justify-center border-t border-gray-200 pt-3">
                <button className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-black border-t border-black -mt-3 pt-3 px-6">
                    <Grid className="w-4 h-4" />
                    <span>Posts</span>
                </button>
                {/* Add other tabs here (e.g., Saved, Tagged) */}
            </div>

            {/* Post Feed Gallery */}
            <div className="grid grid-cols-3 gap-1 mt-6">
                {mockPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>

        </div>
    );
};

export default ProfileContent;