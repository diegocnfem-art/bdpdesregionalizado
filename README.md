# bdpdesregionalizado

Base de dados do PDES regionalizado e painel do questionário SER v5.14.

## Painel

**https://diegocnfem-art.github.io/bdpdesregionalizado/**

O painel ([index.html](index.html)) mostra a parte quantificável das respostas da aba `Respostas_5.14`:
posição da regional, regional mais vulnerável, avaliação das secretarias (1 a 5), eixos do PDES,
canais de demanda e de comunicação, fator de desigualdade, percepção do PDES e descentralização.
Há filtro por regional.

Os dados publicados ([data/respostas_ser_5_14.json](data/respostas_ser_5_14.json)) **não contêm**
identificação dos servidores (horário, e-mail, vínculo, liderança, tempo de SER, vínculo anterior)
nem respostas abertas.

### Atualizar os dados

1. Exporte os valores da aba `Respostas_5.14` (intervalo `A:EO`) no formato JSON da API
   `spreadsheets.values.get` para um arquivo, por exemplo `valores.json`.
2. Rode `node scripts/extrair_respostas.js valores.json`.
3. Faça commit de `data/respostas_ser_5_14.json`.

## Dados

- `data/indicadores PDES regionalizados relativos novo tratamento_final.csv`
- `data/indicadores municipais conslidados relativos e absolutos.csv`
