export type Lang = 'es' | 'en';

export function homePath(lang: Lang): '/' | '/en/' {
  return lang === 'en' ? '/en/' : '/';
}

export function hechoPorPath(lang: Lang): '/hecho-por/' | '/en/made-by/' {
  return lang === 'en' ? '/en/made-by/' : '/hecho-por/';
}
