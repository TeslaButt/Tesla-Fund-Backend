import Fastify from 'fastify';

// Mock DB integration
const campaignsDb = [
  { id: '1', title: 'Solar Roof Initiative', goal: 100000, pledged: 50000, milestone: 1 },
  { id: '2', title: 'Next-Gen Battery Research', goal: 500000, pledged: 10000, milestone: 0 }
];

const server = Fastify({
  logger: true
});

server.get('/api/campaigns', async (request, reply) => {
  return campaignsDb;
});

server.get('/api/campaigns/:id', async (request, reply) => {
  const { id } = request.params as { id: string };
  const campaign = campaignsDb.find(c => c.id === id);
  if (campaign) {
    return campaign;
  }
  reply.code(404).send({ error: 'Campaign not found' });
});

const start = async () => {
  try {
    await server.listen({ port: 3001, host: '0.0.0.0' });
    console.log('Tesla-Fund API is running on port 3001');
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
