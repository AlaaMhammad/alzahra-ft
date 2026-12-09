import { useState } from 'react';
import { Order } from '../App';
import { Calendar, Clock, Users, MapPin, FileText, UtensilsCrossed, PartyPopper, GraduationCap, Salad } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      case 'in-progress':
        return 'bg-gradient-to-r from-red-500 to-red-600 text-white';
      case 'pending':
        return 'bg-gradient-to-r from-rose-400 to-rose-500 text-white';
      case 'cancelled':
        return 'bg-gray-400 text-white';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد المراجعة';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'home-meals':
        return 'وجبات منزلية';
      case 'party-catering':
        return 'طبخ للحفلات';
      case 'cooking-classes':
        return 'دروس طبخ';
      case 'event-food':
        return 'طعام فعاليات';
      case 'healthy-meals':
        return 'وجبات صحية';
      default:
        return 'خدمة طبخ';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'home-meals':
        return <UtensilsCrossed className="w-8 h-8 text-white" />;
      case 'party-catering':
        return <PartyPopper className="w-8 h-8 text-white" />;
      case 'cooking-classes':
        return <GraduationCap className="w-8 h-8 text-white" />;
      case 'event-food':
        return <Users className="w-8 h-8 text-white" />;
      case 'healthy-meals':
        return <Salad className="w-8 h-8 text-white" />;
      default:
        return <UtensilsCrossed className="w-8 h-8 text-white" />;
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 p-4 pb-24" dir="rtl">
      {/* Header with Logo */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
            🥘
          </div>
          <div>
            <h1 className="text-gray-900 text-xl font-bold">حجوزاتي</h1>
            <p className="text-sm text-gray-600">جميع حجوزاتك في مكان واحد</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 bg-white/60 backdrop-blur-sm p-2 rounded-2xl">
          <button
            onClick={() => setActiveFilter('all')}
            className={`flex-1 py-3 rounded-xl font-medium transition-all ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-red-50'
            }`}
          >
            الكل ({orders.length})
          </button>
          <button
            onClick={() => setActiveFilter('in-progress')}
            className={`flex-1 py-3 rounded-xl font-medium transition-all ${
              activeFilter === 'in-progress'
                ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-red-50'
            }`}
          >
            نشط ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
          </button>
          <button
            onClick={() => setActiveFilter('completed')}
            className={`flex-1 py-3 rounded-xl font-medium transition-all ${
              activeFilter === 'completed'
                ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-red-50'
            }`}
          >
            مكتمل ({orders.filter(o => o.status === 'completed').length})
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-12 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-red-600" />
            </div>
            <h3 className="text-gray-900 font-bold mb-2">لا توجد حجوزات</h3>
            <p className="text-gray-600 text-sm">
              {activeFilter === 'all' 
                ? 'لم تقم بأي حجوزات بعد. ابدأ أول حجز الآن!' 
                : `لا توجد حجوزات ${activeFilter === 'completed' ? 'مكتملة' : 'نشطة'} حالياً`}
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="w-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border-2 border-red-100"
            >
              {/* Top Section with Gradient */}
              <div className="w-full bg-gradient-to-r from-red-500 via-red-600 to-red-700 p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div className="text-white">
                      <h3 className="font-bold text-lg">{getServiceName(order.serviceType)}</h3>
                      <p className="text-xs text-red-100">رقم الطلب: #{order.id}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-xl text-sm font-medium ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
              </div>

              {/* Details Section */}
              <div className="p-5 bg-gradient-to-br from-red-50/50 to-white space-y-3">
                <div className="space-y-3 w-full">
                  <div className="flex items-center gap-3 text-sm bg-white/80 rounded-xl p-3 border border-red-100 w-full">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">التاريخ</p>
                      <p className="text-gray-900 font-medium">{order.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm bg-white/80 rounded-xl p-3 border border-red-100 w-full">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">الوقت</p>
                      <p className="text-gray-900 font-medium">{order.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm bg-white/80 rounded-xl p-3 border border-red-100 w-full">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">عدد الأشخاص</p>
                      <p className="text-gray-900 font-medium">{order.numberOfPeople} أشخاص</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm bg-white/80 rounded-xl p-3 border border-red-100 w-full">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">المدة</p>
                      <p className="text-gray-900 font-medium">{order.duration}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm bg-white/80 rounded-xl p-3 border border-red-100 w-full">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 mb-1">العنوان</p>
                    <p className="text-gray-900 text-sm">{order.address}</p>
                  </div>
                </div>

                {order.notes && (
                  <div className="flex items-start gap-2 text-sm pt-2 border-t border-red-100">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">ملاحظات</p>
                      <p className="text-gray-700 text-sm">{order.notes}</p>
                    </div>
                  </div>
                )}

                {/* Price & Actions */}
                <div className="flex items-center justify-between pt-3 border-t-2 border-red-100">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">الإجمالي</p>
                    <p className="text-2xl font-bold text-red-700">{order.price} ر.س</p>
                  </div>
                  {order.status === 'completed' && (
                    <button
                      onClick={() => onReorder(order)}
                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-md hover:shadow-lg"
                    >
                      إعادة الطلب
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}