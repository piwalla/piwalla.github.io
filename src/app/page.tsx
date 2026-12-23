import fs from 'node:fs';
import path from 'node:path';
import { getAllPosts } from '@/lib/posts';
import { HomeClient } from '@/components/HomeClient';

export default function HomePage() {
  const allPosts = getAllPosts();
  const latestPosts = allPosts.slice(0, 5);
  const videoPath = path.join(process.cwd(), 'public', 'videos', 'hero-india-1.mp4');
  const hasLocalVideo = fs.existsSync(videoPath);

  return (
    <HomeClient
      latestPosts={latestPosts}
      totalPosts={allPosts.length}
      hasLocalVideo={hasLocalVideo}
    />
  );
}
