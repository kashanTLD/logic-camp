import React, { useState } from "react";
import AdminLayout from "../AdminLayout";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  Target, 
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

// Analytics interfaces
interface MetricCard {
  title: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: React.ReactNode;
  color: string;
}

interface ChartData {
  label: string;
  value: number;
  color: string;
}

const Analytics: React.FC = () => {
  // State management
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  // Sample analytics data
  const keyMetrics: MetricCard[] = [
    {
      title: "Total Revenue",
      value: "$124,580",
      change: 12.5,
      changeType: 'increase',
      icon: <DollarSign size={24} />,
      color: 'bg-green-500/20 text-green-400'
    },
    {
      title: "Active Projects",
      value: 28,
      change: 8.2,
      changeType: 'increase',
      icon: <Target size={24} />,
      color: 'bg-blue-500/20 text-blue-400'
    },
    {
      title: "New Customers",
      value: 156,
      change: -3.1,
      changeType: 'decrease',
      icon: <Users size={24} />,
      color: 'bg-purple-500/20 text-purple-400'
    },
    {
      title: "Completion Rate",
      value: "94.2%",
      change: 5.7,
      changeType: 'increase',
      icon: <CheckCircle size={24} />,
      color: 'bg-yellow-500/20 text-yellow-400'
    }
  ];

  // Project status distribution
  const projectStatusData: ChartData[] = [
    { label: "Completed", value: 45, color: "bg-green-500" },
    { label: "In Progress", value: 28, color: "bg-blue-500" },
    { label: "Planning", value: 15, color: "bg-yellow-500" },
    { label: "On Hold", value: 8, color: "bg-red-500" },
    { label: "Cancelled", value: 4, color: "bg-gray-500" }
  ];

  // Revenue trend data (last 6 months)
  const revenueData = [
    { month: "May", revenue: 85000, projects: 22 },
    { month: "Jun", revenue: 92000, projects: 25 },
    { month: "Jul", revenue: 78000, projects: 20 },
    { month: "Aug", revenue: 105000, projects: 28 },
    { month: "Sep", revenue: 118000, projects: 32 },
    { month: "Oct", revenue: 124580, projects: 35 }
  ];

  // User activity data
  const userActivityData: ChartData[] = [
    { label: "Admin", value: 245, color: "bg-red-500" },
    { label: "Manager", value: 189, color: "bg-blue-500" },
    { label: "Tech", value: 156, color: "bg-green-500" },
    { label: "Sales", value: 134, color: "bg-purple-500" },
    { label: "Support", value: 98, color: "bg-yellow-500" }
  ];

  // Recent insights
  const insights = [
    {
      type: 'positive',
      title: 'Revenue Growth',
      description: 'Monthly revenue increased by 12.5% compared to last month',
      icon: <TrendingUp className="text-green-400" size={16} />
    },
    {
      type: 'warning',
      title: 'Customer Acquisition',
      description: 'New customer sign-ups decreased by 3.1% this month',
      icon: <AlertCircle className="text-yellow-400" size={16} />
    },
    {
      type: 'positive',
      title: 'Project Completion',
      description: 'Project completion rate improved to 94.2%',
      icon: <CheckCircle className="text-green-400" size={16} />
    },
    {
      type: 'neutral',
      title: 'Team Productivity',
      description: 'Average task completion time: 2.3 days',
      icon: <Clock className="text-blue-400" size={16} />
    }
  ];

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  // Get max value for chart scaling
  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
  const maxActivity = Math.max(...userActivityData.map(d => d.value));

  return (
    <AdminLayout
      title="Analytics Dashboard"
      subtitle="Business insights and performance metrics"
      userName="Admin"
      notificationCount={2}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="h-full flex flex-col space-y-6">
        {/* Period Selector */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Performance Overview</h2>
          <div className="flex gap-2">
            {(['7d', '30d', '90d', '1y'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedPeriod === period
                    ? 'bg-parrot text-black'
                    : 'bg-black/40 text-white/70 border border-gray/40 hover:text-white hover:bg-gray/20'
                }`}
              >
                {period === '7d' ? '7 Days' : period === '30d' ? '30 Days' : period === '90d' ? '90 Days' : '1 Year'}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {keyMetrics.map((metric, index) => (
            <div key={index} className="bg-black/40 border border-gray/40 rounded-lg p-6 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${metric.color}`}>
                  {metric.icon}
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  metric.changeType === 'increase' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {metric.changeType === 'increase' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {Math.abs(metric.change)}%
                </div>
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">{metric.title}</p>
                <p className="text-white font-bold text-2xl">{metric.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend Chart */}
          <div className="bg-black/40 border border-gray/40 rounded-lg p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="text-blue-400" size={24} />
              <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
            </div>
            <div className="space-y-4">
              {revenueData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-white/70 text-sm">{data.month}</div>
                  <div className="flex-1 bg-gray/20 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(data.revenue / maxRevenue) * 100}%` }}
                    ></div>
                  </div>
                  <div className="w-20 text-white/90 text-sm font-medium text-right">
                    ${(data.revenue / 1000).toFixed(0)}k
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Status Distribution */}
          <div className="bg-black/40 border border-gray/40 rounded-lg p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6">
              <PieChart className="text-green-400" size={24} />
              <h3 className="text-lg font-semibold text-white">Project Status</h3>
            </div>
            <div className="space-y-3">
              {projectStatusData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className={`w-4 h-4 rounded-full ${data.color}`}></div>
                  <div className="flex-1 text-white/90 text-sm">{data.label}</div>
                  <div className="text-white/70 text-sm">{data.value}</div>
                  <div className="w-16 bg-gray/20 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`${data.color} h-full rounded-full transition-all duration-500`}
                      style={{ width: `${(data.value / 100) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Activity and Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Activity Chart */}
          <div className="bg-black/40 border border-gray/40 rounded-lg p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-purple-400" size={24} />
              <h3 className="text-lg font-semibold text-white">User Activity</h3>
            </div>
            <div className="space-y-4">
              {userActivityData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-16 text-white/70 text-sm">{data.label}</div>
                  <div className="flex-1 bg-gray/20 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`${data.color} h-full rounded-full transition-all duration-500`}
                      style={{ width: `${(data.value / maxActivity) * 100}%` }}
                    ></div>
                  </div>
                  <div className="w-12 text-white/90 text-sm font-medium text-right">
                    {data.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insights Panel */}
          <div className="bg-black/40 border border-gray/40 rounded-lg p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-yellow-400" size={24} />
              <h3 className="text-lg font-semibold text-white">Key Insights</h3>
            </div>
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <div key={index} className="flex gap-3 p-3 bg-gray/10 rounded-lg">
                  <div className="shrink-0 mt-0.5">
                    {insight.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm mb-1">{insight.title}</h4>
                    <p className="text-white/70 text-xs">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 text-center backdrop-blur-md">
            <Calendar className="text-blue-400 mx-auto mb-2" size={20} />
            <p className="text-white/60 text-xs mb-1">Avg Project Duration</p>
            <p className="text-white font-semibold">45 days</p>
          </div>
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 text-center backdrop-blur-md">
            <Users className="text-green-400 mx-auto mb-2" size={20} />
            <p className="text-white/60 text-xs mb-1">Team Members</p>
            <p className="text-white font-semibold">24</p>
          </div>
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 text-center backdrop-blur-md">
            <Clock className="text-purple-400 mx-auto mb-2" size={20} />
            <p className="text-white/60 text-xs mb-1">Avg Response Time</p>
            <p className="text-white font-semibold">2.3 hrs</p>
          </div>
          <div className="bg-black/40 border border-gray/40 rounded-lg p-4 text-center backdrop-blur-md">
            <CheckCircle className="text-yellow-400 mx-auto mb-2" size={20} />
            <p className="text-white/60 text-xs mb-1">Customer Satisfaction</p>
            <p className="text-white font-semibold">4.8/5</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Analytics;
