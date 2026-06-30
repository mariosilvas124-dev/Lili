# Surpresa do QR Code — berloque Family

Página estática que abre quando ela escaneia o QR Code escondido no fundo da caixa.
HTML, CSS e JavaScript puros. Sem backend, sem frameworks, sem áudio, sem dependências externas.

## Estrutura

```
LIDIA/
├── index.html      estrutura da página (o desenho do berloque está aqui, em SVG)
├── style.css       visual, cores e brilho
├── script.js       nome, textos e tempos das animações
└── assets/
    └── img/        qr-lidia.png e qr-lidia.svg
```

## Onde editar (rápido)

| O que mudar              | Arquivo      | Onde                              |
|--------------------------|--------------|-----------------------------------|
| Nome dela                | `script.js`  | `CONFIG.name`                     |
| Todos os textos          | `script.js`  | `CONFIG.block1`, `CONFIG.block2`… |
| Tempo das animações      | `script.js`  | `CONFIG.timing`                   |
| Cores e brilho           | `style.css`  | bloco `:root` no topo             |

## As etapas da experiência

1. Convite discreto, com uma luz que pulsa no centro do berloque.
2. Ela toca em qualquer ponto da tela.
3. O berloque se desenha: o aro, a árvore e as contas de prata, e por fim a palavra Family no arco de baixo.
4. O berloque sobe e diminui, abrindo espaço para o texto logo abaixo (o texto nunca cobre a árvore).
5. O primeiro bloco de texto aparece, frase a frase.
6. Um botão "continuar" leva ao segundo bloco, mais íntimo, sempre abaixo da ilustração.
7. Fecho com o nome dela.

## Publicar / atualizar no GitHub Pages

O site já existe em `https://mariosilvas124-dev.github.io/lidia/`.
Para atualizar com esta nova versão, suba os arquivos novamente:

- Pelo navegador: abra o repositório, **Add file > Upload files**, arraste
  `index.html`, `style.css`, `script.js` e a pasta `assets`, e confirme em **Commit changes**.
- Ou por git:

```
git add .
git commit -m "nova versao: berloque, sem audio, layout corrigido"
git push
```

O Pages republica sozinho em cerca de 1 minuto. O endereço e o QR Code continuam os mesmos.

## Testar no computador

```
cd LIDIA
python3 -m http.server 8000
```

Acesse `http://localhost:8000` e teste também pelo celular.
