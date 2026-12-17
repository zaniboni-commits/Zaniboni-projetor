# Devil for the Nether — Bedrock / Etapa 1 (v0.1.1)

## O que existe
- Minério Núcleo Infernal (entrega 1 Núcleo Infernal refinado ao minerar).
- Núcleo Infernal (item) e Bloco de Núcleo Infernal (receita 3x3, emite luz).
- Behavior Pack e Resource Pack ligados por dependência.

## Mudanças desta versão (v0.1.1)
- Nomes em pt_BR e en_US (antes os blocos apareciam com nome técnico).
- pack_icon.png nos dois packs (ícone provisório).
- Tag de picareta nos dois blocos.
- Geração do minério no Nether: veios de 1 bloco em netherrack, Y 10-110, 10 tentativas por chunk (valores iniciais, a ajustar).
- Versão dos packs 0.1.1 e dependência alinhada.

## NÃO TESTADO NO MINECRAFT
- JSONs validados só sintaticamente.
- Verificar no jogo: nomes, mineração com picareta, drop, geração no Nether (feature rule pode precisar de ajuste), receita, luz do bloco.
- `min_engine_version` 1.21.0 é provisória; ajustar à versão instalada.

## Em desenvolvimento (não testado)
- Espada, Machado e Picareta Infernais (valores e ícones provisórios).

- Armadura Infernal (4 peças): proteção total 25, durabilidade 2x Netherita. Sem modelo vestido ainda.

- Hoglin, Esqueleto e Golem Vulcanização + Fragmento Vulcânico (modelos e texturas provisórios, sem spawn natural; use os ovos de spawn).

- Escudo e Arco Infernais (provisórios). O bloqueio do escudo está em `Devil_Scripts_BP` (ative esse pack também).

- Diabo do Nether (ovo de spawn no criativo; precisa do pack de scripts ativo para os ataques e as fases por script).

## Ainda não existe
Terras da Ruína, modelo da armadura vestida, história, animações e sons.

## Instalação
Compacte cada pasta (Devil_BP e Devil_RP) em .mcpack, ou coloque nas pastas development_behavior_packs / development_resource_packs. Ative os dois no mundo.
