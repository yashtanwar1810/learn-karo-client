import { motion } from 'motion/react';
import { FileText, Upload, Clock, CreditCard, BookOpen } from 'lucide-react';
import { useState, useEffect } from 'react';
import { UploadDocumentModal } from './UploadDocumentModal';
import { DocumentViewer } from './DocumentViewer';
import { fetchDocuments, uploadDocument } from '../api/documents';

interface Document {
  id: string;
  title: string;
  size: string;
  flashcards: number;
  quizzes: number;
  uploadedTime: string;
  originalName?: string;
  path?: string;
  fileUrl?: string;
}

interface ApiDocument {
  _id: string;
  title: string;
  size: number;
  createdAt: string;
  originalName: string;
  path: string;
  fileUrl: string;
}

export function Documents() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const formatUploadedTime = (createdAt: string) => {
    const createdDate = new Date(createdAt);
    const diffMinutes = Math.round((Date.now() - createdDate.getTime()) / 60000);

    if (diffMinutes < 1) return 'Uploaded just now';
    if (diffMinutes < 60) return `Uploaded ${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;
    if (diffMinutes < 1440) {
      const hours = Math.round(diffMinutes / 60);
      return `Uploaded ${hours} hour${hours === 1 ? '' : 's'} ago`;
    }
    const days = Math.round(diffMinutes / 1440);
    return `Uploaded ${days} day${days === 1 ? '' : 's'} ago`;
  };

  useEffect(() => {
    const loadDocuments = async () => {
      setLoading(true);
      setError(null);

      try {
        const docs = await fetchDocuments();
        setDocuments(
          docs.map((item: ApiDocument) => ({
            id: item._id,
            title: item.title,
            size: `${(item.size / 1024).toFixed(1)} KB`,
            flashcards: 0,
            quizzes: 0,
            uploadedTime: formatUploadedTime(item.createdAt),
            originalName: item.originalName,
            path: item.path,
            fileUrl: item.fileUrl,
          })),
        );
      } catch (err) {
        console.error(err);
        setError('Unable to load documents at the moment.');
      } finally {
        setLoading(false);
      }
    };

    loadDocuments();
  }, []);

  const handleDocumentClick = (doc: Document) => {
    setSelectedDocument(doc);
  };

  const handleUpload = () => {
    setIsUploadModalOpen(true);
  };

  const handleUploadDocument = async (title: string, file: File) => {
    try {
      const response = await uploadDocument(title, file);
      const newDocument: Document = {
        id: response._id,
        title: response.title,
        size: `${(response.size / 1024).toFixed(1)} KB`,
        flashcards: 0,
        quizzes: 0,
        uploadedTime: 'Uploaded just now',
        originalName: response.originalName,
        path: response.path,
      };

      setDocuments((prev) => [newDocument, ...prev]);
      setIsUploadModalOpen(false);
    } catch (err) {
      console.error(err);
      throw err;
    }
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
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                >
                  <div className="h-14 w-14 rounded-2xl bg-gray-100 animate-pulse mb-4" />
                  <div className="h-5 w-3/4 rounded-md bg-gray-100 animate-pulse mb-3" />
                  <div className="h-4 w-1/2 rounded-md bg-gray-100 animate-pulse mb-6" />
                  <div className="space-y-2">
                    <div className="h-4 w-3/4 rounded-md bg-gray-100 animate-pulse" />
                    <div className="h-4 w-1/2 rounded-md bg-gray-100 animate-pulse" />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-red-100 bg-red-50 p-8 text-center text-red-700">
              {error}
            </div>
          ) : documents.length > 0 ? (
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
                  <div className="w-14 h-14 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                    <FileText className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors min-h-12">
                    {doc.title}
                  </h3>

                  <div className="text-sm text-gray-500 mb-4">{doc.size}</div>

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

                  <div className="flex items-center gap-1.5 text-xs text-gray-400 pt-4 border-t border-gray-100">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{doc.uploadedTime}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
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