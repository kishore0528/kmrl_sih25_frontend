import { useState } from 'react';
import { ArrowLeft, Wrench, Eye, Pause, Play, Settings, Check, Download, MapPin, Users, Clock, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';

export function MaintenanceManagement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Maintenance Queue');

  // Maintenance jobs data
  const maintenanceJobs = [
    {
      id: 'MNT-001',
      trainset: 'TS-003',
      title: 'Rolling Stock Inspection',
      priority: 'High',
      status: 'In Progress',
      location: 'IBL Bay 1',
      assignedTo: 'Team A',
      estimatedTime: '4h 30m',
      startTime: '14:00',
      endTime: '18:30',
      progress: 65,
      issues: ['Brake pad replacement', 'AC compressor check'],
      description: 'Comprehensive rolling stock inspection including brake systems, HVAC, and electrical components.'
    },
    {
      id: 'MNT-002',
      trainset: 'TS-010',
      title: 'Signalling System Check',
      priority: 'High',
      status: 'Pending',
      location: 'IBL Bay 3',
      assignedTo: 'Team B',
      estimatedTime: '2h 15m',
      startTime: '16:00',
      endTime: '18:15',
      progress: 0,
      issues: ['ATP module calibration'],
      description: 'Signalling and communication systems verification and calibration.'
    },
    {
      id: 'MNT-003',
      trainset: 'TS-015',
      title: 'Preventive Maintenance',
      priority: 'Medium',
      status: 'Scheduled',
      location: 'IBL Bay 2',
      assignedTo: 'Team A',
      estimatedTime: '3h 00m',
      startTime: '10:00',
      endTime: '13:00',
      progress: 0,
      issues: [],
      description: 'Routine preventive maintenance including lubrication, cleaning, and component checks.'
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Scheduled': return 'bg-gray-100 text-gray-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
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
          <h1 className="text-xl font-semibold text-gray-900">Maintenance Management</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-sm text-gray-600">Active Jobs</div>
            </div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            + New Job Card
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            {['Maintenance Queue', 'Job Cards', 'IBL Status'].map((tab) => (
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
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Maintenance Queue' ? (
          /* Maintenance Jobs Grid */
          <div className="grid grid-cols-2 gap-6 mb-8">
            {maintenanceJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg border border-gray-200 p-6">
                {/* Job Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{job.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-600">{job.id}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm font-medium text-gray-900">{job.trainset}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(job.priority)}`}></div>
                    <span className="text-sm font-medium text-gray-700">{job.priority}</span>
                  </div>
                </div>

                {/* Status and Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(job.status)}`}>
                      {job.status}
                    </span>
                    <span className="text-sm text-gray-600">{job.progress}% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${job.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Job Details */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>Assigned to: {job.assignedTo}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{job.startTime} - {job.endTime} ({job.estimatedTime})</span>
                  </div>
                </div>

                {/* Issues */}
                {job.issues.length > 0 && (
                  <div className="mt-4 p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-medium text-red-900">Issues ({job.issues.length})</span>
                    </div>
                    <ul className="text-sm text-red-700 space-y-1">
                      {job.issues.map((issue, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Description */}
                <div className="mt-4">
                  <p className="text-sm text-gray-600">{job.description}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                  <Button size="sm" variant="outline" className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    View Details
                  </Button>
                  {job.status === 'In Progress' && (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1">
                      <Pause className="w-4 h-4" />
                      Update Status
                    </Button>
                  )}
                  {job.status === 'Pending' && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1">
                      <Play className="w-4 h-4" />
                      Start Job
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === 'Job Cards' ? (
          /* Job Cards Interface */
          <div className="space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">IBM Maximo Integration</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Synced with IBM Maximo Work Orders</span>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-1">12</div>
                  <div className="text-sm text-gray-600">Open Work Orders</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-1">8</div>
                  <div className="text-sm text-gray-600">Completed This Week</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600 mb-1">3</div>
                  <div className="text-sm text-gray-600">Overdue</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* IBL Status Tab */
          <div className="space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">IBL Bay Status</h3>
              
              <div className="grid grid-cols-2 gap-6">
                {/* Bay 1 - Occupied */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Inspection Bay 1</h4>
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Trainset:</span>
                      <span className="ml-2 font-medium text-gray-900">TS-003</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Work Type:</span>
                      <span className="ml-2 font-medium text-gray-900">Rolling Stock Inspection</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Progress:</span>
                      <span className="ml-2 font-medium text-gray-900">65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Bay 2 - Available */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Inspection Bay 2</h4>
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center py-8">
                    <div className="flex items-center justify-center mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="text-lg font-semibold text-green-600 mb-4">Bay Available</div>
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      Assign Trainset
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}