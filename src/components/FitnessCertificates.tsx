import { useState } from 'react';
import { ArrowLeft, Check, Clock, AlertTriangle, Calendar, Download, Eye, Grid3X3, Wrench, Zap, Activity, X } from 'lucide-react';
import { Button } from './ui/button';

export function FitnessCertificates({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('Certificate Tracker');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');

  // Sample certificate data
  const certificateData = [
    { id: 'FC-RS-001', trainset: 'TS-001', department: 'ROLLING STOCK', type: 'Brake System Clearance', issuedBy: 'Ravi Kumar', expiryDate: '2024-03-20', status: 'VALID', daysRemaining: 34 },
    { id: 'FC-RS-003', trainset: 'TS-003', department: 'ROLLING STOCK', type: 'Emergency Brake Test', issuedBy: 'Vinod Thomas', expiryDate: '2024-02-10', status: 'EXPIRED', daysRemaining: -3 },
    { id: 'FC-SG-001', trainset: 'TS-001', department: 'SIGNALLING', type: 'ATP System Certification', issuedBy: 'Suresh Nair', expiryDate: '2024-03-25', status: 'VALID', daysRemaining: 39 },
    { id: 'FC-TC-001', trainset: 'TS-001', department: 'TELECOM', type: 'Radio Communication', issuedBy: 'Anil Jose', expiryDate: '2024-03-18', status: 'VALID', daysRemaining: 32 },
  ];

  // Expiry alerts data
  const expiryAlerts = [
    { id: 'TS-003', trainset: 'Coca Cola', department: 'Rolling Stock', expiry: '2024-02-10', daysLeft: -3, priority: 'Critical' },
    { id: 'TS-005', trainset: 'Flipkart', department: 'Signalling', expiry: '2024-03-15', daysLeft: 4, priority: 'High' },
  ];

  // Department status data
  const departmentStatus = [
    { department: 'Rolling Stock', total: 25, valid: 20, expiring: 3, expired: 2, avgValidity: '45 days', pendingInspections: 4 },
    { department: 'Signalling', total: 25, valid: 22, expiring: 2, expired: 1, avgValidity: '52 days', pendingInspections: 2 },
    { department: 'Telecom', total: 25, valid: 18, expiring: 5, expired: 2, avgValidity: '38 days', pendingInspections: 6 },
  ];

  // Filter certificates based on selected department
  const getFilteredCertificates = () => {
    if (departmentFilter === 'All Departments') {
      return certificateData;
    }
    return certificateData.filter(cert => cert.department === departmentFilter.toUpperCase());
  };

  const filteredCertificates = getFilteredCertificates();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'VALID': return 'bg-green-100 text-green-800';
      case 'EXPIRING': return 'bg-orange-100 text-orange-800';
      case 'EXPIRED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      default: return 'bg-green-500';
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
          <h1 className="text-xl font-semibold text-gray-900">Fitness Certificates</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Multi-Department Integration</span>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            + New Inspection
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            {['Certificate Tracker', 'Expiry Alerts', 'Department Status'].map((tab) => (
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
            {activeTab === 'Certificate Tracker' && (
              <select 
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
              >
                <option value="All Departments">All Departments</option>
                <option value="Rolling Stock">Rolling Stock</option>
                <option value="Signalling">Signalling</option>
                <option value="Telecom">Telecom</option>
              </select>
            )}
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'Certificate Tracker' ? (
          /* Certificate Tracker */
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Trainsets</div>
                    <div className="text-3xl font-bold text-gray-900">25</div>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Grid3X3 className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Valid Certificates</div>
                    <div className="text-3xl font-bold text-green-600">18</div>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Expiring Soon</div>
                    <div className="text-3xl font-bold text-orange-600">5</div>
                  </div>
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Expired</div>
                    <div className="text-3xl font-bold text-red-600">2</div>
                  </div>
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Certificate Table */}
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  Fitness Certificates ({filteredCertificates.length} items)
                </h3>
              </div>
              
              <div className="divide-y divide-gray-200">
                {filteredCertificates.map((cert) => (
                  <div key={cert.id} className="px-6 py-4 hover:bg-gray-50">
                    <div className="grid grid-cols-8 items-center gap-4">
                      {/* Certificate ID */}
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${
                          cert.department === 'ROLLING STOCK' ? 'bg-blue-500' :
                          cert.department === 'SIGNALLING' ? 'bg-green-500' :
                          'bg-purple-500'
                        }`}></div>
                        <span className="font-medium text-gray-900">{cert.id}</span>
                      </div>

                      {/* Trainset */}
                      <div className="font-medium text-blue-600">{cert.trainset}</div>

                      {/* Department */}
                      <div className={`font-medium ${
                        cert.department === 'ROLLING STOCK' ? 'text-blue-600' :
                        cert.department === 'SIGNALLING' ? 'text-green-600' :
                        'text-purple-600'
                      }`}>
                        {cert.department}
                      </div>

                      {/* Type */}
                      <div className="text-sm text-gray-700">{cert.type}</div>

                      {/* Issued By */}
                      <div className="text-sm text-gray-700">{cert.issuedBy}</div>

                      {/* Expiry Date */}
                      <div className="text-sm">
                        <div className="text-gray-900">{cert.expiryDate}</div>
                        <div className={`text-xs ${
                          cert.daysRemaining < 0 ? 'text-red-600' :
                          cert.daysRemaining <= 30 ? 'text-orange-600' :
                          'text-gray-500'
                        }`}>
                          {cert.daysRemaining < 0 ? `Expired ${Math.abs(cert.daysRemaining)} days ago` :
                           `${cert.daysRemaining} days remaining`}
                        </div>
                      </div>

                      {/* Status */}
                      <div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ${getStatusBadge(cert.status)}`}>
                          {cert.status}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" className="p-2">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="p-2">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === 'Expiry Alerts' ? (
          /* Expiry Alerts */
          <div className="space-y-6">
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
              </div>
              
              <div className="p-6 space-y-4">
                {expiryAlerts.map((alert) => (
                  <div 
                    key={`${alert.id}-${alert.department}`} 
                    className={`p-4 rounded-lg border-l-4 ${
                      alert.priority === 'Critical' ? 'border-red-500 bg-red-50' :
                      'border-orange-500 bg-orange-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`w-3 h-3 rounded-full mt-2 ${getPriorityColor(alert.priority)}`}></div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900">{alert.id} - {alert.trainset}</h4>
                            <span className={`px-2 py-1 text-xs font-semibold rounded ${
                              alert.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                              'bg-orange-100 text-orange-800'
                            }`}>
                              {alert.priority}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600 mb-1">
                            <span className="font-medium">{alert.department}</span> certificate expires on <span className="font-medium">{alert.expiry}</span>
                          </div>
                          <div className="text-sm text-gray-500">
                            {alert.daysLeft < 0 ? `Expired ${Math.abs(alert.daysLeft)} days ago` : `${alert.daysLeft} days remaining`}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          Schedule Inspection
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Department Status */
          <div className="space-y-6">
            {/* Department Cards */}
            <div className="grid grid-cols-3 gap-6">
              {departmentStatus.map((dept) => (
                <div key={dept.department} className="bg-white rounded-lg border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{dept.department}</h3>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      dept.department === 'Rolling Stock' ? 'bg-blue-100' :
                      dept.department === 'Signalling' ? 'bg-green-100' :
                      'bg-purple-100'
                    }`}>
                      {dept.department === 'Rolling Stock' ? <Wrench className="w-5 h-5 text-blue-600" /> :
                       dept.department === 'Signalling' ? <Zap className="w-5 h-5 text-green-600" /> :
                       <Activity className="w-5 h-5 text-purple-600" />}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{dept.valid}</div>
                        <div className="text-xs text-gray-500">Valid</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">{dept.expiring}</div>
                        <div className="text-xs text-gray-500">Expiring</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-600">{dept.expired}</div>
                        <div className="text-xs text-gray-500">Expired</div>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-l-full" 
                        style={{ width: `${(dept.valid / dept.total) * 100}%` }}
                      ></div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Validity:</span>
                        <span className="font-medium text-gray-900">{dept.avgValidity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Pending Inspections:</span>
                        <span className="font-medium text-gray-900">{dept.pendingInspections}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <Button size="sm" variant="outline" className="w-full">
                      View Department Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}