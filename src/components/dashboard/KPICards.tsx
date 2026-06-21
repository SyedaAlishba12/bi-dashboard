import React from 'react';
import KPICard, { type KPICardProps } from './KPICard';
import type { KPIData } from '../../types';

type KPICardsProps = {
  data: KPIData;
};

const KPICards: React.FC<KPICardsProps> = ({ data }) => {
  const cards: KPICardProps[] = [
    {
      title: 'Total Revenue',
      value: `$${data.totalRevenue.toLocaleString()}`,
      icon: '💰',
      trend: data.monthlyGrowth,
      color: 'blue',
    },
    {
      title: 'Total Customers',
      value: data.totalCustomers.toLocaleString(),
      icon: '👥',
      color: 'green',
    },
    {
      title: 'Total Orders',
      value: data.totalOrders.toLocaleString(),
      icon: '📦',
      color: 'purple',
    },
    {
      title: 'Conversion Rate',
      value: `${data.conversionRate}%`,
      icon: '📈',
      color: 'orange',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <KPICard key={card.title} {...card} />
      ))}
    </div>
  );
};

export default KPICards;