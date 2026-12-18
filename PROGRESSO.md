# Devil for the Nether — Progresso

Última atualização: 2026-12-17. **Nada foi testado dentro do Minecraft ainda.**

```
GERAL                  ████████░░  ~74%

Minério/Núcleo/Bloco   ████████░░   80%
Ferramentas (3)        █████░░░░░   50%
Armadura (4)           ██████████  100%  construída (teste pendente)
Escudo                 ███████░░░   70%
Arco                   ███████░░░   70%
Criaturas (3)          █████████░   90%
Diabo do Nether        ████████░░   80%
Bioma/estruturas       ██████░░░░   60%
História/diálogos      ███████░░░   70%
Animações/sons         ███░░░░░░░   30%
Empacotar/testar       ████░░░░░░   40%
```

## Feito
- Minério Núcleo Infernal (drop direto), Núcleo Infernal, Bloco (receita 3x3, luz 8).
- Nomes pt_BR/en_US, pack_icon provisório, tag de picareta, geração do minério no Nether.
- Espada, Machado e Picareta Infernais (dano, durabilidade, reparo com Núcleo, receitas).
  Valores **provisórios**: dano 9/11/7, durabilidade 2500 (Netherita = 2031).
- Armadura (4 itens): proteção 4/10/7/4 = 25 (Netherita 20, +25%); durabilidade 814/1184/1110/962 (2x Netherita);
  receitas e reparo com Núcleo. Capacete vestido com chifres (geometria própria, não testada). Modelo vestido (4 attachables + 2 texturas 64x32 no layout vanilla,
  com cruz no peitoral e solas brilhando). Ícones 16x16 e texturas vestidas refeitos a partir das referências aprovadas (pedra rachada com lava, cruz no peitoral,
  faixa laranja e sola marrom nas botas, pés brilhando nas calças); ainda provisórios, sem teste no jogo. Capacete com chifres (imagem 04) confirmado como o aprovado.
- Criaturas (Hoglin, Esqueleto, Golem Vulcanização): entidades com vida, ataque, imunidade ao fogo, resistência a repulsão,
  modelo próprio (caixas), textura procedural provisória, animação de andar, ovos de spawn. Golem e Esqueleto dropam
  Fragmento Vulcânico. Esqueleto atira flechas. Hoglin sem drop definido. **Sem spawn natural** (aguarda o bioma).
- Escudo Infernal: durabilidade 1344, bloqueio via script (Resistência IV ao agachar segurando, gasta 1 de durabilidade por golpe),
  vestível na mão secundária. Arco Infernal: durabilidade 1500, usa flechas comuns, reparo com Núcleo.
  Ícones PROVISÓRIOS (não há referência do arco/escudo). Sem animação de puxar o arco nem modelo 3D.
- Pack `Devil_Scripts_BP` separado (usa `@minecraft/server` 2.7.0, `min_engine_version` 1.21.114 conforme o Bedrock Wiki);
  separado para que, se a versão não bater com o jogo, só ele falhe.
- **Diabo do Nether** (`devil:diabo_nether`): 350 HP, imune a fogo/lava, resistência a repulsão (0.8 → 1.0), ataque corpo a corpo 14/18/24,
  barra de chefe, modelo 3D **convertido do GLB da Meshy** (Infernal Horned Colossus): malha amostrada, 8.586 voxels de casca de 1 unidade (57 de altura),
  juntados em 953 caixas por parte do corpo (body, head, arms, legs, tail1-3), cores copiadas da textura base do GLB.
  Atlas 512x512 com UV explícito por face; 3 versões por fase (lava cresce e esquenta; lava e olhos emissivos).
  Comparações em `referencias/diabo_modelo_*.png`; scripts em `ferramentas/`.
  Limites: resolução de 1 unidade (mais grosseira que a Meshy); pose de repouso fixa (braços/pernas giram em bloco ao animar);
  orientação esquerda/direita não confirmada no jogo; chifres e cauda em degraus de voxels.
  Fases por vida (>66%, >33%, abaixo): eventos `devil:fase_2/3` mudam tamanho (1.0/1.15/1.35), velocidade, dano e textura.
  Scripts (`Devil_Scripts_BP/scripts/boss.js`): Bola de Fogo (todas as fases), Teleporte e Impacto Demoníaco (fase 2+),
  Raio do Abismo e Voo (fase 3), título + rugido na apresentação, mensagem na morte. Drop provisório: 6-10 Núcleos + 8-16 Fragmentos.
  Lógica simulada em Node com API falsa (fases e ataques disparam); **não** rodado no Minecraft.
- Imagens de referência aprovadas salvas em `referencias/`.

## Falta
- Armadura: (construída) **testar no jogo** (capacete com chifres usa geometria própria `geometry.devil.armor.helmet`; se ficar invisível
  ou torto, trocar a geometria do attachable de volta para `geometry.humanoid.armor.helmet`);
  imunidade do item ao fogo (`minecraft:fire_resistant`, sintaxe não confirmada); resistência a repulsão não existe como componente de data-driven.
- Escudo e Arco: referências visuais, modelo 3D, animação de puxar o arco.
- Diabo: animações de ataque/voo, sons próprios, cutscene com câmera, arena/invocação, valores de balanceamento.
- Criaturas: modelos/texturas fiéis às referências (08, 09, 10), spawn natural, drop do Hoglin, comportamentos finais.
- Diabo do Nether: 350 HP, 3 fases, 4 ataques, voo, teleporte, transformação.
- Terras da Ruína, Castelo do Diabo, Arena.
- História e diálogos (precisam ser enviados pelo autor).
- Cutscene, rugido, sons, efeitos.
- Ícones/modelos finais das ferramentas; teste de tudo no jogo.
