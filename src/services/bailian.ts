import EventSource from 'react-native-sse';
import { APP_ID, sk_key } from '@env';

const BASE_URL = 'https://dashscope.aliyuncs.com/api/v1/apps';
const API_KEY = sk_key;
type CustomSSEEvents = 'done' | 'result' | 'output';

export async function* streamBailian(prompt: string) {
  const url = `${BASE_URL}/${APP_ID}/completion`;

  const requestBody = {
    input: {
      prompt: prompt,
      // 如果你有历史对话，可以加 session_id: sessionId,
    },
    parameters: {
      incremental_output: true, // ★ 必须设为 true，尤其开了思考模式
      enable_thinking: false, // ★ 先关闭思考模式测试（思考模式很容易卡）
      // temperature: 0.7,
      // top_p: 0.8,
    },
    // debug: { enable: true } // 调试时可以打开
  };

  console.log('发送请求体:', JSON.stringify(requestBody, null, 2));

  const es = new EventSource<CustomSSEEvents>(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
      'X-DashScope-SSE': 'enable', // 必须
      Accept: 'text/event-stream',
    },
    body: JSON.stringify(requestBody),
    debug: true,
    pollingInterval: 0,
  });

  let isFinished = false;
  const queue: string[] = [];
  let resolveNext: (() => void) | null = null;
  const finish = () => {
    if (!isFinished) {
      isFinished = true;
      if (resolveNext) resolveNext();
    }
  };

  const handlePayload = (source: string, rawData: string) => {
    console.log(`收到 SSE ${source}:`, rawData);

    if (!rawData || rawData === '' || rawData === '[DONE]') {
      finish();
      return;
    }

    try {
      const data = JSON.parse(rawData);

      let textChunk = '';
      if (data.output?.text) textChunk = data.output.text;
      else if (data.output?.content) textChunk = data.output.content;
      else if (data.text) textChunk = data.text;

      if (data.output?.thinking) {
        console.log('思考中:', data.output.thinking);
      }

      if (textChunk) {
        queue.push(textChunk);
        if (resolveNext) resolveNext();
      }

      if (data.output?.finish_reason && data.output.finish_reason !== 'null') {
        finish();
      }
    } catch (e) {
      console.error('JSON 解析失败:', e, rawData);
    }
  };

  es.addEventListener('open', () => {
    console.log('✅ SSE 连接已建立');
  });

  es.addEventListener('done', (event: any) => {
    console.log('SSE done:', event);
    finish();
  });

  es.addEventListener('close', (event: any) => {
    console.log('SSE close:', event);
    finish();
  });

  es.addEventListener('message', (event: any) => {
    handlePayload('message', event.data);
  });

  es.addEventListener('result', (event: any) => {
    handlePayload('result', event.data);
  });

  es.addEventListener('output', (event: any) => {
    handlePayload('output', event.data);
  });

  es.addEventListener('error', (event: any) => {
    console.error('SSE Error 详细信息:', JSON.stringify(event, null, 2));
    finish();
  });

  const timeoutId = setTimeout(() => {
    if (!isFinished) {
      console.log('SSE 超时，主动结束');
      finish();
      es.close();
    }
  }, 15000);

  // Generator 逻辑
  try {
    while (true) {
      if (queue.length > 0) {
        yield queue.shift()!;
      } else if (isFinished) {
        break;
      } else {
        await new Promise<void>(r => {
          resolveNext = r;
        });
      }
    }
  } finally {
    clearTimeout(timeoutId);
    es.close();
  }
}
