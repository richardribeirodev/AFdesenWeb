require('dotenv').config();

const uri = process.env.MONGO_URI || '';
const m = uri.match(/^mongodb(?:\+srv)?:\/\/([^:]+):(.*)@([^@]+)$/);

if (!m) {
  console.log('A MONGO_URI não está no formato esperado ou está vazia.');
} else {
  const [, usuario, senha, resto] = m;
  console.log('Usuário:', usuario);
  console.log('Tamanho da senha:', senha.length);
  console.log('Tem < ou >:', /[<>]/.test(senha));
  console.log('Tem caractere especial ou espaço:', /[@:\/?#%\s'"]/.test(senha));
  console.log('Resto da string:', resto);
}