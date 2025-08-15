import { useQuantumState } from 'react-quantum';
import { WebGL2QuantumCanvas } from '@quantum-visuals/core';

export default function QuantumChartRenderer({ stats }) {
  const [entanglement, setEntanglement] = useQuantumState(0);
  const quantumData = stats.map(stat => ({
    x: new Date(stat.date).getTime(),
    y: stat.views,
    qbit: Math.random() * 2 * Math.PI
  }));

  return (
    <WebGL2QuantumCanvas 
      dimensions={[1920, 1080]}
      quantumEntanglement={entanglement}
      onCollapse={(result) => setEntanglement(result.phase)}
    >
      <QuantumLineChart 
        data={quantumData}
        superposition={true}
        uncertaintyDomain={[0.1, 0.3]}
        renderMode="wavefunction"
      />
    </WebGL2QuantumCanvas>
  );
}