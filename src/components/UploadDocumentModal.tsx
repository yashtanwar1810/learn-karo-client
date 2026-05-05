import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload } from 'lucide-react';
import { Input } from './ui/input';

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (title: string, file: File) => Promise<void>;
}

export function UploadDocumentModal({ isOpen, onClose, onUpload }: UploadDocumentModalProps) {
  const [documentTitle, setDocumentTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file.type === 'application/pdf') {
      setSelectedFile(file);
      // Auto-fill document title from filename if empty
      if (!documentTitle) {
        const nameWithoutExtension = file.name.replace('.pdf', '');
        setDocumentTitle(nameWithoutExtension);
      }
    } else {
      alert('Please select a PDF file');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!documentTitle || !selectedFile) {
      setUploadError('Please provide a title and a PDF file.');
      return;
    }

    setUploadError(null);
    setIsSubmitting(true);

    try {
      await onUpload(documentTitle, selectedFile);
      handleClose();
    } catch (err) {
      console.error(err);
      setUploadError('Failed to upload document. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setDocumentTitle('');
    setSelectedFile(null);
    setIsDragging(false);
    setUploadError(null);
    setIsSubmitting(false);
    onClose();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              {/* Header */}
              <div className="px-8 pt-8 pb-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-gray-900 mb-1">Upload New Document</h2>
                    <p className="text-gray-500 text-sm">Add a PDF document to your library</p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-8 py-6">
                {/* Document Title */}
                <div className="mb-6">
                  <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wide">
                    Document Title
                  </label>
                  <Input
                    type="text"
                    value={documentTitle}
                    onChange={(e) => setDocumentTitle(e.target.value)}
                    placeholder="e.g. React JS Concept Guide"
                    className="w-full"
                  />
                </div>

                {/* PDF File Upload */}
                <div className="mb-6">
                  <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wide">
                    PDF File
                  </label>
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-8 transition-all cursor-pointer ${
                      isDragging
                        ? 'border-emerald-500 bg-emerald-50'
                        : selectedFile
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf"
                      onChange={handleFileInputChange}
                      className="hidden"
                    />
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all ${
                        selectedFile ? 'bg-emerald-100' : 'bg-gray-100'
                      }`}>
                        <Upload className={`w-8 h-8 ${selectedFile ? 'text-emerald-600' : 'text-gray-400'}`} />
                      </div>
                      {selectedFile ? (
                        <>
                          <div className="text-emerald-600 mb-1">
                            {selectedFile.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {formatFileSize(selectedFile.size)}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-gray-600 mb-1">
                            Click to upload or drag and drop
                          </div>
                          <div className="text-sm text-gray-500">
                            PDF up to 10MB
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {uploadError && (
                <div className="px-8 pb-4">
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {uploadError}
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="px-8 pb-8 flex gap-3">
                <button
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpload}
                  disabled={!documentTitle || !selectedFile || isSubmitting}
                  className={`flex-1 px-6 py-3 rounded-xl transition-all ${
                    documentTitle && selectedFile && !isSubmitting
                      ? 'bg-linear-to-r from-emerald-400 to-teal-500 text-white shadow-lg hover:shadow-xl'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
