'use client';

import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { UploadCloud } from 'lucide-react';

interface UploadProgressProps {
  uploads: {
    type: 'cover' | 'additional';
    progress: number;
    fileName?: string;
    fileIndex?: number;
  }[];
}

export function UploadProgress({ uploads }: UploadProgressProps) {
  if (uploads.length === 0) return null;

  return (
    <Card className="fixed bottom-4 right-4 z-50 w-80 p-4 shadow-lg">
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <UploadCloud className="h-4 w-4 animate-pulse" />
          Uploading Images...
        </div>
        {uploads.map((upload, index) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>
                {upload.type === 'cover' ? 'Cover Image' : `Additional Image ${(upload.fileIndex ?? 0) + 1}`}
              </span>
              <span>{upload.progress}%</span>
            </div>
            <Progress value={upload.progress} className="h-2" />
          </div>
        ))}
      </div>
    </Card>
  );
}