# Para continuar (handoff)

Contexto: addon Bedrock `devil:`. Código em `Devil_for_the_Nether/` (Devil_BP e Devil_RP).
Referências visuais aprovadas em `referencias/` (não substituir). Ver `PROGRESSO.md`.

## Perguntas em aberto (precisam de resposta)
1. ~~Qual capacete é o aprovado?~~ **Resolvido (17/12):** o capacete com chifres (`referencias/04_capacete_chifres.jpg`).
   Peitoral = `03`, botas = `01`, calças = recorte do conjunto `02`.
2. ~~`09` é o Esqueleto Vulcanização?~~ **Resolvido (17/12):** sim. Referências: Diabo = `11`, Golem = `10`, Esqueleto = `09`, Hoglin = `08`.
3. Qual versão do Bedrock está instalada? (`min_engine_version` está em 1.21.0, provisória.)
4. Valores de dano/durabilidade das ferramentas estão ok? (provisórios)
5. Texto da história e dos diálogos (precisa ser enviado; não foi recuperado).

## Novo
9. Para as criaturas (Golem, Esqueleto, Hoglin): enviar os GLB **reduzidos** da Meshy (abaixo de 25 MB, ou anexar no chat). Os scripts de conversão estão em `ferramentas/`.
8. Valores do chefe estão provisórios (dano 14/18/24, drops, recargas dos ataques). Ajustar se quiser.
6. Enviar imagens de referência do **arco** e do **escudo** (não havia nenhuma; os ícones atuais são inventados por mim).
7. O pack de scripts usa `@minecraft/server` 2.7.0; confirmar se a versão do jogo aceita.

## Próximos passos sugeridos
1. Testar a v0.1.x no jogo (nomes, mineração, drop, geração no Nether, receitas, ferramentas).
2. Armadura em 80%: itens, stats e modelo vestido (padrão) prontos. Capacete vestido com chifres feito (geometria própria, NÃO testada). Falta testar no jogo; se falhar, voltar o attachable do capacete para `geometry.humanoid.armor.helmet`.
3. Criaturas já existem (provisórias). Falta modelo/textura fiéis às referências, spawn e drop do Hoglin.
4. Diabo do Nether: feito (provisório, ver PROGRESSO.md). Falta animações de ataque, sons, cutscene, arena, invocação e balanceamento.
5. Bioma/estruturas, história, animações e sons.

## Regras do projeto
- Não substituir modelos/capacete/itens já aprovados.
- Não declarar algo concluído sem verificar os arquivos e testar no Minecraft.


## Atualização (17/12/2026, noite)
- Criadas: `structures/devil/*.mcstructure`, `biomes/terras_da_ruina.biome.json`, `fogs/terras_da_ruina_fog.json`, `scripts/historia.js`.
- Comandos de teste: `/scriptevent devil:guerreiro` e `devil:aldeao` (invoca NPCs), `devil:castelo` (teleporta ao castelo), `devil:reset`. Fluxo: carta -> guerreiro -> mapa -> portal -> castelo -> arena -> chefe.
- Falas da história são RASCUNHO (objeto TEXTOS em historia.js). Enviar o texto original para substituir.
- Riscos não testados: ordem dos índices do .mcstructure, formato do bioma/névoa na sua versão do jogo, se o Castelo é gerado em local de terreno válido no Nether, `structure load` com `tickingarea`.
- Golem = arquivo "Molten Golem"; Esqueleto = "Lava Golem"; Hoglin = "Magma Boar" (Meshy).
- Adicionado `spawn_rules` dos 3 mobs (bioma Terras da Ruína) e o arquivo `Devil_for_the_Nether_v0.7.mcaddon` na raiz (instala os 3 packs; ative os três no mundo).
- v0.7: aldeia medieval (`structures/devil/aldeia_medieval.mcstructure`, criada perto do jogador no primeiro spawn ou com `/scriptevent devil:aldeia`), NPCs nela, animações de criaturas (usam `variable.attack_time`, não testado).
- v0.7: aldeia a 1200 blocos a leste (constante DIST_ALDEIA), altura do chão detectada com getTopmostBlock; a carta informa as coordenadas.
- v0.7: história completa em rascunho (carta, Kaelen, aldeões por estágio, falas do Diabo, epílogo). Ver HISTORIA.md.
- v0.7: moradores com nomes e falas próprias (pergunta opcional à Berta: agachar + interagir); ícones do arco e do escudo feitos das imagens de referência (referencias/12_arco.png, 13_escudo.png). Modelo 3D/animação de puxar o arco e o escudo na mão ainda não existem.
- v0.7: música. `Devil_RP/sounds/sound_definitions.json` + `sounds/music/*.ogg` (geradas por código, simples; trocáveis por qualquer .ogg de mesmo nome), `scripts/musica.js` (toca por proximidade: castelo = ruína; chefe = batalha; repete ao fim; `/scriptevent devil:musica` liga/desliga por jogador). Risco: não testado se o `playsound` com categoria "music" respeita o controle de volume Música; formato OGG gerado pelo encoder nativo do ffmpeg.
