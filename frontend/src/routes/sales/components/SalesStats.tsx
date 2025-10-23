import React from 'react';
import SalesLayout from '../SalesLayout';

const SalesStats: React.FC = () => {
  return (
    <SalesLayout 
      title="Sales Agent Dashboard"
      subtitle="Performance Statistics and Analytics"
    >
      {/* Stats Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-cream/90 text-center">Stats</h2>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
        {/* Row 1: Interest Statistics */}
        <div className="bg-black/40 border border-gray/40 rounded-2xl p-8 backdrop-blur-md text-center">
          <h3 className="text-cream text-4xl font-bold mb-2">90%</h3>
          <p className="text-cream/70 text-lg">interested</p>
        </div>
        
        <div className="bg-black/40 border border-gray/40 rounded-2xl p-8 backdrop-blur-md text-center">
          <h3 className="text-cream text-4xl font-bold mb-2">90%</h3>
          <p className="text-cream/70 text-lg">interested</p>
        </div>
        
        <div className="bg-black/40 border border-gray/40 rounded-2xl p-8 backdrop-blur-md text-center">
          <h3 className="text-cream text-4xl font-bold mb-2">25%</h3>
          <p className="text-cream/70 text-lg">not interested</p>
        </div>

        {/* Row 2: Business Statistics */}
        <div className="bg-black/40 border border-gray/40 rounded-2xl p-8 backdrop-blur-md text-center col-start-1">
          <h3 className="text-cream text-4xl font-bold mb-2">200</h3>
          <p className="text-cream/70 text-lg">business/month</p>
        </div>
        
        <div className="bg-black/40 border border-gray/40 rounded-2xl p-8 backdrop-blur-md text-center col-start-2">
          <h3 className="text-cream text-4xl font-bold mb-2">121</h3>
          <p className="text-cream/70 text-lg">interested business/month</p>
        </div>
      </div>

      {/* Additional Analytics Section */}
      <div className="mt-16 max-w-6xl mx-auto">
        <h3 className="text-2xl font-semibold text-cream/90 mb-8 text-center">Performance Overview</h3>
        
        <div className="grid grid-cols-4 gap-6">
          <div className="bg-black/40 border border-cream/30 rounded-2xl p-6 backdrop-blur-md text-center">
            <h4 className="text-cream text-2xl font-bold mb-1">85%</h4>
            <p className="text-cream/70 text-sm">conversion rate</p>
          </div>
          
          <div className="bg-black/40 border border-blue-400/30 rounded-2xl p-6 backdrop-blur-md text-center">
            <h4 className="text-blue-400 text-2xl font-bold mb-1">$45K</h4>
            <p className="text-cream/70 text-sm">monthly revenue</p>
          </div>
          
          <div className="bg-black/40 border border-purple-400/30 rounded-2xl p-6 backdrop-blur-md text-center">
            <h4 className="text-purple-400 text-2xl font-bold mb-1">156</h4>
            <p className="text-cream/70 text-sm">calls made</p>
          </div>
          
          <div className="bg-black/40 border border-orange-400/30 rounded-2xl p-6 backdrop-blur-md text-center">
            <h4 className="text-orange-400 text-2xl font-bold mb-1">4.8</h4>
            <p className="text-cream/70 text-sm">avg rating</p>
          </div>
        </div>
      </div>

      {/* Monthly Trends */}
      <div className="mt-16 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-cream/90 mb-8 text-center">Monthly Trends</h3>
        
        <div className="grid grid-cols-2 gap-8">
          <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
            <h4 className="text-lg font-medium text-cream/90 mb-4">Lead Generation</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-cream/70">New Leads</span>
                <span className="text-cream font-semibold">+23%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-cream/70">Qualified Leads</span>
                <span className="text-blue-400 font-semibold">+18%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-cream/70">Hot Prospects</span>
                <span className="text-purple-400 font-semibold">+31%</span>
              </div>
            </div>
          </div>
          
          <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
            <h4 className="text-lg font-medium text-cream/90 mb-4">Sales Performance</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-cream/70">Deals Closed</span>
                <span className="text-cream font-semibold">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-cream/70">Pipeline Value</span>
                <span className="text-blue-400 font-semibold">$125K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-cream/70">Avg Deal Size</span>
                <span className="text-purple-400 font-semibold">$3.8K</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SalesLayout>
  );
};

export default SalesStats;
