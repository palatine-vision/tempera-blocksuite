const AI_SERVER_URL_KEY = "aiServerUrl";

interface ImportMetaEnv {
  readonly VITE_AI_SERVER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * Получает URL сервера ИИ из localStorage или использует дефолтный из переменных окружения
 */
export function getAiServerUrl(): string {
  if (typeof window !== "undefined" && window.localStorage) {
    const savedUrl = localStorage.getItem(AI_SERVER_URL_KEY);
    if (savedUrl) {
      return savedUrl;
    }
  }
  
  // Используем дефолтный URL из переменных окружения
  const defaultUrl = (import.meta as unknown as ImportMeta).env.VITE_AI_SERVER_URL || "http://localhost:8000";
  return defaultUrl;
}

export const AiAPI = {
  async generate_img(
    _text: string,
    resolutionOrOptions:
      | 'low-res'
      | 'high-res'
      | {
          width: number;
          height: number;
          /**
           * Optional seed to make results reproducible.
           * For mock (picsum), we map it to `random=` query param.
           */
          seed?: number;
        } = 'low-res'
  ) {
    // const baseUrl = getAiServerUrl();
    const width =
      typeof resolutionOrOptions === 'string'
        ? resolutionOrOptions === 'low-res'
          ? 512
          : 1024
        : resolutionOrOptions.width;
    const height =
      typeof resolutionOrOptions === 'string'
        ? resolutionOrOptions === 'low-res'
          ? 512
          : 1024
        : resolutionOrOptions.height;

    const seed =
      typeof resolutionOrOptions === 'string'
        ? undefined
        : resolutionOrOptions.seed;

    // TODO: Заменить на реальный эндпоинт API
    // const url = `${baseUrl}/api/generate?text=${encodeURIComponent(text)}&width=${width}&height=${height}`;
    // Временно используем picsum для демонстрации
    const randomParam =
      typeof seed === 'number' && Number.isFinite(seed)
        ? Math.abs(Math.floor(seed)) % 1_000_000
        : Math.floor(Math.random() * 1000);
    const url = `https://picsum.photos/${width}/${height}?random=${randomParam}`;

    const res = await fetch(url);
    const blob = await res.blob();
    return blob;
  },

  // @ts-ignore remove this ignore after using args
  async generate_img_with_mask(currentImg: string, maskImage: string) {
    // const baseUrl = getAiServerUrl();
    const width = 1024;
    const height = 1024;

    // TODO: Заменить на реальный эндпоинт API
    // const url = `${baseUrl}/api/generate-with-mask`;
    // const res = await fetch(url, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ currentImg, maskImage, width, height })
    // });
    // Временно используем picsum для демонстрации
    const url = `https://picsum.photos/${width}/${height}?random=${Math.floor(Math.random() * 1000)}`;

    const res = await fetch(url);
    const blob = await res.blob();
    return blob;
  },

  // @ts-ignore remove this ignore after using args
  async regenerate_img(blockId: string, prompt: string, resolution: 'low-res' | 'high-res') {
    // const baseUrl = getAiServerUrl();
    const width = resolution === 'low-res' ? 512 : 1024;
    const height = resolution === 'low-res' ? 512 : 1024;

    // TODO: Заменить на реальный эндпоинт API
    // const url = `${baseUrl}/api/regenerate?blockId=${encodeURIComponent(blockId)}&prompt=${encodeURIComponent(prompt)}&width=${width}&height=${height}`;
    // Временно используем picsum для демонстрации
    const url = `https://picsum.photos/${width}/${height}?random=${Math.floor(Math.random() * 1000)}`;

    const res = await fetch(url);
    const blob = await res.blob();
    return blob;
  },

  // @ts-ignore remove this ignore after using args
  async img_to_img(text: string, mask: string[]) {
    // const baseUrl = getAiServerUrl();

    // TODO: Заменить на реальный эндпоинт API
    // const url = `${baseUrl}/api/img-to-img`;
    // const res = await fetch(url, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ text, mask })
    // });
    // Временно используем picsum для демонстрации
    const res = await fetch(`https://picsum.photos/512/512?random=${Math.floor(Math.random() * 1000)}`);
    return await res.blob();
  },

  // @ts-ignore remove this ignore after using args
  async scale_img(image: string | Blob, resolution: { x: number; y: number }) {
    // const baseUrl = getAiServerUrl();

    // TODO: Заменить на реальный эндпоинт API
    // const url = `${baseUrl}/api/scale`;
    // const formData = new FormData();
    // formData.append('image', image instanceof Blob ? image : await fetch(image).then(r => r.blob()));
    // formData.append('width', resolution.x.toString());
    // formData.append('height', resolution.y.toString());
    // const res = await fetch(url, {
    //   method: 'POST',
    //   body: formData
    // });
    // Временно используем picsum для демонстрации
    const res = await fetch(`https://picsum.photos/${resolution.x}/${resolution.y}?random=${Math.floor(Math.random() * 1000)}`);
    return await res.blob();
  },
};
