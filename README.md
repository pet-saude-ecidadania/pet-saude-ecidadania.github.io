# Prevencao em saude, com caminho claro

REA digital do grupo PET-Saude Informacao e Saude Digital - PET-Saude e-Cidadania. O material apresenta informacoes breves sobre cuidados preventivos, sinais de atencao e caminhos de acesso pelo Sistema Unico de Saude.

O site foi pensado para leitura rapida, linguagem direta e navegacao simples, sem substituir consulta com profissional de saude.

## Como abrir

Por ser um site estatico, basta abrir `index.html` no navegador.

Para testar com servidor local:

```bash
python3 -m http.server 4173
```

Depois acesse:

```text
http://localhost:4173/
```

## Estrutura

```text
.
├── index.html
├── cuidados.html
├── acesso.html
├── duvidas.html
├── referencias.html
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── app.js
    ├── images/
    │   ├── brand/
    │   └── hero/
    └── icons/
        └── healthicons/
```

## Paginas

- `index.html`: entrada do REA e caminhos principais.
- `cuidados.html`: cuidados preventivos por situacao e sinais de atencao.
- `acesso.html`: UBS, Meu SUS Digital e Disque Saude/OuvSUS 136.
- `duvidas.html`: perguntas frequentes e busca local.
- `referencias.html`: fontes oficiais usadas no conteudo.

## Fontes de conteudo

As fontes de saude e acesso ficam concentradas em `referencias.html`, com links oficiais do INCA e do Ministerio da Saude.

## Usabilidade e acessibilidade

Decisoes aplicadas no REA:

- linguagem direta e explicacao de siglas;
- navegacao curta e consistente;
- link de pular para o conteudo;
- titulos hierarquicos;
- contraste validado automaticamente;
- imagens decorativas marcadas sem texto alternativo redundante;
- busca simples nas duvidas frequentes.

## Licencas

Este repositorio usa licencas diferentes para partes diferentes do material. Veja [LICENSE.md](LICENSE.md).

Resumo:

- Conteudo educacional original do REA: CC BY 4.0.
- Codigo HTML, CSS e JavaScript: MIT.
- Icones Health Icons: CC0, conforme aviso em `assets/icons/healthicons/NOTICE.txt`.
- Logos e marcas do PET-Saude: elementos de identidade visual; nao sao automaticamente liberados para usos desvinculados do projeto.

## Credito sugerido

Ao reutilizar ou adaptar o conteudo educacional:

```text
Adaptado de "Prevencao em saude, com caminho claro", PET-Saude Informacao e Saude Digital - Grupo PET-Saude e-Cidadania, licenciado sob CC BY 4.0.
```
