import React from 'react';
import { Package, Truck, MapPin, CheckCircle, Clock } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingProps {
  orders: Order[];
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ orders }) => {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'preparing':
        return { icon: Package, color: 'text-orange-500', bg: 'bg-orange-50', text: 'Préparation en cours' };
      case 'shipped':
        return { icon: Truck, color: 'text-blue-500', bg: 'bg-blue-50', text: 'Expédiée' };
      case 'in-transit':
        return { icon: MapPin, color: 'text-purple-500', bg: 'bg-purple-50', text: 'En transit' };
      case 'delivered':
        return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', text: 'Livrée' };
      default:
        return { icon: Clock, color: 'text-gray-500', bg: 'bg-gray-50', text: 'En attente' };
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case 'preparing': return 25;
      case 'shipped': return 50;
      case 'in-transit': return 75;
      case 'delivered': return 100;
      default: return 0;
    }
  };

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Aucune commande</h2>
          <p className="text-gray-600">Vous n'avez pas encore passé de commande.</p>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Suivi de mes commandes</h2>
        <p className="text-gray-600">Suivez l'état de vos commandes en temps réel</p>
      </div>

      <div className="space-y-6">
        {orders.map(order => {
          const statusInfo = getStatusInfo(order.status);
          const StatusIcon = statusInfo.icon;
          
          return (
            <div key={order.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Commande #{order.id}
                    </h3>
                    <p className="text-gray-600">
                      Passée le {order.createdAt.toLocaleDateString('fr-FR')}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Numéro de suivi: {order.trackingNumber}
                    </p>
                  </div>
                  
                  <div className="mt-4 md:mt-0">
                    <div className={`inline-flex items-center px-4 py-2 rounded-full ${statusInfo.bg}`}>
                      <StatusIcon className={`h-5 w-5 ${statusInfo.color} mr-2`} />
                      <span className={`font-medium ${statusInfo.color}`}>
                        {statusInfo.text}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Progression</span>
                    <span className="text-sm text-gray-500">{getProgressPercentage(order.status)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${getProgressPercentage(order.status)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3 mb-6">
                  {order.items.map(item => (
                    <div key={item.product.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                        <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">
                          {(item.product.price * item.quantity).toFixed(2)}€
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping Address & Total */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Adresse de livraison</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>{order.shippingAddress.fullName}</p>
                      <p>{order.shippingAddress.address}</p>
                      <p>{order.shippingAddress.postalCode} {order.shippingAddress.city}</p>
                      <p>{order.shippingAddress.phone}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <h4 className="font-semibold text-gray-900 mb-2">Total de la commande</h4>
                    <p className="text-2xl font-bold text-blue-600">{order.total.toFixed(2)}€</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTracking;