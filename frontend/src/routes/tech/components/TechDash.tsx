import React, { useState } from "react";
import TechLayout from "../TechLayout";
import TaskBoard from "../../../common/TaskBoard";
import TaskDetailModal from "../../../common/TaskDetailModal";

// Mock data for tech dashboard - in real app this would come from API
const mockTechStats = [
  { label: "Total Projects", value: "15" },
  { label: "Total Projects", value: "8" }, // Active projects
  { label: "completed projects", value: "7" },
  { label: "active tasks", value: "24" },
  { label: "completed tasks", value: "156" },
];



// Task interface (matching TaskBoard)
interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  project_id: string;
  project_name: string;
  goal_id?: string;
  goal_name?: string;
  assigned_to: string;
  assigned_to_name: string;
  estimated_hours: number;
  actual_hours: number;
  due_date: Date;
  created_at: Date;
  updated_at: Date;
  comments: TaskComment[];
}

interface TaskComment {
  _id: string;
  author: string;
  author_name: string;
  message: string;
  timestamp: Date;
}

const TechDash: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  // Handle task click
  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  // Handle task update
  const handleTaskUpdate = (updatedTask: Task) => {
    // In real app, this would update the task via API
    console.log('Task updated:', updatedTask);
  };

  // Handle task status change via drag and drop
  const handleTaskStatusChange = (taskId: string, newStatus: string) => {
    // In real app, this would update the task status via API
    console.log('Task status changed:', { taskId, newStatus });
  };

  // Handle task delete
  const handleTaskDelete = (taskId: string) => {
    // In real app, this would delete the task via API
    console.log('Task deleted:', taskId);
  };

  // Handle modal close
  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  return (
    <TechLayout
      title="Tech Manager Dashboard"
      subtitle="Welcome back, Tech Manager"
      userName="Tech Manager"
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      {/* Stat Cards - Matching the image layout */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {mockTechStats.map((stat, index) => (
          <div
            key={index}
            className="bg-black/60 border-2 border-cream/20 rounded-xl p-6 text-center hover:border-cream/60 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-cream mb-2">{stat.value}</h2>
            <p className="text-sm text-cream/80 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Task Board Section */}
      <div className="mb-8">
        <TaskBoard 
          onTaskClick={handleTaskClick}
          onTaskStatusChange={handleTaskStatusChange}
          userRole="manager"
        />
      </div>

      {/* Task Detail Modal */}
      <TaskDetailModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onTaskUpdate={handleTaskUpdate}
        onTaskDelete={handleTaskDelete}
        userRole="manager"
      />
    </TechLayout>
  );
};

export default TechDash;