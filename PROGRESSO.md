# Devil for the Nether — Progresso

Última atualização: 2026-12-17. **Nada foi testado dentro do Minecraft ainda.**

```
GERAL                  ██░░░░░░░░  ~26%

Minério/Núcleo/Bloco   ████████░░   80%
Ferramentas (3)        █████░░░░░   50%
Armadura (4)           █████████░   90%
Escudo                 ░░░░░░░░░░    0%
Arco                   ░░░░░░░░░░    0%
Criaturas (3)          ████░░░░░░   40%
Diabo do Nether        ░░░░░░░░░░    0%
Bioma/estruturas       ░░░░░░░░░░    0%
História/diálogos      ░░░░░░░░░░    0%
Animações/sons         █░░░░░░░░░   10%
Empacotar/testar       ██░░░░░░░░   20%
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
- Imagens de referência aprovadas salvas em `referencias/`.

## Falta
- Armadura: **testar no jogo** (capacete com chifres usa geometria própria `geometry.devil.armor.helmet`; se ficar invisível
  ou torto, trocar a geometria do attachable de volta para `geometry.humanoid.armor.helmet`);
  imunidade do item ao fogo (`minecraft:fire_resistant`, sintaxe não confirmada); resistência a repulsão não existe como componente de data-driven.
- Escudo e Arco.
- Criaturas: modelos/texturas fiéis às referências (08, 09, 10), spawn natural, drop do Hoglin, comportamentos finais.
- Diabo do Nether: 350 HP, 3 fases, 4 ataques, voo, teleporte, transformação.
- Terras da Ruína, Castelo do Diabo, Arena.
- História e diálogos (precisam ser enviados pelo autor).
- Cutscene, rugido, sons, efeitos.
- Ícones/modelos finais das ferramentas; teste de tudo no jogo.
