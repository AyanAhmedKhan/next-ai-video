import mongoose from 'mongoose';
import { model, models, Schema } from 'mongoose';

export const VideoDimensions = {
    width: 1080,
    height: 1920
} as const // Define the dimensions of the video 

export interface IVideo {
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
    userId?: mongoose.Types.ObjectId; // Reference to the user who uploaded the video
    createdAt?: Date;
    updatedAt?: Date;
    controls?: boolean; // Whether to show controls on the video player
    transformation?: {
        height: number;
        width: number;
        quality?: number;
    };
} // Interface for the video model what is interface , interface is a way to define the structure of an object in TypeScript

const videoSchema = new Schema<IVideo>(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        videoUrl: { type: String, required: true },
        thumbnailUrl: { type: String, required: true },
        userId: { type: mongoose.Types.ObjectId, ref: 'User' }, // Reference to the User model
        controls: { type: Boolean, default: true }, // Whether to show controls on the video player
        transformation: {
            height: { type: Number, default: VideoDimensions.height },
            width: { type: Number, default: VideoDimensions.width },
            quality: { type: Number, min:1,max:100 }, // Default quality
        }
    },
    {
        timestamps: true // Automatically manage createdAt and updatedAt fields
    }
)

const Video = models?.Video || model<IVideo>('Video', videoSchema); // If the model already exists, use it; otherwise, create a new one

export default Video;
