// fallpx-sdk-api · Express HTTP wrapper around fallpx-sdk-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'fallpx-sdk', version: '1.0.0' }));

app.post('/openDB', async (req, res) => {
  try {
    const { openDB } = await import('@ai-native-solutions/fallpx-sdk-sdk');
    const out = typeof openDB === 'function' ? await openDB(req.body) : { error: 'openDB not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/setKV', async (req, res) => {
  try {
    const { setKV } = await import('@ai-native-solutions/fallpx-sdk-sdk');
    const out = typeof setKV === 'function' ? await setKV(req.body) : { error: 'setKV not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/getKV', async (req, res) => {
  try {
    const { getKV } = await import('@ai-native-solutions/fallpx-sdk-sdk');
    const out = typeof getKV === 'function' ? await getKV(req.body) : { error: 'getKV not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/addHistory', async (req, res) => {
  try {
    const { addHistory } = await import('@ai-native-solutions/fallpx-sdk-sdk');
    const out = typeof addHistory === 'function' ? await addHistory(req.body) : { error: 'addHistory not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/loadHistory', async (req, res) => {
  try {
    const { loadHistory } = await import('@ai-native-solutions/fallpx-sdk-sdk');
    const out = typeof loadHistory === 'function' ? await loadHistory(req.body) : { error: 'loadHistory not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/clearHistory', async (req, res) => {
  try {
    const { clearHistory } = await import('@ai-native-solutions/fallpx-sdk-sdk');
    const out = typeof clearHistory === 'function' ? await clearHistory(req.body) : { error: 'clearHistory not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('fallpx-sdk-api listening on :' + PORT));
