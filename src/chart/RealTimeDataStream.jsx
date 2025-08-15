import React, { useState, useEffect } from 'react';
import { useSubscription, gql } from '@apollo/client';
import { Line } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
import 'chartjs-adapter-date-fns';
import { WebSocketLink } from '@apollo/client/link/ws';
import { SubscriptionClient } from 'subscriptions-transport-ws';
import { throttle } from 'lodash';
import { format } from 'date-fns';

Chart.register(...registerables);

const STATS_SUBSCRIPTION = gql`
  subscription OnViewCountUpdated($blogId: ID!) {
    viewCountUpdated(blogId: $blogId) {
      timestamp
      count
    }
  }
`;

export default function RealTimeDataStream({ blogId }) {
  const [dataPoints, setDataPoints] = useState([]);
  const wsClient = new SubscriptionClient('wss://api.yourblog.io/graphql', {
    reconnect: true,
    connectionParams: { authToken: localStorage.getItem('token') }
  });

  const { data, error } = useSubscription(STATS_SUBSCRIPTION, {
    variables: { blogId },
    client: wsClient
  });

  useEffect(() => {
    if (data?.viewCountUpdated) {
      setDataPoints(prev => [...prev, {
        x: new Date(data.viewCountUpdated.timestamp),
        y: data.viewCountUpdated.count
      }].slice(-100)); // Keep last 100 points
    }
  }, [data]);

  const throttledRender = throttle(() => {
    // Force re-render at 60fps max
  }, 16);

  return (
    <div>
      <Line
        data={{
          datasets: [{
            label: 'Real-Time Views',
            data: dataPoints,
            borderColor: 'rgba(75, 192, 192, 1)',
            tension: 0.4,
          }]
        }}
        options={{
          responsive: true,
          scales: {
            x: { type: 'time' },
            y: { beginAtZero: true }
          },
          animation: {
            duration: 0, // Disable animations for real-time
            onProgress: throttledRender
          }
        }}
      />
      {error && <div className="error">{error.message}</div>}
    </div>
  );
}