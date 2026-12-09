import { useState, useEffect } from 'react';
import { Home, Calendar, User, ClipboardList } from 'lucide-react';
import { useNavigate } from 'react-router';
import { LoginScreen } from '../components/LoginScreen';
import { ForgotPassword } from '../components/ForgotPassword';
import { ServiceSelection } from '../components/ServiceSelection';
import { OrderForm } from '../components/OrderForm';
import { OrderHistory } from '../components/OrderHistory';
import { Profile } from '../components/Profile';
import { SignUp } from '../components/SignUp';
import { AccountInfo } from '../components/AccountInfo';
import { Help } from '../components/Help';
import { Privacy } from '../components/Privacy';
import { HomeScreen } from '../components/HomeScreen';
import { Terms } from '../components/Terms';
import { DeleteAccountModal } from '../components/DeleteAccountModal';
import { ServiceType, Order, User as UserType } from '../App';

type Screen = 'login' | 'forgot-password' | 'signup' | 'home' | 'service' | 'order' | 'history' | 'profile' | 'account-info' | 'help' | 'privacy' | 'terms' | 'delete-account';

export function AppContainer() {
  const navigate = useNavigate();
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [user, setUser] = useState<UserType | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('alzahra_user');
    const savedOrders = localStorage.getItem('alzahra_orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentScreen('home');
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // حفظ المستخدم في localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('alzahra_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('alzahra_user');
    }
  }, [user]);

  // حفظ الطلبات في localStorage
  useEffect(() => {
    localStorage.setItem('alzahra_orders', JSON.stringify(orders));
  }, [orders]);

  const handleLogin = (loggedInUser: UserType) => {
    setUser(loggedInUser);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
    setOrders([]);
    localStorage.removeItem('alzahra_user');
    localStorage.removeItem('alzahra_orders');
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (order: Order) => {
    setOrders([...orders, order]);
    setCurrentScreen('history');
  };

  const handleSignUp = (newUser: UserType) => {
    setUser(newUser);
    setCurrentScreen('home');
  };

  const handleDeleteAccount = () => {
    setUser(null);
    setOrders([]);
    setCurrentScreen('login');
    localStorage.removeItem('alzahra_user');
    localStorage.removeItem('alzahra_orders');
  };

  const renderScreen = () => {
    if (currentScreen === 'login') {
      return (
        <LoginScreen 
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => setCurrentScreen('privacy')}
          onTerms={() => setCurrentScreen('terms')}
          onBackToWebsite={() => navigate('/')}
        />
      );
    }

    if (currentScreen === 'forgot-password') {
      return (
        <ForgotPassword 
          onBack={() => setCurrentScreen('login')}
        />
      );
    }

    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp}
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => setCurrentScreen('privacy')}
          onTerms={() => setCurrentScreen('terms')}
        />
      );
    }

    if (currentScreen === 'privacy') {
      return (
        <Privacy onBack={() => setCurrentScreen(user ? 'profile' : 'login')} />
      );
    }

    if (currentScreen === 'terms') {
      return (
        <Terms onBack={() => setCurrentScreen(user ? 'profile' : 'login')} />
      );
    }

    if (currentScreen === 'delete-account' && user) {
      return (
        <DeleteAccountModal
          user={user}
          onConfirm={handleDeleteAccount}
          onCancel={() => setCurrentScreen('account-info')}
        />
      );
    }

    if (!user) {
      return (
        <LoginScreen 
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => setCurrentScreen('privacy')}
          onTerms={() => setCurrentScreen('terms')}
        />
      );
    }

    if (currentScreen === 'home') {
      return (
        <HomeScreen 
          user={user}
          orders={orders}
          onServiceSelect={handleServiceSelect}
        />
      );
    }

    if (currentScreen === 'service') {
      return (
        <ServiceSelection
          onSelectService={handleServiceSelect}
          onBack={() => setCurrentScreen('home')}
        />
      );
    }

    if (currentScreen === 'order' && selectedService) {
      return (
        <OrderForm
          serviceType={selectedService}
          onSubmit={handleOrderSubmit}
          onBack={() => setCurrentScreen('service')}
        />
      );
    }

    if (currentScreen === 'history') {
      return (
        <OrderHistory
          orders={orders}
          onBack={() => setCurrentScreen('home')}
        />
      );
    }

    if (currentScreen === 'profile') {
      return (
        <Profile
          user={user}
          onLogout={handleLogout}
          onAccountInfo={() => setCurrentScreen('account-info')}
          onHelp={() => setCurrentScreen('help')}
          onPrivacy={() => setCurrentScreen('privacy')}
          onTerms={() => setCurrentScreen('terms')}
          onBack={() => setCurrentScreen('home')}
        />
      );
    }

    if (currentScreen === 'account-info') {
      return (
        <AccountInfo
          user={user}
          onUpdateUser={setUser}
          onBack={() => setCurrentScreen('profile')}
          onDeleteAccount={() => setCurrentScreen('delete-account')}
        />
      );
    }

    if (currentScreen === 'help') {
      return (
        <Help onBack={() => setCurrentScreen('profile')} />
      );
    }

    return <HomeScreen user={user} orders={orders} onServiceSelect={handleServiceSelect} />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderScreen()}
      
      {user && !['login', 'forgot-password', 'signup', 'privacy', 'terms', 'delete-account', 'account-info', 'help'].includes(currentScreen) && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
          <div className="max-w-md mx-auto px-4">
            <div className="flex justify-around items-center py-3">
              <button
                onClick={() => setCurrentScreen('home')}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all group ${
                  currentScreen === 'home' ? 'bg-red-500' : ''
                }`}
              >
                <div className={`p-2 rounded-lg transition-all ${
                  currentScreen === 'home' 
                    ? 'bg-red-600' 
                    : 'bg-red-100 group-hover:bg-red-200'
                }`}>
                  <Home className={`w-5 h-5 transition-all ${
                    currentScreen === 'home' ? 'text-white' : 'text-red-600'
                  }`} />
                </div>
                <span className={`text-xs transition-all ${
                  currentScreen === 'home' ? 'text-white font-medium' : 'text-gray-600'
                }`}>
                  الرئيسية
                </span>
              </button>

              <button
                onClick={() => setCurrentScreen('service')}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all group ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'bg-red-500' : ''
                }`}
              >
                <div className={`p-2 rounded-lg transition-all ${
                  currentScreen === 'service' || currentScreen === 'order'
                    ? 'bg-red-600' 
                    : 'bg-red-100 group-hover:bg-red-200'
                }`}>
                  <span className={`text-2xl transition-all ${
                    currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-red-600'
                  }`}>🥘</span>
                </div>
                <span className={`text-xs transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white font-medium' : 'text-gray-600'
                }`}>
                  احجز
                </span>
              </button>

              <button
                onClick={() => setCurrentScreen('history')}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all group ${
                  currentScreen === 'history' ? 'bg-red-500' : ''
                }`}
              >
                <div className={`p-2 rounded-lg transition-all ${
                  currentScreen === 'history' 
                    ? 'bg-red-600' 
                    : 'bg-red-100 group-hover:bg-red-200'
                }`}>
                  <ClipboardList className={`w-5 h-5 transition-all ${
                    currentScreen === 'history' ? 'text-white' : 'text-red-600'
                  }`} />
                </div>
                <span className={`text-xs transition-all ${
                  currentScreen === 'history' ? 'text-white font-medium' : 'text-gray-600'
                }`}>
                  طلباتي
                </span>
              </button>

              <button
                onClick={() => setCurrentScreen('profile')}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all group ${
                  currentScreen === 'profile' ? 'bg-red-500' : ''
                }`}
              >
                <div className={`p-2 rounded-lg transition-all ${
                  currentScreen === 'profile' 
                    ? 'bg-red-600' 
                    : 'bg-red-100 group-hover:bg-red-200'
                }`}>
                  <User className={`w-5 h-5 transition-all ${
                    currentScreen === 'profile' ? 'text-white' : 'text-red-600'
                  }`} />
                </div>
                <span className={`text-xs transition-all ${
                  currentScreen === 'profile' ? 'text-white font-medium' : 'text-gray-600'
                }`}>
                  الملف
                </span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}