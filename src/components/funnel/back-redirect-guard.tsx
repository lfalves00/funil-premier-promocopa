'use client';

import { useEffect } from 'react';

interface BackRedirectGuardProps {
  /** URL absoluta pra onde mandar o usuário se ele apertar "voltar" no browser. */
  url: string;
}

/**
 * Back-redirect: intercepta o botão "Voltar" do navegador na tela atual
 * e leva o usuário pra `url` (oferta de recuperação) em vez de deixar
 * ele sair do funil.
 *
 * Como funciona:
 * 1. Empilha 2 entradas no `history` apontando pra mesma URL atual.
 *    Precisa de 2 porque o browser ignora o primeiro pushState quando
 *    a ação "voltar" vem da gesture nativa em alguns mobile browsers.
 * 2. Quando o usuário aperta voltar, `popstate` dispara.
 * 3. Setamos `location.href` pro destino, propagando o querystring
 *    atual (utms, fbclid, gclid etc) pra não perder o tracking.
 *
 * O handler é registrado dentro de `useEffect` e removido no unmount —
 * assim ele só funciona enquanto o usuário está nesta tela específica.
 * Sem isso, o `window.onpopstate` "vazaria" pra outras rotas do app.
 *
 * Uso:
 *   <BackRedirectGuard url="https://premierfcapp.com/bd" />
 */
export function BackRedirectGuard({ url }: BackRedirectGuardProps) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const cleanUrl = url.trim();
    const target =
      cleanUrl +
      (cleanUrl.indexOf('?') > 0 ? '&' : '?') +
      document.location.search.replace('?', '');

    history.pushState({}, '', location.href);
    history.pushState({}, '', location.href);

    const previousHandler = window.onpopstate;
    window.onpopstate = function () {
      setTimeout(function () {
        location.href = target;
      }, 1);
    };

    return () => {
      window.onpopstate = previousHandler;
    };
  }, [url]);

  return null;
}
