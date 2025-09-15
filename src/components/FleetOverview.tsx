import { useState } from 'react';
import { ArrowLeft, Search, Download, Grid3X3, Check, X, Calendar, AlertTriangle, BarChart3, MapPin, FileSpreadsheet, FileText, Filter, Database } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { toast } from 'sonner@2.0.3';

interface TrainsetData {
  id: string;
  name: string;
  status: 'Active' | 'Maintenance' | 'Standby' | 'Cleaning';
  location: string;
  route: string;
  mileage: string;
  nextMaintenance: string;
  fitnessExpiry: string;
  issues?: number;
}

const trainsetData: TrainsetData[] = [
  { id: 'TS-001', name: 'Reliance Jio', status: 'Active', location: 'Aluva', route: 'Aluva - Thripunithura', mileage: '137,450 km', nextMaintenance: '15/2/2024', fitnessExpiry: '20/3/2024' },
  { id: 'TS-002', name: 'Kerala Tourism', status: 'Active', location: 'Kerala Tourism', route: 'Thripunithura - Aluva', mileage: '134,220 km', nextMaintenance: '18/2/2024', fitnessExpiry: '25/3/2024' },
  { id: 'TS-003', name: 'Coca Cola', status: 'Maintenance', location: 'Coca Cola', route: 'IBL Bay 1', mileage: '156,780 km', nextMaintenance: '25/1/2024', fitnessExpiry: '10/2/2024', issues: 2 },
  { id: 'TS-004', name: 'Standard', status: 'Standby', location: 'Standard', route: 'Muttom Depot', mileage: '98,340 km', nextMaintenance: '22/2/2024', fitnessExpiry: '15/4/2024' },
  { id: 'TS-005', name: 'Flipkart', status: 'Active', location: 'Flipkart', route: 'Kaloor - JLN Stadium', mileage: '145,670 km', nextMaintenance: '12/2/2024', fitnessExpiry: '18/3/2024', issues: 1 },
  { id: 'TS-006', name: 'Amazon', status: 'Cleaning', location: 'Amazon', route: 'Cleaning Bay 2', mileage: '112,890 km', nextMaintenance: '19/2/2024', fitnessExpiry: '28/3/2024' },
  { id: 'TS-007', name: 'Standard', status: 'Active', location: 'Standard', route: 'Edappally - MG Road', mileage: '139,450 km', nextMaintenance: '16/2/2024', fitnessExpiry: '22/3/2024' },
  { id: 'TS-008', name: 'HDFC Bank', status: 'Standby', location: 'HDFC Bank', route: 'Muttom Depot', mileage: '105,240 km', nextMaintenance: '21/2/2024', fitnessExpiry: '12/4/2024' },
  { id: 'TS-009', name: 'Tata Motors', status: 'Active', location: 'Tata Motors', route: 'MG Road - Maharajas', mileage: '148,920 km', nextMaintenance: '14/2/2024', fitnessExpiry: '16/3/2024' },
  { id: 'TS-010', name: 'Standard', status: 'Maintenance', location: 'Standard', route: 'IBL Bay 3', mileage: '162,340 km', nextMaintenance: '28/1/2024', fitnessExpiry: '5/2/2024', issues: 3 },
  { id: 'TS-011', name: 'Samsung', status: 'Active', location: 'Samsung', route: 'Maharajas - Ernakulam South', mileage: '131,560 km', nextMaintenance: '17/2/2024', fitnessExpiry: '24/3/2024' },
  { id: 'TS-012', name: 'Standard', status: 'Active', location: 'Standard', route: 'Ernakulam South - Kadavanthra', mileage: '124,780 km', nextMaintenance: '13/2/2024', fitnessExpiry: '19/3/2024', issues: 1 },
  { id: 'TS-013', name: 'Mahindra', status: 'Standby', location: 'Mahindra', route: 'Muttom Depot', mileage: '85,670 km', nextMaintenance: '24/2/2024', fitnessExpiry: '20/4/2024' },
  { id: 'TS-014', name: 'Standard', status: 'Active', location: 'Standard', route: 'Kadavanthra - Palarivattom', mileage: '142,330 km', nextMaintenance: '11/2/2024', fitnessExpiry: '15/3/2024' },
  { id: 'TS-015', name: 'Samsung', status: 'Active', location: 'Samsung', route: 'Palarivattom - Edappally', mileage: '138,920 km', nextMaintenance: '25/2/2024', fitnessExpiry: '30/3/2024' },
  { id: 'TS-016', name: 'Standard', status: 'Cleaning', location: 'Standard', route: 'Cleaning Bay 1', mileage: '116,450 km', nextMaintenance: '20/2/2024', fitnessExpiry: '26/3/2024' },
  { id: 'TS-017', name: 'LG Electronics', status: 'Active', location: 'LG Electronics', route: 'JLN Stadium - Kaloor', mileage: '135,670 km', nextMaintenance: '26/2/2024', fitnessExpiry: '1/4/2024' },
  { id: 'TS-018', name: 'Standard', status: 'Active', location: 'Standard', route: 'Lissie - Town Hall', mileage: '141,230 km', nextMaintenance: '10/2/2024', fitnessExpiry: '14/3/2024', issues: 2 },
  { id: 'TS-019', name: 'Airtel', status: 'Active', location: 'Airtel', route: 'Town Hall - MG Road', mileage: '129,890 km', nextMaintenance: '27/2/2024', fitnessExpiry: '2/4/2024' },
  { id: 'TS-020', name: 'Standard', status: 'Active', location: 'Standard', route: 'Aluva - Companypady', mileage: '147,560 km', nextMaintenance: '9/2/2024', fitnessExpiry: '13/3/2024', issues: 1 },
  { id: 'TS-021', name: 'Bajaj Auto', status: 'Active', location: 'Bajaj Auto', route: 'Companypady - Ambattukavu', mileage: '133,450 km', nextMaintenance: '28/2/2024', fitnessExpiry: '5/4/2024' },
  { id: 'TS-022', name: 'Standard', status: 'Active', location: 'Standard', route: 'Ambattukavu - Muttom', mileage: '126,780 km', nextMaintenance: '8/2/2024', fitnessExpiry: '12/3/2024' },
  { id: 'TS-023', name: 'Vodafone Idea', status: 'Active', location: 'Vodafone Idea', route: 'Muttom - Kalamassery', mileage: '144,220 km', nextMaintenance: '1/3/2024', fitnessExpiry: '6/4/2024' },
  { id: 'TS-024', name: 'Standard', status: 'Active', location: 'Standard', route: 'Kalamassery - Cusat', mileage: '137,890 km', nextMaintenance: '7/2/2024', fitnessExpiry: '11/3/2024', issues: 1 },
  { id: 'TS-025', name: 'Hero MotoCorp', status: 'Active', location: 'Hero MotoCorp', route: 'Cusat - Pathadipalam', mileage: '140,560 km', nextMaintenance: '2/3/2024', fitnessExpiry: '8/4/2024' },
];

