"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { IVideo } from "../../models/video";
import FileUpload from "../components/FileUpload";
import { useSession } from "next-auth/react";

export default function Home() {
  const [videos, setVideos] = useState<IVideo[]>([]);
  const { data: session } = useSession();

  const fetchVideos = async () => {
    const res = await fetch("/api/video");
    const data = await res.json();
    if (Array.isArray(data)) setVideos(data);
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="font-sans min-h-screen bg-background text-foreground p-8 sm:p-20">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold mb-2">Welcome to Video Gallery</h1>
        <p className="text-lg text-gray-500">Browse the latest uploads from our community</p>
      </header>
      <main>
        {session && (
          <div className="mb-8 flex flex-col items-center">
            <FileUpload
              fileType="video"
              onSuccess={() => {
                fetchVideos();
              }}
            />
            <span className="text-sm text-gray-500 mt-2">Upload a new video (logged-in users only)</span>
          </div>
        )}
        {videos.length === 0 ? (
          <div className="text-center text-gray-400 text-xl mt-20">No videos found. Be the first to upload!</div>
        ) : (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {videos.map((video) => (
              <div key={video.videoUrl} className="bg-white dark:bg-[#181818] rounded-lg shadow p-4 flex flex-col items-center">
                <Image
                  src={video.thumbnailUrl}
                  alt={video.title}
                  width={320}
                  height={180}
                  className="rounded mb-2 object-cover w-full h-[180px]"
                />
                <h2 className="text-xl font-semibold mb-1 w-full text-left">{video.title}</h2>
                <p className="text-gray-500 text-sm mb-2 w-full text-left">{video.description}</p>
                <video
                  src={video.videoUrl}
                  controls={video.controls ?? true}
                  className="w-full rounded"
                  poster={video.thumbnailUrl}
                  height={180}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
