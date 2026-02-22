import React, { useState } from 'react'
import { Home, BookOpen, Users, DollarSign, TrendingUp, Settings, Menu, X, Search, Bell, User, ChevronRight, Star, Clock, Calendar, Filter, Download, Plus, MoreVertical, GraduationCap, CreditCard, BarChart3, PieChart, Activity, Award, Target, Zap, Globe, Mail, Shield, Database, FileText, Video, Headphones, Code, Palette, Server, Cpu, Smartphone, Monitor, LayoutDashboard } from 'lucide-react'

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'courses', label: 'Курсы', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'students', label: 'Студенты', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'finance', label: 'Финансы', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'analytics', label: 'Аналитика', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'settings', label: 'Настройки', icon: <Settings className="w-5 h-5" /> },
  ]

  const statsCards = [
    {
      title: 'Доход за месяц',
      value: '₽ 245,600',
      change: '+12.5%',
      trend: 'up',
      color: 'teal',
      icon: <TrendingUp className="w-8 h-8 text-teal-600" />
    },
    {
      title: 'Новые студенты',
      value: '48',
      change: '+8',
      trend: 'up',
      color: 'violet',
      icon: <GraduationCap className="w-8 h-8 text-violet-600" />
    },
    {
      title: 'Активные курсы',
      value: '12',
      change: '+2',
      trend: 'up',
      color: 'violet',
      icon: <BookOpen className="w-8 h-8 text-violet-600" />
    },
    {
      title: 'Расходы',
      value: '₽ 89,200',
      change: '+5.2%',
      trend: 'down',
      color: 'red',
      icon: <CreditCard className="w-8 h-8 text-red-600" />
    }
  ]

  const recentTransactions = [
    { id: 1, student: 'Александр П.', course: 'React Pro', amount: '₽ 12,000', status: 'paid', date: '22.02.2026' },
    { id: 2, student: 'Мария К.', course: 'JavaScript Base', amount: '₽ 8,500', status: 'paid', date: '22.02.2026' },
    { id: 3, student: 'Дмитрий С.', course: 'Python Advanced', amount: '₽ 15,000', status: 'pending', date: '21.02.2026' },
    { id: 4, student: 'Елена В.', course: 'UI/UX Design', amount: '₽ 10,000', status: 'paid', date: '21.02.2026' },
  ]

  const chartData = [
    { month: 'Янв', income: 180000, expenses: 65000 },
    { month: 'Фев', income: 245600, expenses: 89200 },
    { month: 'Мар', income: 220000, expenses: 75000 },
    { month: 'Апр', income: 280000, expenses: 95000 },
    { month: 'Май', income: 310000, expenses: 88000 },
    { month: 'Июн', income: 295000, expenses: 92000 },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'text-teal-600 bg-teal-100'
      case 'pending':
        return 'text-warning-500 bg-warning-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'paid':
        return 'Оплачено'
      case 'pending':
        return 'Ожидает'
      default:
        return status
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 shadow-sm">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 gradient-violet-teal rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">e</span>
            </div>
            <div>
              <span className="text-gray-500 text-sm">edu</span>
              <span className="text-gray-900 font-bold text-lg">Core</span>
            </div>
          </div>

          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`sidebar-item w-full text-left ${
                  activeTab === item.id 
                    ? 'sidebar-item-active bg-violet-50 text-violet-600 border-r-2 border-violet-600' 
                    : 'sidebar-item-hover text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <ChevronRight className="ml-auto w-4 h-4" />
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 w-64 p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-violet-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">Администратор</div>
              <div className="text-xs text-gray-500">admin@eduCore.ru</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab === 'dashboard' && 'Dashboard'}
                {activeTab === 'courses' && 'Курсы'}
                {activeTab === 'students' && 'Студенты'}
                {activeTab === 'finance' && 'Финансы'}
                {activeTab === 'analytics' && 'Аналитика'}
                {activeTab === 'settings' && 'Настройки'}
              </h1>
              <p className="text-sm text-gray-500">
                {activeTab === 'dashboard' && 'Обзор образовательной платформы'}
                {activeTab === 'courses' && 'Управление курсами и программами'}
                {activeTab === 'students' && 'База данных студентов'}
                {activeTab === 'finance' && 'Обзор финансовой деятельности'}
                {activeTab === 'analytics' && 'Аналитика и отчеты'}
                {activeTab === 'settings' && 'Настройки системы'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Поиск..."
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
              </div>
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Создать
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8">
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statsCards.map((card, index) => (
                  <div key={index} className={`card border-l-4 ${
                    card.color === 'teal' ? 'border-l-teal-600' :
                    card.color === 'violet' ? 'border-l-violet-600' :
                    'border-l-red-600'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">{card.icon}</span>
                      <span className={`text-sm font-medium ${
                        card.trend === 'up' ? 'text-teal-600' : 'text-red-600'
                      }`}>
                        {card.change}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {card.value}
                    </div>
                    <div className="text-sm text-gray-500">
                      {card.title}
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Доходы vs Расходы</h3>
                  <div className="h-64 flex items-end justify-between gap-4">
                    {chartData.map((data, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full flex gap-1">
                          <div 
                            className="flex-1 bg-teal-600 rounded-t"
                            style={{ height: `${(data.income / 310000) * 200}px` }}
                            title={`Доход: ₽${data.income.toLocaleString()}`}
                          />
                          <div 
                            className="flex-1 bg-red-600 rounded-t"
                            style={{ height: `${(data.expenses / 310000) * 200}px` }}
                            title={`Расход: ₽${data.expenses.toLocaleString()}`}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{data.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-6 mt-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-teal-600 rounded"></div>
                      <span className="text-sm text-gray-600">Доход</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-600 rounded"></div>
                      <span className="text-sm text-gray-600">Расход</span>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Быстрая статистика</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Средний чек</span>
                      <span className="font-semibold text-gray-900">₽ 11,200</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Конверсия</span>
                      <span className="font-semibold text-teal-600">24.8%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">LTV</span>
                      <span className="font-semibold text-gray-900">₽ 45,600</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">ROI</span>
                      <span className="font-semibold text-violet-600">186%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Transactions */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Последние транзакции</h3>
                  <button className="text-violet-600 hover:text-violet-700 text-sm font-medium">
                    Все транзакции →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Студент</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Курс</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Сумма</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Статус</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Дата</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-900">{transaction.student}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{transaction.course}</td>
                          <td className="py-3 px-4 text-sm font-medium text-gray-900">{transaction.amount}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
                              {getStatusText(transaction.status)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500">{transaction.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Все курсы</h2>
                <div className="flex items-center gap-3">
                  <button className="btn-secondary flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Фильтр
                  </button>
                  <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Новый курс
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'React Pro', students: 124, rating: 4.8, price: '₽ 12,000', status: 'active', progress: 85, icon: <Code className="w-6 h-6 text-violet-600" /> },
                  { title: 'JavaScript Base', students: 89, rating: 4.6, price: '₽ 8,500', status: 'active', progress: 72, icon: <FileText className="w-6 h-6 text-violet-600" /> },
                  { title: 'Python Advanced', students: 67, rating: 4.9, price: '₽ 15,000', status: 'active', progress: 91, icon: <Server className="w-6 h-6 text-violet-600" /> },
                  { title: 'UI/UX Design', students: 45, rating: 4.7, price: '₽ 10,000', status: 'draft', progress: 45, icon: <Palette className="w-6 h-6 text-violet-600" /> },
                  { title: 'Node.js Backend', students: 78, rating: 4.5, price: '₽ 11,000', status: 'active', progress: 68, icon: <Database className="w-6 h-6 text-violet-600" /> },
                  { title: 'Vue.js 3', students: 34, rating: 4.4, price: '₽ 9,500', status: 'draft', progress: 30, icon: <Monitor className="w-6 h-6 text-violet-600" /> },
                ].map((course, index) => (
                  <div key={index} className="card">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center">
                        {course.icon}
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        course.status === 'active' 
                          ? 'bg-teal-100 text-teal-600' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {course.status === 'active' ? 'Активен' : 'Черновик'}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{course.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {course.students}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        {course.rating}
                      </div>
                    </div>
                    <div className="text-lg font-semibold text-gray-900 mb-4">{course.price}</div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Прогресс</span>
                        <span className="font-medium">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-violet-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Студенты</h2>
                <div className="flex items-center gap-3">
                  <button className="btn-secondary flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Экспорт
                  </button>
                  <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Добавить студента
                  </button>
                </div>
              </div>

              <div className="card">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Студент</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Email</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Курсы</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Прогресс</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Дата регистрации</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Статус</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: 'Александр Петров', email: 'alex@example.com', courses: 3, progress: 75, date: '15.01.2026', status: 'active', avatar: 'АП' },
                        { name: 'Мария Иванова', email: 'maria@example.com', courses: 2, progress: 60, date: '20.01.2026', status: 'active', avatar: 'МИ' },
                        { name: 'Дмитрий Сидоров', email: 'dmitry@example.com', courses: 4, progress: 90, date: '10.02.2026', status: 'active', avatar: 'ДС' },
                        { name: 'Елена Козлова', email: 'elena@example.com', courses: 1, progress: 30, date: '05.02.2026', status: 'inactive', avatar: 'ЕК' },
                        { name: 'Николай Новиков', email: 'nikolay@example.com', courses: 2, progress: 45, date: '12.02.2026', status: 'active', avatar: 'НН' },
                      ].map((student, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-violet-600">{student.avatar}</span>
                              </div>
                              <span className="text-sm font-medium text-gray-900">{student.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{student.email}</td>
                          <td className="py-3 px-4 text-sm text-gray-900">{student.courses}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-teal-600 h-2 rounded-full"
                                  style={{ width: `${student.progress}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-600">{student.progress}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500">{student.date}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                              student.status === 'active' 
                                ? 'bg-teal-100 text-teal-600' 
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              {student.status === 'active' ? 'Активен' : 'Неактивен'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <button className="text-gray-400 hover:text-gray-600">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'finance' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statsCards.map((card, index) => (
                  <div key={index} className={`card border-l-4 ${
                    card.color === 'teal' ? 'border-l-teal-600' :
                    card.color === 'violet' ? 'border-l-violet-600' :
                    'border-l-red-600'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">{card.icon}</span>
                      <span className={`text-sm font-medium ${
                        card.trend === 'up' ? 'text-teal-600' : 'text-red-600'
                      }`}>
                        {card.change}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {card.value}
                    </div>
                    <div className="text-sm text-gray-500">
                      {card.title}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Финансовый график</h3>
                  <div className="h-64 flex items-end justify-between gap-4">
                    {chartData.map((data, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full flex gap-1">
                          <div 
                            className="flex-1 bg-teal-600 rounded-t"
                            style={{ height: `${(data.income / 310000) * 200}px` }}
                          />
                          <div 
                            className="flex-1 bg-red-600 rounded-t"
                            style={{ height: `${(data.expenses / 310000) * 200}px` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{data.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Транзакции</h3>
                  <div className="space-y-4">
                    {recentTransactions.slice(0, 5).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                        <div>
                          <div className="font-medium text-gray-900">{transaction.student}</div>
                          <div className="text-sm text-gray-500">{transaction.course}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-gray-900">{transaction.amount}</div>
                          <div className="text-xs text-gray-500">{transaction.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Рост студентов</h3>
                  <div className="space-y-4">
                    {[
                      { month: 'Январь', students: 145, growth: '+12%' },
                      { month: 'Февраль', students: 167, growth: '+15%' },
                      { month: 'Март', students: 189, growth: '+13%' },
                      { month: 'Апрель', students: 223, growth: '+18%' },
                      { month: 'Май', students: 256, growth: '+15%' },
                      { month: 'Июнь', students: 298, growth: '+16%' },
                    ].map((data, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{data.month}</span>
                        <div className="flex items-center gap-4">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-violet-600 h-2 rounded-full"
                              style={{ width: `${(data.students / 298) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900 w-12">{data.students}</span>
                          <span className="text-sm font-medium text-teal-600">{data.growth}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Популярные курсы</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'React Pro', students: 124, percentage: 85 },
                      { name: 'JavaScript Base', students: 89, percentage: 72 },
                      { name: 'Python Advanced', students: 67, percentage: 91 },
                      { name: 'UI/UX Design', students: 45, percentage: 68 },
                      { name: 'Node.js Backend', students: 78, percentage: 77 },
                    ].map((course, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-900">{course.name}</span>
                          <span className="text-sm text-gray-500">{course.students} студентов</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-teal-600 h-2 rounded-full"
                            style={{ width: `${course.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Метрики платформы</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center">
                        <Award className="w-6 h-6 text-violet-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-violet-600 mb-2">89%</div>
                    <div className="text-sm text-gray-500">Удовлетворенность студентов</div>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                        <Star className="w-6 h-6 text-teal-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-teal-600 mb-2">4.7</div>
                    <div className="text-sm text-gray-500">Средний рейтинг курсов</div>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Target className="w-6 h-6 text-gray-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">92%</div>
                    <div className="text-sm text-gray-500">Завершение курсов</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-violet-600" />
                      Основные настройки
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Название платформы</label>
                        <input
                          type="text"
                          defaultValue="eduCore"
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email для уведомлений</label>
                        <input
                          type="email"
                          defaultValue="admin@eduCore.ru"
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Валюта</label>
                        <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent">
                          <option>Российский рубль (₽)</option>
                          <option>Доллар США ($)</option>
                          <option>Евро (€)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                      <Bell className="w-5 h-5 text-violet-600" />
                      Уведомления
                    </h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Email уведомления о новых студентах', enabled: true, icon: <Mail className="w-4 h-4" /> },
                        { label: 'Push уведомления', enabled: false, icon: <Smartphone className="w-4 h-4" /> },
                        { label: 'Еженедельные отчеты', enabled: true, icon: <Calendar className="w-4 h-4" /> },
                        { label: 'Уведомления о платежах', enabled: true, icon: <CreditCard className="w-4 h-4" /> },
                      ].map((setting, index) => (
                        <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="text-gray-400">{setting.icon}</div>
                            <span className="text-sm text-gray-700">{setting.label}</span>
                          </div>
                          <button
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              setting.enabled ? 'bg-violet-600' : 'bg-gray-200'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                setting.enabled ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                      <User className="w-5 h-5 text-violet-600" />
                      Профиль администратора
                    </h3>
                    <div className="text-center mb-6">
                      <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <User className="w-10 h-10 text-violet-600" />
                      </div>
                      <button className="text-sm text-violet-600 hover:text-violet-700 font-medium">
                        Изменить аватар
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Имя</label>
                        <input
                          type="text"
                          defaultValue="Администратор"
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="admin@eduCore.ru"
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-red-600" />
                      Опасная зона
                    </h3>
                    <div className="space-y-3">
                      <button className="w-full btn-secondary text-left flex items-center gap-3">
                        <Download className="w-4 h-4" />
                        Экспорт данных
                      </button>
                      <button className="w-full btn-secondary text-left text-red-600 border-red-600 hover:bg-red-50 flex items-center gap-3">
                        <Database className="w-4 h-4" />
                        Удалить аккаунт
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App