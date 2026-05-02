import { motion } from 'motion/react';
import { FileText, Upload, Clock, CreditCard, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { UploadDocumentModal } from './UploadDocumentModal';
import { DocumentViewer } from './DocumentViewer';

interface Document {
  id: number;
  title: string;
  size: string;
  flashcards: number;
  quizzes: number;
  uploadedTime: string;
}

export function Documents() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 1,
      title: 'React Concepts Detailed',
      size: '8.8 KB',
      flashcards: 1,
      quizzes: 0,
      uploadedTime: 'Uploaded 4 minutes ago'
    },
    {
      id: 2,
      title: 'A Comprehensive Guide to JavaScript Core Concepts and Modern Development',
      size: '128.9 KB',
      flashcards: 17,
      quizzes: 0,
      uploadedTime: 'Uploaded a day ago'
    },
    {
      id: 3,
      title: 'A Comprehensive CSS Guide to Styling the Modern Web',
      size: '106.9 KB',
      flashcards: 1,
      quizzes: 0,
      uploadedTime: 'Uploaded a day ago'
    },
    {
      id: 4,
      title: 'Ultimate HTML Guide',
      size: '183.1 KB',
      flashcards: 1,
      quizzes: 1,
      uploadedTime: 'Uploaded a day ago'
    }
  ]);

  const handleDocumentClick = (doc: Document) => {
    setSelectedDocument(doc);
  };

  const handleUpload = () => {
    setIsUploadModalOpen(true);
  };

  const handleUploadDocument = (title: string, file: File) => {
    // Create new document
    const newDocument: Document = {
      id: documents.length + 1,
      title: title,
      size: (file.size / 1024).toFixed(1) + ' KB',
      flashcards: 0,
      quizzes: 0,
      uploadedTime: 'Uploaded just now'
    };

    setDocuments([newDocument, ...documents]);
    console.log('Uploaded document:', title, file);
  };

  return (
    <>
      {selectedDocument ? (
        <DocumentViewer
          document={selectedDocument}
          onBack={() => setSelectedDocument(null)}
        />
      ) : (
        <div className="flex-1 p-8 overflow-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-start justify-between mb-8"
          >
            <div>
              <h1 className="text-gray-900 mb-2">My Documents</h1>
              <p className="text-gray-500">Manage and organize your learning materials</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUpload}
              className="bg-linear-to-r from-emerald-400 to-teal-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Document</span>
            </motion.button>
          </motion.div>

          {/* Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {documents.map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                onClick={() => handleDocumentClick(doc)}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 cursor-pointer group"
              >
                {/* Document Icon */}
                <div className="w-14 h-14 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                  <FileText className="w-7 h-7 text-white" />
                </div>

                {/* Document Title */}
                <h3 className="text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors min-h-12">
                  {doc.title}
                </h3>

                {/* File Size */}
                <div className="text-sm text-gray-500 mb-4">{doc.size}</div>

                {/* Flashcards and Quizzes */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-purple-600">
                    <CreditCard className="w-4 h-4" />
                    <span className="text-sm">{doc.flashcards} Flashcard{doc.flashcards !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-600">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-sm">{doc.quizzes} Quiz{doc.quizzes !== 1 ? 'zes' : ''}</span>
                  </div>
                </div>

                {/* Upload Time */}
                <div className="flex items-center gap-1.5 text-xs text-gray-400 pt-4 border-t border-gray-100">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{doc.uploadedTime}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State (if no documents) */}
          {documents.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <FileText className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-gray-900 mb-2">No documents yet</h2>
              <p className="text-gray-500 mb-6 text-center max-w-md">
                Upload your first document to start generating flashcards and quizzes
              </p>
              <button
                onClick={handleUpload}
                className="bg-linear-to-r from-emerald-400 to-teal-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <Upload className="w-5 h-5" />
                <span>Upload Document</span>
              </button>
            </motion.div>
          )}
        </div>
      )}
      <UploadDocumentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUploadDocument}
      />
    </>
  );
}