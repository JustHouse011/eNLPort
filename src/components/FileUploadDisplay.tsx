import React from 'react';
import { Trash2, CheckCircle, AlertCircle } from 'lucide-react';

export interface FileWithStatus {
  file: File;
  status?: 'uploading' | 'completed' | 'error';
  progress?: number;
}

interface FileUploadDisplayProps {
  files: File[];
  onRemove: (index: number) => void;
  status?: 'uploading' | 'completed' | 'error';
  progress?: number;
}

export const FileUploadDisplay: React.FC<FileUploadDisplayProps> = ({
  files,
  onRemove,
  status = 'completed',
  progress = 100,
}) => {
  if (files.length === 0) return null;

  return (
    <div className="mt-4 space-y-3">
      {files.map((file, index) => (
        <div key={`${file.name}-${index}`} className="rounded-[13px] border border-[#E5E7EB] bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-1 items-start gap-3">
              {/* File Icon */}
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-100">
                {file.type.includes('pdf') ? (
                  <span className="text-xs font-bold text-red-600">PDF</span>
                ) : file.type.includes('image') ? (
                  <svg className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75-3.54c-.3-.38-.77-.61-1.3-.61-.98 0-1.81.84-1.81 1.81 0 .53.23 1 .61 1.33L6.5 12l3.54 4.29c.37.39.9.61 1.45.61 1.1 0 2-1.01 2-2.15.01-.73-.37-1.37-.95-1.71z" />
                  </svg>
                ) : file.type.includes('word') || file.type.includes('document') ? (
                  <span className="text-xs font-bold text-blue-600">DOC</span>
                ) : (
                  <span className="text-xs font-bold text-slate-600">FILE</span>
                )}
              </div>

              {/* File Info */}
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">{file.name}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {(file.size / 1024).toFixed(2)} KB
                </p>

                {/* Status and Progress */}
                <div className="mt-2 flex items-center gap-2">
                  {status === 'uploading' && (
                    <>
                      <div className="h-1.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-blue-500 transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 whitespace-nowrap">{progress}%</span>
                    </>
                  )}
                  {status === 'completed' && (
                    <div className="flex items-center gap-1 text-xs text-emerald-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Completed</span>
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-4 w-4" />
                      <span>Failed to upload</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Delete Button */}
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="flex h-10 w-10 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600 transition"
              title="Remove file"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