export function FleetOverview({ onBack }: { onBack: () => void }) {
  const [activeFilter, setActiveFilter] = useState('All Status');
  const [searchTerm, setSearchTerm] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState('Excel');
  const [exportScope, setExportScope] = useState('Current View');

  const filteredData = trainsetData.filter(trainset => {
    // Filter by status
    const matchesStatus = activeFilter === 'All Status' || 
      (activeFilter === 'Active' && trainset.status === 'Active') ||
      (activeFilter === 'Standby' && trainset.status === 'Standby') ||
      (activeFilter === 'Maintenance' && trainset.status === 'Maintenance') ||
      (activeFilter === 'Cleaning' && trainset.status === 'Cleaning');
    
    // Filter by search term (search in trainset ID and name)
    const matchesSearch = !searchTerm || 
      trainset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trainset.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const handleExport = () => {
    // Simulate export functionality
    toast.success(`Exporting data as ${exportFormat}`, {
      description: `${exportScope} data exported successfully.`,
      duration: 3000,
    });
    setShowExportModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-3 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <div className="h-6 w-px bg-gray-300"></div>
          <h1 className="text-xl font-semibold text-gray-900">Fleet Overview</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Live Data</span>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
            Refresh
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-6 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <Grid3X3 className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">25</div>
              <div className="text-sm text-gray-900 mb-1">Total Fleet</div>
              <div className="text-xs text-gray-500">Four-car trainsets</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">18</div>
              <div className="text-sm text-gray-900 mb-1">Active Service</div>
              <div className="text-xs text-gray-500">72% utilization</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <Grid3X3 className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">3</div>
              <div className="text-sm text-gray-900 mb-1">On Standby</div>
              <div className="text-xs text-gray-500">Ready for service</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">2</div>
              <div className="text-sm text-gray-900 mb-1">In Maintenance</div>
              <div className="text-xs text-gray-500">IBL operations</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">3.2M</div>
              <div className="text-sm text-gray-900 mb-1">Total Mileage</div>
              <div className="text-xs text-gray-500">Cumulative km</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">92.8%</div>
              <div className="text-sm text-gray-900 mb-1">Avg Availability</div>
              <div className="text-xs text-gray-500">This month</div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold text-gray-900">Trainset Status</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveFilter('All Status')}
                className={`px-4 py-2 text-sm rounded-full font-medium ${
                  activeFilter === 'All Status' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                All Status (25)
              </button>
              <button
                onClick={() => setActiveFilter('Active')}
                className={`px-4 py-2 text-sm rounded-full font-medium ${
                  activeFilter === 'Active' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Active (18)
              </button>
              <button
                onClick={() => setActiveFilter('Standby')}
                className={`px-4 py-2 text-sm rounded-full font-medium ${
                  activeFilter === 'Standby' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Standby (3)
              </button>
              <button
                onClick={() => setActiveFilter('Maintenance')}
                className={`px-4 py-2 text-sm rounded-full font-medium ${
                  activeFilter === 'Maintenance' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Maintenance (2)
              </button>
              <button
                onClick={() => setActiveFilter('Cleaning')}
                className={`px-4 py-2 text-sm rounded-full font-medium ${
                  activeFilter === 'Cleaning' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Cleaning
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search trainset"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            <button 
              onClick={() => setShowExportModal(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 font-medium text-gray-700"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Trainsets Grid */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Trainsets ({filteredData.length}/25)</h3>
          <div className="text-sm text-gray-500">Last updated: 9:07:25 pm</div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {filteredData.map((trainset) => (
            <Card key={trainset.id} className="p-6 bg-white hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Grid3X3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{trainset.id}</h4>
                    <p className="text-sm text-gray-600">{trainset.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    trainset.status === 'Active' ? 'bg-green-100 text-green-800' :
                    trainset.status === 'Maintenance' ? 'bg-red-100 text-red-800' :
                    trainset.status === 'Standby' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {trainset.status}
                  </span>
                  {trainset.issues && (
                    <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded-full">
                      {trainset.issues} Issues
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{trainset.route}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <BarChart3 className="w-4 h-4" />
                  <span>{trainset.mileage}</span>
                </div>
                {trainset.nextMaintenance && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-xs text-gray-500">Next Maintenance:</span>
                    <span className="text-red-600 font-medium">{trainset.nextMaintenance}</span>
                  </div>
                )}
                {trainset.fitnessExpiry && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-xs text-gray-500">Fitness Expiry:</span>
                    <span className="text-red-600 font-medium">{trainset.fitnessExpiry}</span>
                  </div>
                )}
              </div>

              {(trainset.issues || trainset.nextMaintenance || trainset.fitnessExpiry) && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-orange-600">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm font-medium">Attention Required</span>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-[rgba(0,0,0,0.63)] bg-opacity-10 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[400px] shadow-lg">
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="text-lg font-medium text-gray-900">Export Fleet Data</h3>
              <p className="text-sm text-gray-500 mt-1">Choose format and export scope</p>
            </div>

            <div className="p-6">
              {/* Export Format */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Export Format</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setExportFormat('Excel')}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left hover:bg-gray-50 ${
                      exportFormat === 'Excel' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <FileSpreadsheet className="w-4 h-4 text-green-600" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">Excel (.xlsx)</div>
                      <div className="text-xs text-gray-500">Formatted spreadsheet</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setExportFormat('CSV')}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left hover:bg-gray-50 ${
                      exportFormat === 'CSV' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <FileText className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">CSV (.csv)</div>
                      <div className="text-xs text-gray-500">Raw data file</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Export Scope */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Export Scope</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setExportScope('Current View')}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border text-left hover:bg-gray-50 ${
                      exportScope === 'Current View' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Filter className="w-4 h-4 text-orange-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Current View</div>
                        <div className="text-xs text-gray-500">Filtered results</div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{filteredData.length} items</span>
                  </button>

                  <button
                    onClick={() => setExportScope('Complete Dataset')}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border text-left hover:bg-gray-50 ${
                      exportScope === 'Complete Dataset' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Database className="w-4 h-4 text-purple-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">All Trainsets</div>
                        <div className="text-xs text-gray-500">Complete dataset</div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">25 items</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="flex-1 px-4 py-2 text-sm rounded-lg bg-white border border-gray-300 hover:bg-gray-50 font-medium text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleExport}
                  className="flex-1 px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-700 font-medium text-white"
                >
                  Export Data
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}