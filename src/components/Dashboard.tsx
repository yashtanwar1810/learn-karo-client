import { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  User,
  LogOut,
  Bell,
  Clock,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Plus,
  Search,
  ChevronRight,
  Sparkles,
  Target,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Documents } from './Documents';
import { useAuth } from '../context/AuthContext';

interface DashboardProps {
  onLogout: () => void;
}

type MenuItem = 'dashboard' | 'documents' | 'flashcards' | 'profile';

interface Activity {
  id: number;
  title: string;
  date: string;
  time: string;
  type: 'document' | 'flashcard' | 'quiz';
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('dashboard');
  const { user } = useAuth();

  const activities: Activity[] = [
    {
      id: 1,
      title: 'React Concepts Detailed',
      date: '23/11/2025',
      time: '21:41:15',
      type: 'document'
    },
    {
      id: 2,
      title: 'A Comprehensive CSS Guide to Styling the Modern Web',
      date: '23/11/2025',
      time: '21:39:51',
      type: 'document'
    },
    {
      id: 3,
      title: 'A Comprehensive Guide to JavaScript Core Concepts and Modern Development',
      date: '23/11/2025',
      time: '21:39:36',
      type: 'quiz'
    },
    {
      id: 4,
      title: 'Ultimate HTML Guide',
      date: '23/11/2025',
      time: '21:36:21',
      type: 'flashcard'
    }
  ];

