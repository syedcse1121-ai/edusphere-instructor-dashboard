import React, { useState } from 'react';
import { ClipboardList, HelpCircle, GraduationCap, Users } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import StatsCard from '../components/dashboard/StatsCard';
import ActionButtons from '../components/dashboard/ActionButtons';
import ChartSection from '../components/dashboard/ChartSection';
import AssignmentTable from '../components/tables/AssignmentTable';
import QuizTable from '../components/tables/QuizTable';
import CreateAssignmentModal from '../components/modals/CreateAssignmentModal';
import CreateQuizModal from '../components/modals/CreateQuizModal';

const Dashboard = () => {
  const { dashboardData, globalSearch } = useDashboard();
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);

  const filteredAssignments = dashboardData.assignments.filter(item => {
    const searchVal = globalSearch.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchVal) ||
      item.course.toLowerCase().includes(searchVal)
    );
  });

  const filteredQuizzes = dashboardData.quizzes.filter(item => {
    const searchVal = globalSearch.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchVal) ||
      item.course.toLowerCase().includes(searchVal)
    );
  });

  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in text-slate-800 dark:text-slate-100">
      <div className="relative">
        <div className="absolute top-[-24px] left-[-24px] w-80 h-36 rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none dark:hidden" />
        <div className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Instructor Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            Overview of your classes, course progress, and grading activities.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 w-full">
        <StatsCard
          icon={ClipboardList}
          title="Total Assignments"
          number={dashboardData.assignments.length}
          theme="blue"
        />
        <StatsCard
          icon={HelpCircle}
          title="Total Quizzes"
          number={dashboardData.quizzes.length}
          theme="purple"
        />
        <StatsCard
          icon={GraduationCap}
          title="Active Classes"
          number={dashboardData.classes.length}
          theme="green"
        />
        <StatsCard
          icon={Users}
          title="Total Students"
          number={dashboardData.students}
          theme="amber"
        />
      </div>

      <ActionButtons
        onCreateAssignment={() => setIsAssignmentModalOpen(true)}
        onCreateQuiz={() => setIsQuizModalOpen(true)}
      />

      <ChartSection />

      <div className="premium-panel p-5 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recent Assignments</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Overview of assignment statuses and submissions</p>
        </div>
        <AssignmentTable data={filteredAssignments} itemsPerPage={5} />
      </div>

      <div className="premium-panel p-5 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recent Quizzes</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Track quiz attempts and active questionnaires</p>
        </div>
        <QuizTable data={filteredQuizzes} itemsPerPage={5} />
      </div>

      <CreateAssignmentModal
        isOpen={isAssignmentModalOpen}
        onClose={() => setIsAssignmentModalOpen(false)}
      />
      <CreateQuizModal
        isOpen={isQuizModalOpen}
        onClose={() => setIsQuizModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
