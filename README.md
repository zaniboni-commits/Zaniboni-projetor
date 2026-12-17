# Devil for the Nether

Addon completo para **Minecraft Bedrock**: novas criaturas, equipamentos, minério, bioma, estruturas, chefe final (Diabo do Nether) e uma história própria.

> ⚠️ **Nada foi testado dentro do Minecraft ainda.** Os números abaixo medem o que existe nos arquivos.

## 📊 Progresso

```
GERAL                  ████░░░░░░  ~47%

Minério/Núcleo/Bloco   ████████░░   80%
Ferramentas (3)        █████░░░░░   50%
Armadura (4)           ██████████  100%  construída (teste pendente)
Escudo                 ██████░░░░   60%
Arco                   ██████░░░░   60%
Criaturas (3)          ████░░░░░░   40%
Diabo do Nether        ████████░░   80%
Bioma/estruturas       ░░░░░░░░░░    0%
História/diálogos      ░░░░░░░░░░    0%
Animações/sons         ███░░░░░░░   30%
Empacotar/testar       ██░░░░░░░░   20%
```

*Atualizado em 17/12/2026.*

### ✅ Feito
- Minério Núcleo Infernal, Núcleo Infernal e Bloco (receita, luz, geração no Nether)
- Espada, Machado e Picareta Infernais (valores e ícones provisórios)
- Armadura Infernal: itens, receitas, +25% de proteção (25 pts) e durabilidade 2x Netherita e modelo vestido (attachables + texturas provisórias, capacete vestido com chifres em modelo 3D próprio, não testado)
- Hoglin, Esqueleto e Golem Vulcanização: comportamento, modelo simples, textura provisória, animação de andar, drops (Fragmento Vulcânico) e ovos de spawn
- Escudo Infernal (bloqueio por script: segurar + agachar) e Arco Infernal (usa flechas comuns); ícones provisórios
- Diabo do Nether (modelo e textura convertidos do GLB da Meshy): 350 HP, 3 fases (transformação com aumento de tamanho e textura), 5 ataques por script (Bola de Fogo Infernal, Impacto Demoníaco, Raio do Abismo, Teleporte, Voo), apresentação com título e rugido, barra de chefe
- Nomes em pt_BR e en_US

### 🔲 Falta
- Escudo e Arco: modelos/animações finais (não há imagem de referência ainda)
- Modelos/texturas finais das criaturas (os atuais são provisórios) e spawn nas Terras da Ruína
- Diabo do Nether: animações de ataque, sons próprios, cutscene com câmera, arena e spawn (invocação)
- Terras da Ruína, Castelo do Diabo e Arena
- História, diálogos e cutscene
- Animações, sons e efeitos
- Testes no jogo

## 📁 Estrutura
- `Devil_for_the_Nether/Devil_BP` — Behavior Pack
- `Devil_for_the_Nether/Devil_RP` — Resource Pack
- `Devil_for_the_Nether/Devil_Scripts_BP` — Scripts (escudo; depois o chefe). Pack separado
- `referencias/` — imagens de referência aprovadas e comparações do modelo
- `ferramentas/` — scripts que convertem GLB da Meshy em geometria Bedrock
- [`PROGRESSO.md`](PROGRESSO.md) — detalhes do progresso
- [`CONTINUAR.md`](CONTINUAR.md) — pendências e próximos passos
