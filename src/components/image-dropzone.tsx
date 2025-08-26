'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ImageDropzoneProps {
  onDrop: (files: File[]) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  multiple?: boolean;
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export function ImageDropzone({
  onDrop,
  accept = {
    'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']
  },
  maxSize = 10 * 1024 * 1024, // 10MB
  multiple = false,
  children,
  className,
  disabled = false
}: ImageDropzoneProps) {
  const [rejectedFiles, setRejectedFiles] = useState<string[]>([]);
  
  const handleDrop = useCallback((acceptedFiles: File[], fileRejections: any[]) => {
    setRejectedFiles([]);
    
    if (fileRejections.length > 0) {
      const errors = fileRejections.map(rejection => {
        const error = rejection.errors[0];
        if (error.code === 'file-too-large') {
          return `${rejection.file.name}: File is larger than ${Math.round(maxSize / 1024 / 1024)}MB`;
        }
        if (error.code === 'file-invalid-type') {
          return `${rejection.file.name}: Invalid file type`;
        }
        return `${rejection.file.name}: ${error.message}`;
      });
      setRejectedFiles(errors);
    }
    
    if (acceptedFiles.length > 0) {
      onDrop(acceptedFiles);
    }
  }, [onDrop, maxSize]);

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject
  } = useDropzone({
    onDrop: handleDrop,
    accept,
    maxSize,
    multiple,
    disabled
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={cn(
          "relative rounded-lg border-2 border-dashed transition-colors cursor-pointer",
          "hover:border-primary/50 hover:bg-primary/5",
          isDragActive && "border-primary bg-primary/10",
          isDragAccept && "border-green-500 bg-green-500/10",
          isDragReject && "border-destructive bg-destructive/10",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <input {...getInputProps()} />
        
        {children || (
          <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
            <div className="rounded-full bg-primary/10 p-3">
              {isDragActive ? (
                <ImageIcon className="h-8 w-8 text-primary animate-pulse" />
              ) : (
                <UploadCloud className="h-8 w-8 text-primary" />
              )}
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium">
                {isDragActive
                  ? "Drop the files here..."
                  : multiple
                  ? "Drag & drop images here, or click to select"
                  : "Drag & drop an image here, or click to select"}
              </p>
              <p className="text-xs text-muted-foreground">
                Max file size: {Math.round(maxSize / 1024 / 1024)}MB
              </p>
            </div>
          </div>
        )}
      </div>
      
      {rejectedFiles.length > 0 && (
        <div className="mt-2 space-y-1">
          {rejectedFiles.map((error, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-destructive">
              <X className="h-3 w-3" />
              <span>{error}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}