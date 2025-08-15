import { useEdgeWorker } from '@cloudflare/workers-react';
import { GeoIP } from '@edge-compute/geo';

export default function EdgeComputeStats() {
  const { data: edgeStats } = useEdgeWorker(
    async (request, env) => {
      const geo = new GeoIP(request);
      const statsKey = `stats::${geo.country}::${geo.city}`;
      const stats = await env.STATS_KV.get(statsKey);
      
      return new Response(stats, {
        headers: { 'Content-Type': 'application/json' }
      });
    },
    { cache: 'edge-cache' }
  );

  return (
    <EdgeLocationContext>
      {edgeStats ? (
        <VectorMap 
          data={edgeStats}
          projection="geoMercator"
          topology="/world-110m.json"
        />
      ) : (
        <EdgeLoadingIndicator regions={5} />
      )}
    </EdgeLocationContext>
  );
}