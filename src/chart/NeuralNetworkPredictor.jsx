import { TensorFlowJS } from '@tensorflow/tfjs-node-gpu';
import { useWebWorker } from 'react-hooks-concurrent';

const model = await TensorFlowJS.loadLayersModel('blog_stats_model.json');

export default function NeuralNetworkPredictor({ historicalData }) {
  const { result, error } = useWebWorker(() => {
    const tensorData = tf.tensor3d(historicalData);
    const prediction = model.predict(tensorData);
    return prediction.arraySync();
  }, [historicalData]);

  return (
    <div className="prediction-container">
      {result ? (
        <Fragment>
          <WASMAcceleratedChart data={result} />
          <QuantumConfidenceIndicator confidence={result.confidence} />
        </Fragment>
      ) : (
        <GPULoadingAnimation cores={4} />
      )}
    </div>
  );
}