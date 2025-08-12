import Image from "next/image";
import { IVideo } from "../models/video";

async function getVideos(): Promise<IVideo[]> {
  const res = await fetch("/api/video", { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  // If backend returns an object instead of array when empty
  if (!Array.isArray(data)) return [];
  return data;
}

export default async function Home() {
  const videos = await getVideos();

  return (
    <div className="font-sans min-h-screen bg-background text-foreground p-8 sm:p-20">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold mb-2">Welcome to Video Gallery</h1>
        <p className="text-lg text-gray-500">Browse the latest uploads from our community</p>
      </header>
      <main>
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
