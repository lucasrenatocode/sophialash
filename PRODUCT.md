# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Mulheres no Brasil (DDD 81, Pernambuco) que descobrem a Sophia pelo Instagram ou por indicação, quase sempre no celular. Elas já sabem que querem extensão de cílios; a dúvida real é qual técnica combina com o olhar delas, quanto custa e quanto tempo leva. A ação final é uma conversa no WhatsApp.

## Product Purpose
Site de Sophia Ellen, lash designer autônoma, atendimento somente com hora marcada. Sucesso é a visitante escolher uma técnica, entender o valor de aplicação e manutenção e abrir o WhatsApp com a mensagem pronta.

## Positioning
Catálogo próprio de 13 técnicas (Volumes, Mega Volumes e Volumes Internacionais) fotografadas em trabalhos reais da Sophia, com preço de aplicação e de manutenção à vista.

## Operating Context
Agendamento acontece por WhatsApp. Sinal de 30% com comprovante confirma o horário. Manutenção a cada 15 a 21 dias. Remoção R$ 45,00. Sem acompanhantes ou crianças. Não faz manutenção em serviço de outra profissional.

## Capabilities and Constraints
- Stack existente: React 19 + TypeScript + Vite + CSS Modules + framer-motion + react-icons. Mantida.
- Formulário "Solicitar Agendamento" monta mensagem e abre o WhatsApp (wa.me). Sem backend. Mantido.
- Dados de serviços vivem em `src/data/content.ts`; a Sophia cadastra novos volumes internacionais aos poucos (array GRINGO_SERVICES). O catálogo precisa aceitar grupos vazios ou com um item.
- Endereço ainda a confirmar (placeholder do cliente).
- Inconsistência a confirmar com a cliente: manutenção "a partir de R$ 50" no texto, mas a menor manutenção da tabela é R$ 65.

## Brand Commitments
Nome "Sophia Ellen", função "Lash Designer", Instagram @sophiaellenlash, WhatsApp (81) 9427-7271. Textos comerciais, preços, durações e políticas são da cliente e não mudam.

## Evidence on Hand
- Fotos reais: 13 close-ups de técnicas, 3 retratos da Sophia (`src/assets/images`, cópias otimizadas em `src/assets/photos`).
- Não há depoimentos reais, fotos de antes e depois, fotos do espaço nem texto de bio. Nada disso deve ser inventado.
- Os números "100%" e "5.0" da faixa antiga não têm fonte; foram removidos.

## Product Principles
1. A foto do trabalho convence; o texto só informa preço e prazo.
2. Preço e duração sempre visíveis ao escolher, nunca escondidos.
3. Celular primeiro: um polegar escolhe a técnica e chama no WhatsApp.
4. Nada inventado: sem depoimentos, métricas ou promessas que a cliente não forneceu.

## Accessibility & Inclusion
Português do Brasil. Contraste AA, foco visível, navegação por teclado, `prefers-reduced-motion`.

<!-- Nota: PRODUCT.md inferido do briefing e do código, sem rodada de perguntas; o pedido do usuário foi executar direto. -->
