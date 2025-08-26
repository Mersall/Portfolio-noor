'use client';

import { useEffect } from 'react';
import { incrementViewCount } from '@/lib/store/projects-view';

export function ViewTracker({ projectId }: { projectId: string }) {
  useEffect(() => {
    // Increment view count when component mounts
    incrementViewCount(projectId);
  }, [projectId]);
  
  return null;
}