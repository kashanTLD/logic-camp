import React, { useEffect, useState } from 'react';
import StatCard from './StatCard';

interface StatOverview {
  total: number;
  active: number;
}

interface OverviewData {
  users: StatOverview;
  customers: StatOverview;
  projects: StatOverview;
  tasks: StatOverview & { completed: number };
}

const Stats: React.FC = () => {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/admin/dashboard/overview');
        const data = await response.json();

        if (data.success) {
          setOverview(data.data.overview);
        } else {
          setError('Failed to load dashboard data');
        }
      } catch (err) {
        console.error(err);
        setError('An error occurred while fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  if (loading) return <div className="text-white font-Poppins">Loading...</div>;
  if (error) return <div className="text-red-500 font-Poppins">{error}</div>;
  if (!overview) return <div className="text-white font-Poppins">No data available</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Users"
        total={overview.users.total}
        active={overview.users.active}
        color="text-aqua"
      />
      <StatCard
        title="Customers"
        total={overview.customers.total}
        active={overview.customers.active}
        color="text-purple"
      />
      <StatCard
        title="Projects"
        total={overview.projects.total}
        active={overview.projects.active}
        color="text-aqua"
      />
      <StatCard
        title="Tasks"
        total={overview.tasks.total}
        active={overview.tasks.completed}
        color="text-purple"
      />
    </div>
  );
};

export default Stats;
