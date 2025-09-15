import { useState } from 'react';
import { ArrowLeft, Calendar, Loader2, Grid3X3, Check, Download, AlertTriangle, Play, Settings, Target, Sliders } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { toast } from 'sonner@2.0.3';

export function InductionPlanner({ onBack }: { onBack: () => void }) {
  const [optimizationMode, setOptimizationMode] = useState('Balanced');
  const [planningDate, setPlanningDate] = useState('13-09-2025');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Weightage settings (0-100 scale)
  const [weightages, setWeightages] = useState({
    reliability: 25,
    cost: 20,
    branding: 20,
    mileage: 15,
    cleaning: 10,
    stabling: 10
  });

  // Preset optimization modes
  const optimizationPresets = {
    'Reliability First': { reliability: 45, cost: 15, branding: 15, mileage: 10, cleaning: 10, stabling: 5 },
    'Balanced': { reliability: 25, cost: 20, branding: 20, mileage: 15, cleaning: 10, stabling: 10 },
    'Cost Efficient': { reliability: 20, cost: 35, branding: 10, mileage: 15, cleaning: 10, stabling: 10 },
    'Branding Focus': { reliability: 20, cost: 15, branding: 40, mileage: 10, cleaning: 10, stabling: 5 }
  };

  // Planning matrix data
  const planningMatrixData = [
    { id: 'TS-001', score: 95, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Medium', cleaning: 'Available', stabling: 'Optimal' },
    { id: 'TS-002', score: 92, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-003', score: 45, fitness: 'Expiring', jobCard: 'Open', branding: 'Low', mileage: 'High', cleaning: 'Unavailable', stabling: 'Poor' },
    { id: 'TS-004', score: 88, fitness: 'Valid', jobCard: 'Closed', branding: 'Low', mileage: 'Medium', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-005', score: 78, fitness: 'Valid', jobCard: 'Pending', branding: 'High', mileage: 'High', cleaning: 'Available', stabling: 'Fair' },
    { id: 'TS-006', score: 82, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Scheduled', stabling: 'Good' },
    { id: 'TS-007', score: 91, fitness: 'Valid', jobCard: 'Closed', branding: 'Low', mileage: 'Medium', cleaning: 'Available', stabling: 'Optimal' },
    { id: 'TS-008', score: 85, fitness: 'Valid', jobCard: 'Closed', branding: 'Medium', mileage: 'Low', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-009', score: 89, fitness: 'Valid', jobCard: 'Closed', branding: 'High', mileage: 'Medium', cleaning: 'Available', stabling: 'Good' },
    { id: 'TS-010', score: 32, fitness: 'Expired', jobCard: 'Open', branding: 'Low', mileage: 'Critical', cleaning: 'Unavailable', stabling: 'Poor' },
  ];

  // Calculate weighted scores based on user preferences
  const calculateWeightedScore = (trainset: any) => {
    const scores = {
      reliability: trainset.fitness === 'Valid' ? 100 : trainset.fitness === 'Expiring' ? 50 : 0,
      cost: trainset.jobCard === 'Closed' ? 100 : trainset.jobCard === 'Pending' ? 70 : 30,
      branding: trainset.branding === 'High' ? 100 : trainset.branding === 'Medium' ? 70 : 30,
      mileage: trainset.mileage === 'Low' ? 100 : trainset.mileage === 'Medium' ? 70 : trainset.mileage === 'High' ? 40 : 0,
      cleaning: trainset.cleaning === 'Available' ? 100 : trainset.cleaning === 'Scheduled' ? 70 : 20,
      stabling: trainset.stabling === 'Optimal' ? 100 : trainset.stabling === 'Good' ? 85 : trainset.stabling === 'Fair' ? 60 : 30
    };

    const weightedScore = Math.round(
      (scores.reliability * weightages.reliability + 
       scores.cost * weightages.cost + 
       scores.branding * weightages.branding + 
       scores.mileage * weightages.mileage + 
       scores.cleaning * weightages.cleaning + 
       scores.stabling * weightages.stabling) / 100
    );

    return weightedScore;
  };

  // Generate recommended queue based on weighted scores
  const getRecommendedQueue = () => {
    const scoredTrainsets = planningMatrixData
      .map(trainset => ({
        ...trainset,
        weightedScore: calculateWeightedScore(trainset),
        description: getOptimizationDescription(trainset)
      }))
      .filter(trainset => trainset.weightedScore > 50) // Filter out poor performers
      .sort((a, b) => b.weightedScore - a.weightedScore)
      .slice(0, 5)
      .map((trainset, index) => ({
        id: trainset.id,
        score: trainset.weightedScore,
        priority: index < 2 ? 'high' : index < 4 ? 'medium' : 'low',
        description: trainset.description
      }));

    return scoredTrainsets;
  };

  const getOptimizationDescription = (trainset: any) => {
    const topWeightage = Object.entries(weightages).reduce((a, b) => weightages[a[0]] > weightages[b[0]] ? a : b);
    
    switch (topWeightage[0]) {
      case 'reliability':
        return trainset.fitness === 'Valid' ? 'High reliability rating' : 'Needs fitness attention';
      case 'cost':
        return trainset.jobCard === 'Closed' ? 'Cost-effective operations' : 'Maintenance overhead';
      case 'branding':
        return trainset.branding === 'High' ? 'High brand exposure' : 'Standard branding value';
      case 'mileage':
        return trainset.mileage === 'Low' ? 'Optimal mileage status' : 'Mileage consideration needed';
      case 'cleaning':
        return trainset.cleaning === 'Available' ? 'Cleaning ready' : 'Cleaning constraints';
      case 'stabling':
        return trainset.stabling === 'Optimal' ? 'Optimal positioning' : 'Standard stabling';
      default:
        return 'Balanced optimization';
    }
  };

  const conflictsData = [
    { id: 'TS-003', issue: 'Fitness certificate expired', priority: 'high' },
    { id: 'TS-010', issue: 'Critical mileage threshold', priority: 'high' },
    { id: 'TS-005', issue: 'Job card pending review', priority: 'medium' },
  ];

  const handleGeneratePlan = async () => {
    setIsGenerating(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsGenerating(false);
    
    // Show success toast
    const topWeightage = Object.entries(weightages).reduce((a, b) => weightages[a[0]] > weightages[b[0]] ? a : b);
    toast.success(`Recommended queue generated!`, {
      description: `Custom optimization applied with ${topWeightage[0]} priority (${topWeightage[1]}%).`,
      duration: 3000,
    });
  };

  const handlePresetSelect = (preset: string) => {
    setOptimizationMode(preset);
    setWeightages(optimizationPresets[preset]);
  };

  const handleWeightageChange = (factor: string, value: number[]) => {
    setWeightages(prev => ({
      ...prev,
      [factor]: value[0]
    }));
    setOptimizationMode('Custom'); // Switch to custom when user adjusts manually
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
          <h1 className="text-xl font-semibold text-gray-900">Induction Planner</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm text-gray-600">Planning Window</div>
            <div className="font-semibold text-gray-900">21:00 - 23:00 IST</div>
          </div>
          <Button 
            onClick={handleGeneratePlan}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Target className="w-4 h-4 mr-2" />
                Generate Recommended Queue
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Controls Section */}
        <div className="mb-6 space-y-6">
          {/* Planning Date and AI Status */}
          <div className="flex items-center justify-between bg-gray-50 px-6 py-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div>
                <label className="text-sm font-medium text-gray-700">Planning Date</label>
                <input 
                  type="text" 
                  value={planningDate}
                  onChange={(e) => setPlanningDate(e.target.value)}
                  className="block mt-1 px-3 py-1 border border-gray-300 rounded text-sm bg-white"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">AI Optimization: Active</span>
            </div>
          </div>

          {/* Optimization Weightages */}
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Sliders className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Optimization Weightages</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Total:</span>
                <span className="font-semibold text-gray-900">
                  {Object.values(weightages).reduce((sum, val) => sum + val, 0)}%
                </span>
              </div>
            </div>

            {/* Preset Buttons */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 block mb-3">Quick Presets</label>
              <div className="flex items-center gap-2 flex-wrap">
                {['Reliability First', 'Balanced', 'Cost Efficient', 'Branding Focus'].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handlePresetSelect(preset)}
                    className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                      optimizationMode === preset 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
                {optimizationMode === 'Custom' && (
                  <span className="px-4 py-2 text-sm rounded-lg bg-purple-100 text-purple-800 border border-purple-200">
                    Custom Configuration
                  </span>
                )}
              </div>
            </div>

            {/* Weightage Sliders */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-[rgba(54,65,83,1)]">Reliability & Fitness</label>
                    <span className="text-sm text-[rgba(74,85,101,0.91)]">{weightages.reliability}%</span>
                  </div>
                  <Slider
                    value={[weightages.reliability]}
                    onValueChange={(value) => handleWeightageChange('reliability', value)}
                    max={50}
                    step={5}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Cost Efficiency</label>
                    <span className="text-sm text-gray-600">{weightages.cost}%</span>
                  </div>
                  <Slider
                    value={[weightages.cost]}
                    onValueChange={(value) => handleWeightageChange('cost', value)}
                    max={50}
                    step={5}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Branding Priority</label>
                    <span className="text-sm text-gray-600">{weightages.branding}%</span>
                  </div>
                  <Slider
                    value={[weightages.branding]}
                    onValueChange={(value) => handleWeightageChange('branding', value)}
                    max={50}
                    step={5}
                    className="w-full"
                  />
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Mileage Balancing</label>
                    <span className="text-sm text-gray-600">{weightages.mileage}%</span>
                  </div>
                  <Slider
                    value={[weightages.mileage]}
                    onValueChange={(value) => handleWeightageChange('mileage', value)}
                    max={30}
                    step={5}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Cleaning Schedule</label>
                    <span className="text-sm text-gray-600">{weightages.cleaning}%</span>
                  </div>
                  <Slider
                    value={[weightages.cleaning]}
                    onValueChange={(value) => handleWeightageChange('cleaning', value)}
                    max={25}
                    step={5}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Stabling Optimization</label>
                    <span className="text-sm text-gray-600">{weightages.stabling}%</span>
                  </div>
                  <Slider
                    value={[weightages.stabling]}
                    onValueChange={(value) => handleWeightageChange('stabling', value)}
                    max={25}
                    step={5}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Planning Matrix - Left Side (2/3 width) */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg border">
              <div className="px-6 py-4 border-b flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Planning Matrix</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Recommended</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Not Suitable</span>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Trainset</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Score</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Fitness</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Job Card</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Branding</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Mileage</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Cleaning</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-900">Stabling</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {planningMatrixData.map((trainset) => (
                      <tr key={trainset.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                              <Grid3X3 className="w-4 h-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-gray-900">{trainset.id}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-1 text-xs font-semibold rounded ${
                            trainset.score >= 90 ? 'bg-green-100 text-green-800' :
                            trainset.score >= 80 ? 'bg-blue-100 text-blue-800' :
                            trainset.score >= 70 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {trainset.score}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.fitness === 'Valid' ? 'text-green-600' :
                            trainset.fitness === 'Expiring' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.fitness}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.jobCard === 'Closed' ? 'text-green-600' :
                            trainset.jobCard === 'Pending' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.jobCard}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.branding === 'High' ? 'text-green-600' :
                            trainset.branding === 'Medium' ? 'text-blue-600' :
                            'text-gray-600'
                          }`}>
                            {trainset.branding}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.mileage === 'Low' ? 'text-green-600' :
                            trainset.mileage === 'Medium' ? 'text-blue-600' :
                            trainset.mileage === 'High' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.mileage}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.cleaning === 'Available' ? 'text-green-600' :
                            trainset.cleaning === 'Scheduled' ? 'text-blue-600' :
                            'text-red-600'
                          }`}>
                            {trainset.cleaning}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium ${
                            trainset.stabling === 'Optimal' ? 'text-green-600' :
                            trainset.stabling === 'Good' ? 'text-green-600' :
                            trainset.stabling === 'Fair' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {trainset.stabling}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mt-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Plan
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Apply Plan
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Simulate Plan
              </Button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Recommended Queue */}
            <div className="bg-white rounded-lg border">
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Recommended Queue</h3>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    optimizationMode === 'Reliability First' ? 'bg-green-100 text-green-800' :
                    optimizationMode === 'Balanced' ? 'bg-blue-100 text-blue-800' :
                    optimizationMode === 'Cost Efficient' ? 'bg-orange-100 text-orange-800' :
                    optimizationMode === 'Branding Focus' ? 'bg-purple-100 text-purple-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {optimizationMode}
                  </span>
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">Weighted AI</span>
                </div>
              </div>
              <div className="p-4 space-y-3">
                {isGenerating ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
                      <div className="text-sm text-gray-600">Generating weighted recommendations...</div>
                      <div className="text-xs text-gray-500 mt-1">Processing custom weightage configuration</div>
                    </div>
                  </div>
                ) : (
                  getRecommendedQueue().map((item, index) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 rounded hover:bg-gray-50 transition-all duration-300">
                      <span className={`w-6 h-6 text-white text-xs rounded-full flex items-center justify-center font-medium ${
                        optimizationMode === 'Reliability First' ? 'bg-green-600' :
                        optimizationMode === 'Balanced' ? 'bg-blue-600' :
                        optimizationMode === 'Cost Efficient' ? 'bg-orange-600' :
                        optimizationMode === 'Branding Focus' ? 'bg-purple-600' :
                        'bg-gray-600'
                      }`}>
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{item.id}</div>
                        <div className="text-xs text-gray-500">{item.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">{item.score}</div>
                        <div className={`text-xs px-2 py-1 rounded ${
                          item.priority === 'high' ? 'bg-green-100 text-green-800' :
                          item.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {item.priority}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Conflicts & Alerts */}
            <div className="bg-white rounded-lg border">
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Conflicts & Alerts</h3>
                <span className="text-xs px-2 py-1 bg-red-100 text-red-800 rounded">{conflictsData.length} Issues</span>
              </div>
              <div className="p-4 space-y-3">
                {conflictsData.map((conflict) => (
                  <div key={conflict.id} className="flex items-start gap-3 p-2 rounded border border-red-200 bg-red-50">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{conflict.id}</div>
                      <div className="text-xs text-gray-600">{conflict.issue}</div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      conflict.priority === 'high' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {conflict.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg border">
              <div className="px-4 py-3 border-b">
                <h3 className="font-semibold text-gray-900">Quick Actions</h3>
              </div>
              <div className="p-4 space-y-3">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Download className="w-4 h-4" />
                  Export Plan
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Settings className="w-4 h-4" />
                  Simulate Plan
                </Button>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white justify-center gap-2">
                  <Check className="w-4 h-4" />
                  Approve & Execute
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Optimization Constraints */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Optimization Constraints</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Fitness Certificates</div>
                <div className="text-sm text-gray-600">Rolling-Stock, Signalling, Telecom</div>
              </div>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-orange-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Job Card Status</div>
                <div className="text-sm text-gray-600">IBM Maximo exports</div>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Branding Priorities</div>
                <div className="text-sm text-gray-600">Advertiser SLA compliance</div>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Mileage Balancing</div>
                <div className="text-sm text-gray-600">Equalize component wear</div>
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-yellow-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Cleaning Slots</div>
                <div className="text-sm text-gray-600">Manpower & bay availability</div>
              </div>
            </div>

            <div className="bg-teal-50 p-4 rounded-lg flex items-center gap-3">
              <div className="w-2 h-2 bg-teal-600 rounded-full flex-shrink-0"></div>
              <div>
                <div className="font-medium text-gray-900 mb-1">Stabling Geometry</div>
                <div className="text-sm text-gray-600">Minimize shunting time</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}