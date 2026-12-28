# CW3D Studio Web

[Aplicação](https://c7fb69fqfs-gif.github.io/cw3d-studio-web/) · CAD construtivo no navegador, em milímetros, com Z para cima. GitHub Pages serve apenas arquivos estáticos. O navegador precisa de WebGL 2. Os modelos ficam no armazenamento local da origem e não são sincronizados. Exporte JSON para preservar versões.

## Uso

Arraste para orbitar, use dois dedos para zoom e deslocamento. Escolha uma etapa na lista para editar. A posição é a do centro. As rotações em graus seguem X, Y e Z. Cada operação combina a forma com o resultado acumulado. Novo limpa a cena, com opção de desfazer na sessão. O limite é de 60 formas. Em cenas complexas o cálculo pode bloquear a interface.

## Codex

O adaptador WebMCP registra cw3d_model quando disponível. Use {"action":"inspect"} para ler e {"action":"replace","model": ...} para substituir. A presença da API não garante integração direta com o cliente do agente.

Alternativa por automação do navegador ou uso manual — abra Codex, inspecione, preencha Modelo JSON com o objeto abaixo, clique Aplicar modelo e confira as métricas. Use também para restaurar o conteúdo de um arquivo JSON exportado.

    {"color":"#2375df","mat":"Acetinado","light":3,"parts":[{"type":"box","w":40,"d":25,"h":10,"z":5},{"type":"cylinder","op":"subtract","r":4,"h":20,"z":5}]}

Tipos box, sphere e cylinder. Operações union, subtract e intersect. Campos x, y, z, rx, ry, rz. Materiais Acetinado, Metal e Fosco. Luz de 0 a 6. A aparência afeta a visualização e o PNG.

## Intercâmbio

- Fusion — importe STL em mm como malha. STEP experimental usa FACETED_BREP com faces triangulares, sem histórico de recursos ou cavidades internas isoladas. Confirme a importação no CAD de destino.
- OpenSCAD — abra o SCAD gerado e renderize. A discretização de curvas pode variar.
- Anycubic — importe STL em mm ou 3MF de geometria. Confira dimensões, orientação e perfil local. Nenhum comando é enviado à impressora.
- A verificação de pares de arestas não exclui autointerseções. Verifique o sólido no destino antes da fabricação.

## Desenvolvimento

Node 24 e npm. Rode npm ci e depois npx esbuild app.js --bundle --minify --outfile=studio.js. Sirva a pasta em localhost. O bundle versionado dispensa build no Pages. Dependências de produção em THIRD-PARTY.txt. O projeto não acessa a biblioteca de projetos, arquivos locais ou integrações CAD externas.


## Meshy e inspeção de malhas

Em Modelo, escolha Meshy ou abra [o inspetor](https://c7fb69fqfs-gif.github.io/cw3d-studio-web/meshy.html). Selecione ou arraste um GLB 2.0 autocontido. O navegador lê o arquivo em memória. Voltar ao CAD recupera a cena paramétrica local. A seleção de malha é temporária. As dimensões seguem a convenção glTF de metros convertidos para milímetros, com Y vertical. Confira a escala antes de fabricar. O inspetor aceita Meshopt, sem suporte a Draco. Não converte malhas em operações CAD.

O Codex usa o MCP remoto oficial https://mcp.meshy.ai/mcp via OAuth fora do site. Para novos ambientes, registre com codex mcp add meshy_official --url https://mcp.meshy.ai/mcp e conclua o login. Nunca inclua chaves ou links assinados nos arquivos públicos. Consulte get_balance e get_account antes de gerar, enviar referências ou baixar. A geração requer créditos e a exportação depende da conta. Para modelos autorizados, use download_model em GLB e salve a cópia na área de trabalho. Abra o arquivo no inspetor por seleção de arquivo do navegador.

A ferramenta WebMCP cw3d_meshy opera sobre a malha aberta. Use {} para consultar dimensões e contagens ou {"vista":"Perspectiva","acabamento":"Argila"} para conferir os volumes. Vistas Frente, Perfil, Topo e Perspectiva. Acabamentos Original, Argila e Malha. Os mesmos controles estão disponíveis sem WebMCP.

Para recompilar o inspetor após npm ci, execute npx esbuild meshy.js --bundle --minify --outfile=meshy.bundle.js.
