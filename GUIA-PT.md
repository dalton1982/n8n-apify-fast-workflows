# Cinco avaliações de exemplo, dois alertas úteis

[Baixe o exemplo 02](./offline/02-app-review-triage.json) pelo botão de download do arquivo no GitHub. Importe o JSON em uma instância do n8n, execute manualmente e abra o último nó. O exemplo usa dados fictícios e funciona sem conta da Apify.

A primeira avaliação relata um erro e tem duas estrelas. A segunda repete a primeira. A terceira usa o mesmo identificador em outro aplicativo. A quarta tem cinco estrelas e a última não relata erro nem cobrança. Sobram dois itens. O fluxo não envia mensagens.

Para conferir o filtro, troque app2 por app1 no nó **Sample records** e execute de novo. Desta vez deve sobrar apenas um item. Em uma execução manual o histórico não persiste entre testes. Para acompanhar avaliações novas, o fluxo agendado mantém até 5 mil chaves após execuções ativas bem-sucedidas.

## Experimente por tarefa

| Tarefa | Testar com dados fictícios | Conectar dados reais | Preço-base por mil eventos |
| --- | --- | --- | --- |
| Conferir e-mails do domínio da empresa | [Teste 01](./offline/01-company-email-screening.json) | [Contatos e triagem](./n8n-templates/01-b2b-lead-enrichment-email-verifier.json) | US$ 2,50 por mil domínios mais US$ 1 por mil endereços |
| Separar problemas em avaliações de apps | [Teste 02](./offline/02-app-review-triage.json) | [iOS e Android](./n8n-templates/02-ios-android-reviews-bug-monitor.json) | US$ 0,50 por mil avaliações |
| Preparar documentação para busca por IA | [Teste 03](./offline/03-prepare-text-for-retrieval.json) | [Markdown](./n8n-templates/03-website-sitemap-to-rag-chunks.json) | US$ 1 por mil páginas |
| Priorizar renovação de certificados | [Teste 07](./offline/07-tls-and-registration-deadlines.json) | [Domínios e TLS](./n8n-templates/07-domain-tls-expiry-monitor.json) | US$ 1,50 por mil consultas |

O teste 01 exclui e-mails de terceiros e exige resultado válido com pelo menos 75 pontos. A triagem não garante entrega. No 03, uma página com erro e um trecho em branco são descartados. No 07, compare os prazos do domínio e do certificado separadamente. Uma data desconhecida pede revisão.

Os seis exemplos rodaram no n8n 3.6.5, em uma instância isolada sem rede. A simulação serve para testar os filtros. A qualidade da coleta precisa ser conferida nas suas fontes.

## Antes de usar dados reais

A Engnio mantém estes exemplos e cobra pelo uso dos robôs na [Apify](https://apify.com/engnio). Confira o preço atual e use dados autorizados. As demonstrações [04](./offline/04-rank-contact-candidates.json) e [05](./offline/05-format-a-meeting-brief.json) são apenas simulações.

1. Importe o fluxo da coluna de dados reais e mantenha a agenda desligada.
2. Crie uma credencial HTTP Header Auth no n8n. Use o nome Authorization e, no valor, a palavra Bearer, um espaço e seu token. Selecione a credencial em todos os nós HTTP. O 01 tem dois.
3. Confira a amostra e o limite de eventos pagos de US$ 0,10 por chamada. A execução do 01 pode fazer duas chamadas. Custos da plataforma podem ser adicionais. Filtrar alertas repetidos não evita nova cobrança de coleta.
4. Revise a saída e os dados brutos armazenados no histórico antes de compartilhar. Remova credenciais, registros pessoais e dados fixados de qualquer arquivo exportado.
5. Use o [tutorial com código](./tutorials/review-alerts.md) para testar o filtro com sua própria fonte. Se quiser propor uma melhoria, [descreva seu caso de uso](https://github.com/dalton1982/n8n-apify-fast-workflows/issues/new) com informações fictícias.

[Versão em inglês e links dos robôs](./README.md)