  // Mock data for charts
  const chartData = [
    { value: 20 },
    { value: 35 },
    { value: 25 },
    { value: 45 },
    { value: 35 },
    { value: 55 },
    { value: 50 },
  ];

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'document':
        return <FileText className="w-4 h-4" />;
      case 'flashcard':
        return <CreditCard className="w-4 h-4" />;
      case 'quiz':
        return <BookOpen className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'document':
        return 'bg-blue-100 text-blue-600';
      case 'flashcard':
        return 'bg-pink-100 text-pink-600';
      case 'quiz':
        return 'bg-emerald-100 text-emerald-600';
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
        className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-xl"
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900">AI Learning</span>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveMenu('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'dashboard'
              ? 'bg-linear-to-r from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-200'
              : 'text-gray-700 hover:bg-gray-100'
              }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveMenu('documents')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'documents'
              ? 'bg-linear-to-r from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-200'
              : 'text-gray-700 hover:bg-gray-100'
              }`}
          >
            <FileText className="w-5 h-5" />
            <span>Documents</span>
          </button>

          <button
            onClick={() => setActiveMenu('flashcards')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'flashcards'
              ? 'bg-linear-to-r from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-200'
              : 'text-gray-700 hover:bg-gray-100'
              }`}
          >
            <CreditCard className="w-5 h-5" />
            <span>Flashcards</span>
          </button>

          <button
            onClick={() => setActiveMenu('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'profile'
              ? 'bg-linear-to-r from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-200'
              : 'text-gray-700 hover:bg-gray-100'
              }`}
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </button>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between shadow-sm"
        >
          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents, flashcards, quizzes..."
                className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full" />
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-gray-900">{user?.name ?? 'User'}</div>
                <div className="text-xs text-gray-500">{user?.email ?? 'you@example.com'}</div>
              </div>
              <div className="w-10 h-10 bg-linear-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white">{user?.name?.[0] ?? 'U'}</span>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Dashboard Content */}
        <main className="flex-1 p-8 overflow-auto">
          {activeMenu === 'documents' ? (
            <Documents />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {/* Welcome Banner */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-linear-to-br from-emerald-400 via-teal-400 to-emerald-500 rounded-3xl p-8 mb-8 shadow-2xl shadow-emerald-200 relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-6 h-6 text-white" />
                    <span className="text-white/90">Welcome back, {user?.name ?? 'Learner'}!</span>
                  </div>
                  <h1 className="text-white mb-2">Continue Your Learning Journey</h1>
                  <p className="text-white/90 mb-6 max-w-xl">
                    You're making great progress! Keep up the momentum and achieve your learning goals.
                  </p>
                  <div className="flex gap-3">
                    <button className="bg-white text-emerald-600 px-6 py-2.5 rounded-xl hover:shadow-lg transition-all flex items-center gap-2 group">
                      <Plus className="w-5 h-5" />
                      <span>Create New</span>
                    </button>
                    <button className="bg-white/20 backdrop-blur text-white px-6 py-2.5 rounded-xl hover:bg-white/30 transition-all flex items-center gap-2 border border-white/30">
                      <Target className="w-5 h-5" />
                      <span>My Goals</span>
                    </button>
                  </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl" />
              </motion.div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Total Documents */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-blue-100 to-blue-200 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">TOTAL DOCUMENTS</div>
                        <div className="text-4xl text-gray-900 mb-2">4</div>
                        <div className="flex items-center gap-1 text-green-600 text-sm">
                          <TrendingUp className="w-4 h-4" />
                          <span>+12% this week</span>
                        </div>
                      </div>
                      <div className="w-14 h-14 bg-linear-to-br from-blue-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <FileText className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    {/* Mini Chart */}
                    <div className="h-16 -mx-2 mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fill="url(#colorBlue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>

                {/* Total Flashcards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-pink-100 to-pink-200 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">TOTAL FLASHCARDS</div>
                        <div className="text-4xl text-gray-900 mb-2">50</div>
                        <div className="flex items-center gap-1 text-green-600 text-sm">
                          <TrendingUp className="w-4 h-4" />
                          <span>+25% this week</span>
                        </div>
                      </div>
                      <div className="w-14 h-14 bg-linear-to-br from-pink-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <CreditCard className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    {/* Mini Chart */}
                    <div className="h-16 -mx-2 mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorPink" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="value" stroke="#ec4899" strokeWidth={2} fill="url(#colorPink)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>

                {/* Total Quizzes */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-emerald-100 to-emerald-200 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">TOTAL QUIZZES</div>
                        <div className="text-4xl text-gray-900 mb-2">4</div>
                        <div className="flex items-center gap-1 text-green-600 text-sm">
                          <TrendingUp className="w-4 h-4" />
                          <span>+8% this week</span>
                        </div>
                      </div>
                      <div className="w-14 h-14 bg-linear-to-br from-emerald-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <BookOpen className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    {/* Mini Chart */}
                    <div className="h-16 -mx-2 mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorEmerald" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fill="url(#colorEmerald)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-emerald-500" />
                      <h2 className="text-gray-900">Recent Activity</h2>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 transition-colors text-sm flex items-center gap-1">
                      View All
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {activities.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all group cursor-pointer border border-transparent hover:border-gray-200"
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getActivityColor(activity.type)}`}>
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-gray-900 truncate group-hover:text-emerald-600 transition-colors">
                            {activity.title}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                            <Clock className="w-3.5 h-3.5" />
                            {activity.date} at {activity.time}
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Quick Stats & Achievements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="space-y-6"
                >
                  {/* Learning Streak */}
                  <div className="bg-linear-to-br from-amber-400 to-orange-500 rounded-2xl p-6 shadow-lg text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                    <div className="relative z-10">
                      <Award className="w-8 h-8 mb-3" />
                      <div className="text-sm mb-1 text-white/90">Learning Streak</div>
                      <div className="text-3xl mb-1">7 Days</div>
                      <div className="text-sm text-white/80">Keep it up! 🔥</div>
                    </div>
                  </div>

                  {/* Study Time */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Clock className="w-5 h-5 text-purple-500" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Study Time</div>
                        <div className="text-2xl text-gray-900">12.5h</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">This week</div>
                    <div className="mt-3 bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div className="bg-linear-to-r from-purple-400 to-purple-500 h-full rounded-full" style={{ width: '75%' }} />
                    </div>
                    <div className="text-xs text-gray-500 mt-2">75% of your weekly goal</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}