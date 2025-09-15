import { useState } from 'react';
import { ArrowLeft, Palette, AlertTriangle, Clock, TrendingUp, Settings, Plus, Eye } from 'lucide-react';
import { Button } from './ui/button';

export function BrandingLiveryManagement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Active Contracts');

  // Contract data
  const contractsData = [
    {
      id: 'ADV-001',
      company: 'Coca-Cola India',
      campaign: 'Diwali Festival 2024',
      contractValue: '₹2.8 Cr',
      duration: '10/15/2024 - 12/31/2024',
      exposureHours: '142 / 180',
      penaltyRisk: '₹15,000/day',
      completionProgress: 78.9,
      assignedTrainsets: ['KMRL-003', 'KMRL-007', 'KMRL-012'],
      status: 'High',
      statusLabel: 'Active',
      riskLevel: 'High Risk'
    },
    {
      id: 'ADV-002', 
      company: 'Amazon India',
      campaign: 'Great Indian Festival',
      contractValue: '₹3.2 Cr',
      duration: '9/20/2024 - 11/30/2024',
      exposureHours: '198 / 220',
      penaltyRisk: '₹25,000/day',
      completionProgress: 90.0,
      assignedTrainsets: ['KMRL-001', 'KMRL-015', 'KMRL-021'],
      status: 'Critical',
      statusLabel: 'Ending Soon',
      riskLevel: 'Low Risk'
    },
    {
      id: 'ADV-003',
      company: 'Kerala Tourism',
      campaign: "God's Own Country",
      contractValue: '₹1.5 Cr',
      duration: '11/1/2024 - 3/31/2025',
      exposureHours: '45 / 350',
      penaltyRisk: '₹8,000/day',
      completionProgress: 12.9,
      assignedTrainsets: ['KMRL-008', 'KMRL-019'],
      status: 'Medium',
      statusLabel: 'Active',
      riskLevel: 'High Risk'
    },
  ];

  // Branding schedule data
  const brandingSchedule = [
    {
      id: 'KMRL-009',
      scheduledBrand: 'Kerala Tourism - God\'s Own Country',
      dateTime: '12/18/2024',
      bayTeam: 'IBL Bay 2 - Team A',
      estDuration: '6 hours',
      priority: 'High'
    },
    {
      id: 'KMRL-014', 
      scheduledBrand: 'New Campaign - TBD',
      dateTime: '12/20/2024',
      bayTeam: 'IBL Bay 4 - Team B',
      estDuration: '8 hours',
      priority: 'Medium'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'High': return 'bg-yellow-100 text-yellow-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High Risk': return 'bg-red-100 text-red-800';
      case 'Low Risk': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <div className="h-6 w-px bg-gray-300"></div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Branding & Livery Management</h1>
            <p className="text-sm text-gray-600">Contract compliance and revenue optimization system</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Refresh
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Contract
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Alert Cards */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-red-900 mb-1">Contract Risk Alert</h3>
                <p className="text-sm text-red-700">Amazon contract: 22 hrs deficit</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-orange-900 mb-1">Branding Due</h3>
                <p className="text-sm text-orange-700">2 contracts need attention</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900 mb-1">Revenue Impact</h3>
                <p className="text-sm text-green-700">₹8.6 Cr active contracts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg mb-6 w-fit">
          {['Active Contracts', 'Branding Schedule', 'Performance Analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Active Contracts' ? (
          /* Active Contracts */
          <div className="space-y-6">
            {contractsData.map((contract) => (
              <div key={contract.id} className="bg-white rounded-lg border p-6">
                {/* Contract Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{contract.company}</h3>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(contract.status)}`}>
                        {contract.status}
                      </span>
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${contract.statusLabel === 'Active' ? 'bg-green-100 text-green-800' : contract.statusLabel === 'Ending Soon' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                        {contract.statusLabel}
                      </span>
                    </div>
                    <p className="text-gray-600">{contract.campaign}</p>
                    <p className="text-sm text-gray-500">Contract ID: {contract.id}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getRiskColor(contract.riskLevel)}`}>
                        {contract.riskLevel}
                      </span>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Contract Details Grid */}
                <div className="grid grid-cols-4 gap-6 mb-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Contract Value</div>
                    <div className="text-lg font-bold text-gray-900">{contract.contractValue}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Duration</div>
                    <div className="font-medium text-gray-900">{contract.duration}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Exposure Hours</div>
                    <div className="font-medium text-gray-900">{contract.exposureHours}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Penalty Risk</div>
                    <div className="font-medium text-red-600">{contract.penaltyRisk}</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Completion Progress</span>
                    <span className="text-sm font-medium text-gray-900">{contract.completionProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${contract.completionProgress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Assigned Trainsets */}
                <div>
                  <div className="text-sm text-gray-600 mb-2">Assigned Trainsets</div>
                  <div className="flex items-center gap-2">
                    {contract.assignedTrainsets.map((trainset) => (
                      <span 
                        key={trainset}
                        className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full border"
                      >
                        {trainset}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === 'Branding Schedule' ? (
          /* Branding Schedule */
          <div className="space-y-6">
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Branding Schedule</h3>
                <p className="text-sm text-gray-600">Planned branding applications and removals</p>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {brandingSchedule.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Palette className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{item.id}</div>
                          <div className="text-sm text-gray-600">Scheduled Brand</div>
                          <div className="text-sm font-medium text-blue-600">{item.scheduledBrand}</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-8 text-center">
                        <div>
                          <div className="text-sm text-gray-600">Date & Time</div>
                          <div className="font-medium text-gray-900">{item.dateTime}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Bay & Team</div>
                          <div className="font-medium text-gray-900">{item.bayTeam}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Est. Duration</div>
                          <div className="font-medium text-gray-900">{item.estDuration}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${
                          item.priority === 'High' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {item.priority}
                        </span>
                        <Button size="sm" variant="outline">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Performance Analytics */
          <div className="space-y-6">
            {/* KPI Cards Row */}
            <div className="grid grid-cols-4 gap-6">
              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-sm text-gray-600">Active Revenue</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">₹8.6 Cr</div>
                <div className="text-sm text-green-600">+12% vs last month</div>
              </div>

              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-sm text-gray-600">Avg Compliance</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">87.2%</div>
                <div className="text-sm text-red-600">-3% vs target</div>
              </div>

              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Palette className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-sm text-gray-600">Branded Fleet</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">14/25</div>
                <div className="text-sm text-gray-600">56% utilization</div>
              </div>

              <div className="bg-white rounded-lg border p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="text-sm text-gray-600">Risk Exposure</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">₹42K</div>
                <div className="text-sm text-red-600">Potential penalties</div>
              </div>
            </div>

            {/* Performance Chart */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Fleet Utilization Overview</h3>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">56%</div>
                      <div className="text-xs text-blue-600">Branded</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Fleet Utilization</div>
                  <div className="text-xs text-gray-500">14/25 Trainsets Branded</div>
                </div>

                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">87%</div>
                      <div className="text-xs text-green-600">Compliance</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Avg Compliance</div>
                  <div className="text-xs text-gray-500">Contract adherence rate</div>
                </div>

                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">₹8.6Cr</div>
                      <div className="text-xs text-purple-600">Revenue</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Active Revenue</div>
                  <div className="text-xs text-gray-500">From 3 active contracts</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}