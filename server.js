import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: '10mb' }));

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

app.post('/api/ai-chat', async (req, res) => {
  try {
    const { messages, systemPrompt } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const allMessages = [];
    if (systemPrompt) {
      allMessages.push({ role: 'system', content: systemPrompt });
    }
    allMessages.push(...messages);

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const stream = await openai.chat.completions.create({
      model: 'gpt-5-mini',
      messages: allMessages,
      stream: true,
      max_completion_tokens: 8192,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    console.error('AI chat error:', err);
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: 'AI request failed' })}\n\n`);
      res.end();
    } else {
      res.status(500).json({ error: 'AI request failed' });
    }
  }
});

app.post('/api/ai-email', async (req, res) => {
  try {
    const { serviceName, amount, billingCycle, email, subscriptionId } = req.body;
    if (!serviceName) {
      return res.status(400).json({ error: 'serviceName is required' });
    }

    const prompt = `Write a polite, professional cancellation request email for a ${billingCycle} subscription to ${serviceName} costing $${amount}. The subscriber's email is ${email || 'the registered account email'}. Subscription ID if applicable: ${subscriptionId || 'N/A'}. Include a clear subject line, request immediate cancellation, ask for a confirmation email, and thank them for the service. Format it as a complete email with Subject, greeting, body, and sign-off. Keep it concise but professional.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-5-mini',
      messages: [{ role: 'user', content: prompt }],
      max_completion_tokens: 600,
    });

    const emailText = response.choices[0]?.message?.content || '';
    res.json({ email: emailText });
  } catch (err) {
    console.error('AI email error:', err);
    res.status(500).json({ error: 'Failed to generate email' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));
app.use('/src', express.static(path.join(__dirname, 'src')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SubSentinel AI server running on port ${PORT}`);
});
