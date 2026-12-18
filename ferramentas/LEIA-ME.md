# Ferramentas: modelo 3D (GLB da Meshy) para geometria Bedrock em caixas

Usadas para o Diabo do Nether (arquivo "Infernal_Horned_Colossus ... reduced.glb", cerca de 28 MB, NAO incluido no repositorio).

Para Golem, Esqueleto e Hoglin: `glb_para_voxels.py <pasta> modelo.glb saida.npz <altura>` (altura em unidades: Golem 44, Esqueleto 32, Hoglin 24) e depois `voxels_para_mob.py <golem|esqueleto|javali> saida.npz <Devil_RP> <previa>`. Nos arquivos da Meshy: "Molten Golem" = Golem, "Lava Golem" = Esqueleto, "Magma Boar" = Hoglin.

1. `python3 glb_para_voxels.py <pasta_das_ferramentas> modelo.glb saida_voxels.npz`
   Le a malha (inclusive dados intercalados), amostra a superficie, copia a cor da textura base e gera voxels de 1 unidade
   (57 unidades de altura). Preenche o interior.
2. `python3 voxels_para_bedrock.py saida_voxels.npz <Devil_RP> <pasta_previa>`
   Junta voxels em caixas por parte do corpo (body, head, arms, legs, tail1-3), gera o atlas de textura (3 fases)
   e escreve `models/entity/devil_diabo.geo.json` com UV explicito por face.

Requer Python com numpy e Pillow. Os limiares de parte do corpo (cabeca, bracos, pernas, cauda) estao no inicio do passo 2
e foram ajustados para o Diabo; outras criaturas precisam de outros limiares e pivos.

Musica: `python3 gerar_musica.py <pasta_wav> <Devil_RP/sounds/music>` sintetiza as duas faixas (ruina e diabo) com numpy e converte para OGG com ffmpeg. Sao faixas geradas por codigo (simples); podem ser trocadas por qualquer .ogg com o mesmo nome.
