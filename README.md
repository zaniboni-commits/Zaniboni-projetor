# Devil for the Nether

Addon completo para **Minecraft Bedrock**: novas criaturas, equipamentos, minério, bioma, estruturas, chefe final (Diabo do Nether) e uma história própria.

> ⚠️ **Nada foi testado dentro do Minecraft ainda.** Os números abaixo medem o que existe nos arquivos.

## 📊 Progresso

```
GERAL                  ████████░░  ~78%

Minério/Núcleo/Bloco   ████████░░   80%
Ferramentas (3)        █████░░░░░   50%
Armadura (4)           ██████████  100%  construída (teste pendente)
Escudo                 ███████░░░   70%
Arco                   ███████░░░   70%
Criaturas (3)          █████████░   90%
Diabo do Nether        ████████░░   80%
Bioma/estruturas       ██████░░░░   60%
História/diálogos      ███████░░░   70%
Animações/sons         █████░░░░░   50%
Empacotar/testar       ████░░░░░░   40%
```

*Atualizado em 17/12/2026.*

### ✅ Feito
- Minério Núcleo Infernal, Núcleo Infernal e Bloco (receita, luz, geração no Nether)
- Espada, Machado e Picareta Infernais (valores e ícones provisórios)
- Armadura Infernal: itens, receitas, +25% de proteção (25 pts) e durabilidade 2x Netherita e modelo vestido (attachables + texturas provisórias, capacete vestido com chifres em modelo 3D próprio, não testado)
- Hoglin, Esqueleto e Golem Vulcanização: comportamento, modelo e textura convertidos dos GLB da Meshy, animação de andar, drops (Fragmento Vulcânico) e ovos de spawn
- Escudo Infernal (bloqueio por script: segurar + agachar) e Arco Infernal (usa flechas comuns); ícones provisórios
- Diabo do Nether (modelo e textura convertidos do GLB da Meshy): 350 HP, 3 fases (transformação com aumento de tamanho e textura), 5 ataques por script (Bola de Fogo Infernal, Impacto Demoníaco, Raio do Abismo, Teleporte, Voo), apresentação com título e rugido, barra de chefe
- Estruturas geradas (`.mcstructure`): Castelo do Diabo, Arena e Portal; bioma Terras da Ruína com névoa
- Aldeia medieval (estrutura com praça, poço e 6 casas) criada ao entrar no mundo; animações próprias de andar e atacar para as 3 criaturas (não testadas)
- História (rascunho): Carta do Pai, Guerreiro Sobrevivente, Mapa do Castelo (abre o portal), viagem ao castelo, chefe invocado na arena
- Música: 2 faixas (Terras da Ruína e luta contra o Diabo), com opção de desligar (`/scriptevent devil:musica`)
- Nomes em pt_BR e en_US

### 🔲 Falta
- Escudo e Arco: modelos/animações finais (não há imagem de referência ainda)
- Criaturas: (animações próprias feitas; spawn nas Terras da Ruína já configurado, não testado)
- Diabo do Nether: animações de ataque, sons próprios, cutscene com câmera, arena e spawn (invocação)
- Terras da Ruína, Castelo e Arena: refinar interiores, geração natural (hoje é por script) e testar
- História: substituir o rascunho pelo texto original (se existir) e cutscene com câmera
- Animações, sons e efeitos
- Testes no jogo

## 📁 Estrutura
- `Devil_for_the_Nether/Devil_BP` — Behavior Pack
- `Devil_for_the_Nether/Devil_RP` — Resource Pack
- `Devil_for_the_Nether/Devil_Scripts_BP` — Scripts (escudo; depois o chefe). Pack separado
- `referencias/` — imagens de referência aprovadas e comparações do modelo
- `ferramentas/` — scripts que convertem GLB da Meshy em geometria Bedrock
- [`PROGRESSO.md`](PROGRESSO.md) — detalhes do progresso
- [`HISTORIA.md`](HISTORIA.md) — história e fluxo dos diálogos
- [`CONTINUAR.md`](CONTINUAR.md) — pendências e próximos passos
