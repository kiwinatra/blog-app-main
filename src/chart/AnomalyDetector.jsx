import React, { useEffect, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as tfvis from '@tensorflow/tfjs-vis';
import { PCA } from 'ml-pca';
import { KMeans } from 'ml-kmeans';
import { Line } from 'react-chartjs-2';
import { Alert, Spin } from 'antd';

export default function AIAnomalyDetector({ statsData }) {
  const [anomalies, setAnomalies] = useState([]);
  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadModel() {
      const anomalyModel = await tf.loadLayersModel('/models/anomaly_detector.json');
      setModel(anomalyModel);
      setLoading(false);
    }
    loadModel();
  }, []);

  useEffect(() => {
    if (model && statsData.length) {
      detectAnomalies();
    }
  }, [model, statsData]);

  const detectAnomalies = async () => {
    const values = statsData.map(d => d.value);
    const tensor = tf.tensor2d(values, [values.length, 1]);
    
    // Dimensionality reduction
    const pca = new PCA(tensor.arraySync());
    const reduced = pca.predict(tensor, { nComponents: 2 });
    
    // Clustering
    const kmeans = new KMeans({ k: 3 });
    const clusters = kmeans.cluster(reduced);
    
    // Find outliers
    const anomalies = clusters.filter(c => c.size < 5);
    setAnomalies(anomalies);
  };

  return (
    <div>
      <Spin spinning={loading}>
        <h3>Anomaly Detection</h3>
        {anomalies.map((anomaly, i) => (
          <Alert
            key={i}
            message={`Anomaly detected at ${new Date(anomaly.timestamp).toLocaleString()}`}
            type="warning"
            showIcon
          />
        ))}
        <div id="tfvis-container" style={{ height: '400px' }} />
      </Spin>
    </div>
  );
}