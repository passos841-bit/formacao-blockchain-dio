# Carteira Bitcoin (testnet)

Projeto do desafio "Criando e Utilizando a Sua Carteira de Criptomoedas" da DIO.

O script gera uma carteira HD na rede de testes do Bitcoin: cria as 12 palavras (mnemonic), deriva o par de chaves e mostra o endereço e a chave privada. Depois dá pra importar a chave no Electrum e enviar/receber moedas de teste.

## Tecnologias

- Node.js
- bip39 - gera o mnemonic e a seed
- bip32 + tiny-secp256k1 - deriva as chaves a partir da seed
- bitcoinjs-lib - gera o endereço

## Como rodar

```bash
npm install
npm start
```

Opções:

```bash
npm start -- --qtd 3      # gera 3 endereços da mesma seed
npm start -- --mainnet    # usa a rede principal (padrão é testnet)
```

Saída de exemplo:

```
Carteira gerada
Rede: testnet
Seed: display warrior fragile creek ...

Endereço 0 (m/44'/1'/0'/0/0): mfYCMU5QkKXrEPQwsRZvVXoop6wgKGNZLH
Chave privada: cU3Rq9PqKjaBXfB3pxf3Xm4efG1UT9bKVfFa2PNgVCmRwhzPWuLH

Endereço 1 (m/44'/1'/0'/0/1): mfmsSkdUPHDy8xjGKWHYY1Rs1FXMN1dUav
Chave privada: cT1AQkj2aWzpERvPg4u2JKTBH1WBt1ZtqAHprGwJDAkL8kpifMPE
```

## O que mudei em relação ao projeto original

Projeto original: [formacao-blockchain-dio](https://github.com/digitalinnovationone/formacao-blockchain-dio)

- **Bibliotecas atualizadas:** o `bip32` 2.x não instalava no Node 22 (precisava compilar o `tiny-secp256k1` antigo). Passei pro `bip32` 4 com o `tiny-secp256k1` 2.
- **Caminho de derivação:** o original usava `m/49'`, que é o padrão do BIP49 pra endereços SegWit (começam com `2`). Mas o código gera endereço `p2pkh` legado, então troquei pra `m/44'` (BIP44), que é o padrão certo pra esse tipo.
- **Escolher a rede:** dá pra rodar em testnet ou mainnet sem mexer no código.
- **Vários endereços:** a mesma seed gera quantos endereços quiser, um por índice. É isso que faz ser uma carteira HD.

## Importando no Electrum

1. Abrir o Electrum em modo testnet (`electrum --testnet`, ou o atalho "Electrum Testnet" no Windows)
2. Criar nova carteira -> "Import Bitcoin addresses or private keys"
3. Colar a chave privada gerada pelo script (ela começa com `p2pkh:` na frente, ex: `p2pkh:cW2f...`)
4. Pegar moedas de teste em algum faucet de testnet usando o endereço gerado
5. Conferir a transação em um explorer de testnet e testar o envio pelo próprio Electrum

## Observações

- Usei a testnet, então as moedas não têm valor nenhum.
- No caminho `m/44'/1'/0'/0`, o `1'` é o código da testnet. Na mainnet vira `0'`.
- Nunca usar chave privada que aparece em README (como a de cima) pra guardar dinheiro de verdade.
