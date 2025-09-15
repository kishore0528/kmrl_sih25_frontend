import { useState } from 'react';
import { ArrowLeft, Check, Clock, TrendingUp, Target, Activity, Zap, Eye, Pause, Play, Settings, Users, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

export function TrainShunting({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Depot Layout');
  const [optimizationMode, setOptimizationMode] = useState('Time Optimal');

  // Depot layout data
  const depotBays = [
    { id: 'Track-01', type: 'Service Track', capacity: 1, occupied: true, trainset: 'TS-001', status: 'Ready for Service', nextAction: 'Depart 05:30', priority: 'high' },
    { id: 'Track-02', type: 'Service Track', capacity: 1, occupied: true, trainset: 'TS-015', status: 'Ready for Service', nextAction: 'Depart 05:45', priority: 'high' },
    { id: 'Track-03', type: 'Service Track', capacity: 1, occupied: false, trainset: null, status: 'Available', nextAction: 'Accept TS-022', priority: 'medium' },
    { id: 'IBL-01', type: 'Inspection Bay', capacity: 1, occupied: true, trainset: 'TS-003', status: 'Under Maintenance', nextAction: 'Complete 08:00', priority: 'low' },
    { id: 'IBL-02', type: 'Inspection Bay', capacity: 1, occupied: false, trainset: null, status: 'Available', nextAction: 'Accept TS-010', priority: 'medium' },
    { id: 'WASH-01', type: 'Washing Bay', capacity: 1, occupied: true, trainset: 'TS-006', status: 'Cleaning', nextAction: 'Complete 03:00', priority: 'medium' },
    { id: 'WASH-02', type: 'Washing Bay', capacity: 1, occupied: false, trainset: null, status: 'Available', nextAction: 'Accept TS-016', priority: 'medium' },
    { id: 'STABLE-01', type: 'Stabling Siding', capacity: 3, occupied: true, trainset: 'TS-004, TS-008, TS-013', status: 'Parked', nextAction: 'Hold Position', priority: 'low' },
  ];

  // Shunting queue data
  const shuntingQueue = [
    { id: 'SH-001', trainset: 'TS-022', from: 'IBL-03', to: 'Track-03', priority: 'High', estimatedTime: '8 min', status: 'Scheduled', startTime: '02:45', operator: 'Driver A' },
    { id: 'SH-002', trainset: 'TS-010', from: 'STABLE-02', to: 'IBL-02', priority: 'High', estimatedTime: '6 min', status: 'In Progress', startTime: '02:30', operator: 'Driver B' },
    { id: 'SH-003', trainset: 'TS-016', from: 'Track-04', to: 'WASH-02', priority: 'Medium', estimatedTime: '5 min', status: 'Pending', startTime: '03:15', operator: 'Driver C' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready for Service': return 'bg-green-100 text-green-800';
      case 'Under Maintenance': return 'bg-orange-100 text-orange-800';
      case 'Cleaning': return 'bg-blue-100 text-blue-800';
      case 'Available': return 'bg-gray-100 text-gray-800';
      case 'Parked': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getShuntingStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Scheduled': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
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
          <h1 className="text-xl font-semibold text-gray-900">Train Shunting Operations</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Live Movement Tracking</span>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white">
            + Schedule Movement
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-6 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Total Movements</div>
                <div className="text-3xl font-bold text-gray-900">28</div>
              </div>
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-teal-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Completed Today</div>
                <div className="text-3xl font-bold text-green-600">22</div>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Avg Movement Time</div>
                <div className="text-3xl font-bold text-blue-600">8.2 min</div>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Efficiency</div>
                <div className="text-3xl font-bold text-purple-600">97.8%</div>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Energy Saved</div>
                <div className="text-3xl font-bold text-green-600">280 kWh</div>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Delay Prevented</div>
                <div className="text-3xl font-bold text-orange-600">62 min</div>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            {['Depot Layout', 'Shunting Queue', 'Movement Analytics'].map((tab) => (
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

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Optimization:</span>
            <select 
              value={optimizationMode}
              onChange={(e) => {
                const newMode = e.target.value;
                setOptimizationMode(newMode);
                
                toast.success(`Optimization mode changed to ${newMode}`, {
                  description: `Dashboard updated with ${newMode.toLowerCase()} parameters.`,
                  duration: 3000,
                });
              }}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="Time Optimal">⚡ Time Optimal</option>
              <option value="Energy Efficient">🔋 Energy Efficient</option>
              <option value="Distance Minimal">📏 Distance Minimal</option>
              <option value="Load Balanced">⚖️ Load Balanced</option>
            </select>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Depot Layout' ? (
          <div className="space-y-6">
            {/* Depot Overview Map */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Muttom Depot Layout</h3>
              
              <div className="grid grid-cols-4 gap-6">
                {/* Service Tracks */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    Service Tracks
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Service Track').map((bay) => (
                    <div 
                      key={bay.id}
                      className={`p-4 rounded-lg border-2 ${bay.occupied ? 'bg-green-50' : 'bg-gray-50'} hover:border-teal-300 cursor-pointer`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inspection Bays */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    Inspection Bays
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Inspection Bay').map((bay) => (
                    <div 
                      key={bay.id}
                      className={`p-4 rounded-lg border-2 ${bay.occupied ? 'bg-orange-50' : 'bg-gray-50'} hover:border-teal-300 cursor-pointer`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Washing Bays */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    Washing Bays
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Washing Bay').map((bay) => (
                    <div 
                      key={bay.id}
                      className={`p-4 rounded-lg border-2 ${bay.occupied ? 'bg-blue-50' : 'bg-gray-50'} hover:border-teal-300 cursor-pointer`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stabling Sidings */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    Stabling Sidings
                  </h4>
                  {depotBays.filter(bay => bay.type === 'Stabling Siding').map((bay) => (
                    <div 
                      key={bay.id}
                      className={`p-4 rounded-lg border-2 ${bay.occupied ? 'bg-purple-50' : 'bg-gray-50'} hover:border-teal-300 cursor-pointer`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{bay.id}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-gray-600">Cap: {bay.capacity}</span>
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(bay.priority)}`}></div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        {bay.occupied && (
                          <div className="text-sm font-medium text-blue-600">{bay.trainset}</div>
                        )}
                        <div className={`text-xs px-2 py-1 rounded ${getStatusColor(bay.status)}`}>
                          {bay.status}
                        </div>
                        <div className="text-xs text-gray-600">{bay.nextAction}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'Shunting Queue' ? (
          <div className="space-y-6">
            {/* Movement Queue */}
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Movement Queue</h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {shuntingQueue.map((movement) => (
                    <div key={movement.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-4">
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(movement.priority.toLowerCase())}`}></div>
                          <div>
                            <div className="font-medium text-gray-900">{movement.id}</div>
                            <div className="text-sm text-blue-600">{movement.trainset}</div>
                          </div>
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">{movement.from}</span>
                            <span className="mx-2">→</span>
                            <span className="font-medium">{movement.to}</span>
                          </div>
                        </div>
                      
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Operator</div>
                            <div className="font-medium text-gray-900">{movement.operator}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Start Time</div>
                            <div className="font-medium text-gray-900">{movement.startTime}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Duration</div>
                            <div className="font-medium text-gray-900">{movement.estimatedTime}</div>
                          </div>
                          <div className={`px-3 py-1 text-sm rounded ${getShuntingStatusColor(movement.status)}`}>
                            {movement.status}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {movement.status === 'Scheduled' && (
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                                <Play className="w-4 h-4" />
                              </Button>
                            )}
                            {movement.status === 'In Progress' && (
                              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                                <Pause className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Movement Analytics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Movement Trends</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Peak Hours (05:00-07:00)</span>
                    <span className="font-medium text-gray-900">12 movements</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Off-Peak (22:00-05:00)</span>
                    <span className="font-medium text-gray-900">8 movements</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Maintenance Window</span>
                    <span className="font-medium text-gray-900">4 movements</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">On-Time Performance</span>
                    <span className="font-medium text-green-600">96.8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Average Delay</span>
                    <span className="font-medium text-gray-900">2.1 minutes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Energy Efficiency</span>
                    <span className="font-medium text-green-600">94.2%</span>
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