import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, MessageSquare, Send, Sparkles, BookOpen, Lightbulb, CreditCard } from 'lucide-react';

interface DocumentViewerProps {
  document: {
    id: string;
    title: string;
    size: string;
    flashcards: number;
    quizzes: number;
    uploadedTime: string;
    fileUrl?: string;
  };
  onBack: () => void;
}

type TabType = 'content' | 'chat' | 'ai-actions' | 'flashcards' | 'quizzes';

export function DocumentViewer({ document, onBack }: DocumentViewerProps) {
  const [activeTab, setActiveTab] = useState<TabType>('content');
  const [chatMessage, setChatMessage] = useState('');
  const [conceptInput, setConceptInput] = useState('');

  const tabs = [
    { id: 'content' as TabType, label: 'Content' },
    { id: 'chat' as TabType, label: 'Chat' },
    { id: 'ai-actions' as TabType, label: 'AI Actions' },
    { id: 'flashcards' as TabType, label: 'Flashcards' },
    { id: 'quizzes' as TabType, label: 'Quizzes' }
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Documents</span>
        </button>

        <h1 className="text-gray-900 mb-4">{document.title}</h1>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-gray-200 -mb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 relative transition-colors ${
                activeTab === tab.id
                  ? 'text-emerald-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"
                  transition={{ duration: 0.2 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-8 overflow-auto">
        {activeTab === 'content' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl mx-auto"
          >
            {/* Document Viewer Header */}
            <div className="bg-white rounded-t-2xl px-6 py-4 flex items-center justify-between border border-gray-200">
              <h3 className="text-gray-700">Document Viewer</h3>
              <a
                href="#"
                className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition-colors text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in new tab</span>
              </a>
            </div>

            <div className="bg-gray-800 rounded-b-2xl border border-t-0 border-gray-200 overflow-hidden">
              <div className="bg-gray-700 px-4 py-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-white text-sm">
                <div className="flex items-center gap-4 truncate">
                  <div className="rounded-xl bg-gray-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gray-300">
                    PDF
                  </div>
                  <span className="text-gray-300 text-xs truncate max-w-[18rem]">
                    {document.title}.pdf
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={document.fileUrl ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-emerald-500 px-3 py-1 text-xs text-white hover:bg-emerald-400 transition-colors"
                  >
                    Open in new tab
                  </a>
                </div>
              </div>

              <div className="bg-gray-600 min-h-[600px]">
                {document.fileUrl ? (
                  <object
                    data={document.fileUrl}
                    type="application/pdf"
                    className="h-[75vh] w-full"
                    aria-label="PDF document viewer"
                  >
                    <div className="flex h-[75vh] items-center justify-center bg-white text-center p-8">
                      <div>
                        <p className="text-lg font-semibold text-gray-900 mb-2">Unable to load the PDF preview.</p>
                        <p className="text-sm text-gray-500">You can download it instead.</p>
                        <a
                          href={document.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex rounded-full bg-emerald-500 px-4 py-2 text-white hover:bg-emerald-600 transition-colors"
                        >
                          Download PDF
                        </a>
                      </div>
                    </div>
                  </object>
                ) : (
                  <div className="flex h-[75vh] items-center justify-center bg-white text-center p-8">
                    <div>
                      <p className="text-lg font-semibold text-gray-900 mb-2">No PDF available for this document.</p>
                      <p className="text-sm text-gray-500">Try uploading a PDF or select another document.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'chat' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto h-full flex flex-col"
          >
            {/* Chat Area */}
            <div className="flex-1 bg-white rounded-2xl shadow-lg p-8 mb-6 flex flex-col justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-gray-900 mb-2">Start a conversation</h3>
                <p className="text-gray-500">Ask me anything about the document!</p>
              </div>
            </div>

            {/* Chat Input */}
            <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Ask a follow-up question..."
                className="flex-1 px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-gray-400"
              />
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-xl transition-all">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === 'ai-actions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            {/* AI Assistant Header */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-linear-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900">AI Assistant</h3>
                  <p className="text-xs text-gray-500">Powered by advanced AI</p>
                </div>
              </div>
            </div>

            {/* Generate Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-gray-900">Generate Summary</h4>
                    <p className="text-sm text-gray-500">Get a concise summary of the entire document.</p>
                  </div>
                </div>
                <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-all text-sm">
                  Summarise
                </button>
              </div>
            </div>

            {/* Explain a Concept */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h4 className="text-gray-900">Explain a Concept</h4>
                  <p className="text-sm text-gray-500">Enter a topic or concept from the document to get a detailed explanation.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={conceptInput}
                  onChange={(e) => setConceptInput(e.target.value)}
                  placeholder="e.g., React Hooks"
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-gray-400"
                />
                <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl transition-all">
                  Explain
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'flashcards' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-gray-900 mb-2">No Flashcards Yet</h3>
              <p className="text-gray-500 mb-6">
                Generate flashcards from your document to start learning and<br />reinforce your knowledge
              </p>
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl transition-all flex items-center gap-2 mx-auto shadow-lg">
                <Sparkles className="w-5 h-5" />
                <span>Generate Flashcards</span>
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === 'quizzes' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-gray-900 mb-2">Quizzes</h3>
              <p className="text-gray-500 mb-4">
                {document.quizzes > 0
                  ? `${document.quizzes} quiz${document.quizzes !== 1 ? 'zes' : ''} available for this document`
                  : 'No quizzes generated yet'}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}