import React, {useCallback, useState} from 'react'
import {useDropzone} from 'react-dropzone'
import { formatSize } from '~/lib/utils';

interface FileUploaderProps {
    onFileSelect?: (file: File|null) => void;
}

const FileUploader = ( { onFileSelect } : FileUploaderProps ) => {

    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0] || null; 
        setSelectedFile(file);
        onFileSelect?.(file);

    }, [onFileSelect]);
  const {getRootProps, getInputProps, isDragActive , acceptedFiles} = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxSize: 20 * 1024 * 1024, 
  });
  const file = acceptedFiles[0] || null;

  const handleRemoveFile = () => {
    setSelectedFile(null);
    onFileSelect?.(null);
  };

  return (
    <div className='w-full gradient-border'>
        <div {...getRootProps()}>
      <input {...getInputProps()} />
      <div className="space-y-4 cursor-pointer">
        <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-gray-100">
            <img src="/icons/info.svg" alt="" className='size-20'/>
        </div>

        {selectedFile ? (
            <div className="flex items-center justify-center space-x-2">
                <img src="/images/pdf.png" alt="PDF" className="w-8 h-8" />
                <p className="text-center text-green-600 font-medium">
                    {selectedFile.name} ({formatSize(selectedFile.size)})
                </p>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFile();
                    }}
                    className="text-red-500 hover:text-red-700 font-bold text-xl"
                >
                    X
                </button>
            </div>
        ) : (
            <div className="">
                <p>Drag 'n' drop some files here, or click to select files <span>PDF </span></p>
            </div>
        )}


      </div>
    </div>
    </div>
  )
}

export default FileUploader