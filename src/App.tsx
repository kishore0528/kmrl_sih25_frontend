import { useState } from 'react';
import { Check, Info, Calendar, X, Grid3X3, BarChart3, Wrench, Award, Palette, Loader2, Shield, Settings, Eye, Lock, User, LogOut, ChevronDown } from 'lucide-react';
import kmrlLogo from 'figma:asset/3d269cc23e88cfdeab63ae71c9863712f8895b58.png';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { FleetOverview } from './components/FleetOverview';
import { InductionPlanner } from './components/InductionPlanner';
import { MaintenanceManagement } from './components/MaintenanceManagement';
import { FitnessCertificates } from './components/FitnessCertificates';
import { TrainShunting } from './components/TrainShunting';
import { BrandingLiveryManagement } from './components/BrandingLiveryManagement';

type UserRole = 'admin' | 'depot_manager' | 'station_controller' | null;

export default function App() {
  const [currentView, setCurrentView] = useState<'role_selection' | 'login_form' | 'dashboard' | 'fleet' | 'induction' | 'maintenance' | 'fitness' | 'shunting' | 'branding'>('role_selection');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [showCredentials, setShowCredentials] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRefreshing(false);
    
    toast.success("Dashboard refreshed successfully", {
      description: "All data has been updated with the latest information.",
      duration: 3000,
    });
  };

  const handleFleetOverviewClick = () => {
    setCurrentView('fleet');
  };

  const handleInductionPlannerClick = () => {
    setCurrentView('induction');
  };

  const handleMaintenanceClick = () => {
    setCurrentView('maintenance');
  };

  const handleFitnessClick = () => {
    setCurrentView('fitness');
  };

  const handleTrainShuntingClick = () => {
    setCurrentView('shunting');
  };

  const handleBrandingClick = () => {
    setCurrentView('branding');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setCurrentView('login_form');
    setLoginError('');
    setLoginForm({ username: '', password: '' });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Demo credentials for each role
    const credentials = {
      admin: { username: 'admin@kmrl.com', password: 'admin123' },
      depot_manager: { username: 'depot@kmrl.com', password: 'depot123' },
      station_controller: { username: 'station@kmrl.com', password: 'station123' }
    };

    const roleCredentials = credentials[selectedRole!];
    
    if (loginForm.username === roleCredentials.username && loginForm.password === roleCredentials.password) {
      setUserRole(selectedRole);
      setCurrentView('dashboard');
      
      const roleNames = {
        admin: 'Admin / OCC Supervisor',
        depot_manager: 'Depot Manager',
        station_controller: 'Station Controller'
      };
      
      toast.success(`Welcome, ${roleNames[selectedRole!]}`, {
        description: "You have been successfully logged in to KMRL TIPS.",
        duration: 3000,
      });
    } else {
      setLoginError('Invalid username or password. Please check your credentials.');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setSelectedRole(null);
    setCurrentView('role_selection');
    setShowCredentials(false);
    setLoginForm({ username: '', password: '' });
    setLoginError('');
    toast.success("Logged out successfully", {
      description: "You have been logged out of KMRL TIPS.",
      duration: 3000,
    });
  };

  const handleBackToRoleSelection = () => {
    setSelectedRole(null);
    setCurrentView('role_selection');
    setLoginError('');
    setLoginForm({ username: '', password: '' });
  };

  // Role Selection Page
  if (currentView === 'role_selection') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white px-6 py-6 border-b">
          <div className="flex items-center justify-center gap-3">
            <img 
              src={kmrlLogo} 
              alt="KMRL Logo" 
              className="w-16 h-16 object-contain"
            />
            <div className="text-center">
              <h1 className="text-xl font-bold text-gray-900">KMRL TIPS</h1>
              <p className="text-sm text-gray-600">Train Induction Planning & Scheduling</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 py-12">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Select Role to Continue</h2>
            <p className="text-lg text-gray-600">Secure role-based access for operations and insights</p>
          </div>

          {/* Role Cards */}
          <div className="max-w-5xl mx-auto grid grid-cols-3 gap-8 mb-12">
            {/* Admin / OCC Supervisor */}
            <Card className="p-8 bg-green-50 border-green-200 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => handleRoleSelect('admin')}>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Admin / OCC</h3>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Supervisor</h3>
                <p className="text-sm text-gray-600 mb-6">Full Access – Control all modules</p>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Select Role
                </Button>
              </div>
            </Card>

            {/* Depot Manager */}
            <Card className="p-8 bg-orange-50 border-orange-200 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => handleRoleSelect('depot_manager')}>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-200 transition-colors">
                  <Settings className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Depot Manager</h3>
                <p className="text-sm text-gray-600 mb-2">Restricted Access –</p>
                <p className="text-sm text-gray-600 mb-6">Maintenance & Ops only</p>
                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                  Select Role
                </Button>
              </div>
            </Card>

            {/* Station Controller */}
            <Card className="p-8 bg-blue-50 border-blue-200 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => handleRoleSelect('station_controller')}>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Eye className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Station Controller</h3>
                <p className="text-sm text-gray-600 mb-2">Read-Only – View KPIs &</p>
                <p className="text-sm text-gray-600 mb-6">alerts</p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Select Role
                </Button>
              </div>
            </Card>
          </div>

          {/* Demo Credentials Section */}
          <div className="max-w-4xl mx-auto">
            <Card className="p-6 bg-blue-50 border-blue-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-blue-900">Demo Login Credentials</h3>
                <Button 
                  variant="outline" 
                  onClick={() => setShowCredentials(!showCredentials)}
                  className="text-blue-600 border-blue-300 hover:bg-blue-100"
                >
                  {showCredentials ? 'Hide Credentials' : 'Show Credentials'}
                </Button>
              </div>
              
              <p className="text-sm text-blue-700 mb-4">
                Click "Show Credentials" to view demo login information for each role.
              </p>

              {showCredentials && (
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-green-700 mb-2">Admin / OCC Supervisor</h4>
                    <p className="text-sm text-gray-600">Username: admin@kmrl.com</p>
                    <p className="text-sm text-gray-600">Password: admin123</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-orange-700 mb-2">Depot Manager</h4>
                    <p className="text-sm text-gray-600">Username: depot@kmrl.com</p>
                    <p className="text-sm text-gray-600">Password: depot123</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-blue-700 mb-2">Station Controller</h4>
                    <p className="text-sm text-gray-600">Username: station@kmrl.com</p>
                    <p className="text-sm text-gray-600">Password: station123</p>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Footer */}
          <div className="max-w-4xl mx-auto mt-8 text-center">
            <div className="flex items-center justify-center gap-2 text-gray-500">
              <Lock className="w-4 h-4" />
              <span className="text-sm">Role-based access ensures data security & accountability</span>
            </div>
          </div>
        </div>
        <Toaster />
      </div>
    );
  }

  // Login Form Page
  if (currentView === 'login_form') {
    const roleInfo = {
      admin: { title: 'Admin / OCC Supervisor', color: 'green', icon: Shield },
      depot_manager: { title: 'Depot Manager', color: 'orange', icon: Settings },
      station_controller: { title: 'Station Controller', color: 'blue', icon: Eye }
    };

    const info = roleInfo[selectedRole!];
    const IconComponent = info.icon;

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white px-6 py-6 border-b">
          <div className="flex items-center justify-center gap-3">
            <img 
              src={kmrlLogo} 
              alt="KMRL Logo" 
              className="w-8 h-8 object-contain"
            />
            <div className="text-center">
              <h1 className="text-xl font-bold text-gray-900">KMRL TIPS</h1>
              <p className="text-sm text-gray-600">Train Induction Planning & Scheduling</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 py-12">
          <div className="max-w-md mx-auto">
            {/* Role Info Card */}
            <Card className={`p-6 bg-${info.color}-50 border-${info.color}-200 mb-8`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 bg-${info.color}-100 rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-6 h-6 text-${info.color}-600`} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{info.title}</h2>
                  <p className="text-sm text-gray-600">Login to access KMRL TIPS</p>
                </div>
              </div>
            </Card>

            {/* Login Form */}
            <Card className="p-8 bg-white">
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    id="username"
                    type="email"
                    value={loginForm.username}
                    onChange={(e) => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your password"
                    required
                  />
                </div>

                {loginError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-700">{loginError}</p>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className={`w-full bg-${info.color}-600 hover:bg-${info.color}-700 text-white`}
                >
                  Sign In
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <Button 
                  variant="outline" 
                  onClick={handleBackToRoleSelection}
                  className="text-gray-600 hover:text-gray-900"
                >
                  ← Back to Role Selection
                </Button>
              </div>
            </Card>

            {/* Demo Credentials Hint */}
            <Card className="mt-6 p-4 bg-blue-50 border-blue-200">
              <h3 className="text-sm font-semibold text-blue-900 mb-2">Demo Credentials</h3>
              <div className="text-sm text-blue-700">
                <p><strong>Username:</strong> {selectedRole === 'admin' ? 'admin@kmrl.com' : selectedRole === 'depot_manager' ? 'depot@kmrl.com' : 'station@kmrl.com'}</p>
                <p><strong>Password:</strong> {selectedRole === 'admin' ? 'admin123' : selectedRole === 'depot_manager' ? 'depot123' : 'station123'}</p>
              </div>
            </Card>
          </div>
        </div>
        <Toaster />
      </div>
    );
  }

  if (currentView === 'fleet') {
    return <FleetOverview onBack={handleBackToDashboard} />;
  }

  if (currentView === 'induction') {
    return <InductionPlanner onBack={handleBackToDashboard} />;
  }

  if (currentView === 'maintenance') {
    return <MaintenanceManagement onBack={handleBackToDashboard} />;
  }

  if (currentView === 'fitness') {
    return <FitnessCertificates onBack={handleBackToDashboard} />;
  }

  if (currentView === 'shunting') {
    return <TrainShunting onBack={handleBackToDashboard} />;
  }

  if (currentView === 'branding') {
    return <BrandingLiveryManagement onBack={handleBackToDashboard} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-4">
          <img 
            src={kmrlLogo} 
            alt="KMRL Metro Logo" 
            className="w-10 h-10 object-contain"
          />
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Metro Train Dashboard</h1>
            <p className="text-sm text-gray-600">Kochi Metro Rail Limited</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          {/* Refresh Button */}
          <Button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
          >
            {isRefreshing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Refreshing...
              </>
            ) : (
              'Refresh'
            )}
          </Button>

          {/* User Dropdown */}
          <DropdownMenu open={isUserDropdownOpen} onOpenChange={setIsUserDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-1 cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {userRole === 'admin' && 'Admin / OCC Supervisor'}
                      {userRole === 'depot_manager' && 'Depot Manager'}
                      {userRole === 'station_controller' && 'Station Control Officer'}
                    </div>
                    <div className="text-sm text-gray-600">
                      {userRole === 'admin' && 'admin@kmrl.com'}
                      {userRole === 'depot_manager' && 'depot@kmrl.com'}
                      {userRole === 'station_controller' && 'station@kmrl.com'}
                    </div>
                    <div className="mt-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ${
                        userRole === 'admin' ? 'bg-green-100 text-green-800' :
                        userRole === 'depot_manager' ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {userRole === 'admin' && 'Admin Access'}
                        {userRole === 'depot_manager' && 'Depot Manager Access'}
                        {userRole === 'station_controller' && 'Read-Only Access'}
                      </span>
                    </div>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-gray-600 cursor-default">
                <div className="flex flex-col w-full">
                  <div className="text-sm font-medium">Session Information</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Login Time: 8:35:42 pm<br />
                    Session ID: {userRole === 'admin' ? 'ADM-2025-001' : userRole === 'depot_manager' ? 'DPT-2025-001' : 'STC-2025-001'}
                  </div>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white rounded-lg py-16 px-8 mb-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Intelligent Train Induction Planning</h2>
          <p className="text-blue-100 text-lg max-w-4xl mx-auto">
            Algorithm-driven decision support for 25 four-car trainsets with real-time optimization across six critical variables
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Fleet Availability</div>
                <div className="text-3xl font-bold text-green-600">92.8%</div>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Punctuality KPI</div>
                <div className="text-3xl font-bold text-blue-600">99.2%</div>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Active Trainsets</div>
                <div className="text-3xl font-bold text-gray-900">23/25</div>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-2">Maintenance Queue</div>
                <div className="text-3xl font-bold text-red-600">2</div>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <X className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* System Modules */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">System Modules</h3>
          <div className="grid grid-cols-3 gap-6">
            {/* Fleet Overview - All roles can access */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleFleetOverviewClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Grid3X3 className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Fleet Overview</h3>
                  <p className="text-sm text-blue-600 mb-3">Real-time trainset status</p>
                  <p className="text-sm text-gray-600">
                    Monitor all 25 trainsets with live status, location, and operational metrics in a unified dashboard view.
                  </p>
                </div>
              </div>
            </Card>

            {/* Induction Planner - Admin and Depot Manager only */}
            {(userRole === 'admin' || userRole === 'depot_manager') && (
              <Card 
                className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
                onClick={handleInductionPlannerClick}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Induction Planner</h3>
                    <p className="text-sm text-green-600 mb-3">AI-driven scheduling</p>
                    <p className="text-sm text-gray-600">
                      Algorithm-based decision support for nightly induction planning with multi-objective optimization.
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Maintenance - Admin and Depot Manager only */}
            {(userRole === 'admin' || userRole === 'depot_manager') && (
              <Card 
                className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
                onClick={handleMaintenanceClick}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Maintenance</h3>
                    <p className="text-sm text-orange-600 mb-3">Predictive maintenance</p>
                    <p className="text-sm text-gray-600">
                      Track maintenance schedules, work orders, and IBL operations with real-time bay occupancy status.
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Fitness Certificates - All roles can access */}
            <Card 
              className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleFitnessClick}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Fitness Certificates</h3>
                  <p className="text-sm text-purple-600 mb-3">Compliance monitoring</p>
                  <p className="text-sm text-gray-600">
                    Monitor fitness certificate status across Rolling Stock, Signalling, and Telecom departments.
                  </p>
                </div>
              </div>
            </Card>

            {/* Branding - Admin only */}
            {userRole === 'admin' && (
              <Card 
                className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
                onClick={handleBrandingClick}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                    <Palette className="w-6 h-6 text-pink-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Branding</h3>
                    <p className="text-sm text-pink-600 mb-3">Wrap exposure tracking</p>
                    <p className="text-sm text-gray-600">
                      Manage exterior wrap exposure hours and advertiser SLA compliance tracking.
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Train Shunting - Admin and Depot Manager only */}
            {(userRole === 'admin' || userRole === 'depot_manager') && (
              <Card 
                className="p-6 bg-white cursor-pointer hover:shadow-lg transition-shadow"
                onClick={handleTrainShuntingClick}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-teal-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Train Shunting</h3>
                    <p className="text-sm text-teal-600 mb-3">Movement optimization</p>
                    <p className="text-sm text-gray-600">
                      Real-time depot layout monitoring with optimized shunting operations for minimal movement time.
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Access Restricted Message for Station Controller */}
            {userRole === 'station_controller' && (
              <Card className="p-6 bg-gray-50 border-gray-200 col-span-3">
                <div className="text-center py-8">
                  <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Limited Access</h3>
                  <p className="text-gray-500">
                    As a Station Controller, you have read-only access to Fleet Overview and Fitness Certificates for monitoring purposes.
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">System Online</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Real-time Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">2 Alerts</span>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Last updated: 8:38:34 pm
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
}