// importando as dependencias
const bip32Factory = require('bip32').default
const ecc = require('tiny-secp256k1')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

const bip32 = bip32Factory(ecc)

// escolher a rede pelo terminal: npm start -- --mainnet
// se nao passar nada, usa a testnet
const usarMainnet = process.argv.includes('--mainnet')
const network = usarMainnet ? bitcoin.networks.bitcoin : bitcoin.networks.testnet

// quantos enderecos gerar: npm start -- --qtd 5
const posQtd = process.argv.indexOf('--qtd')
const qtd = posQtd > -1 ? Number(process.argv[posQtd + 1]) || 1 : 1

// derivacao de carteiras HD
// no projeto original era m/49', mas 49' e o padrao de endereco SegWit
// como aqui o endereco gerado e p2pkh (legado), o certo e usar m/44'
// coin type: 0' = mainnet, 1' = testnet
const coinType = usarMainnet ? 0 : 1
const path = `m/44'/${coinType}'/0'/0`

// criando o mnemonic para a seed (palavras de senha)
let mnemonic = bip39.generateMnemonic()
const seed = bip39.mnemonicToSeedSync(mnemonic)

// criando a raiz da carteira HD
let root = bip32.fromSeed(seed, network)

// criando a conta
let account = root.derivePath(path)

console.log('Carteira gerada')
console.log('Rede:', usarMainnet ? 'mainnet' : 'testnet')
console.log('Seed:', mnemonic)
console.log('')

// a mesma seed gera varios enderecos, um para cada indice
for (let i = 0; i < qtd; i++) {
  let node = account.derive(i)

  let btcAddress = bitcoin.payments.p2pkh({
    pubkey: node.publicKey,
    network: network,
  }).address

  console.log(`Endereço ${i} (${path}/${i}):`, btcAddress)
  console.log('Chave privada:', node.toWIF())
  console.log('')
}
