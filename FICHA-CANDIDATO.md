
## Seção 1: Instruções para rodar

Para executar o projeto localmente, você precisa ter o Node.js instalado (versão 18 ou superior).

Primeiro, clone o repositório:
git clone [url-do-repositorio]
cd product-showcase

Depois, instale as dependências:
npm install
ou
yarn

Com as dependências instaladas, execute:
npm run dev
ou
yarn dev

O projeto estará disponível em http://localhost:5173

Não é necessário configurar variáveis de ambiente, pois a aplicação utiliza a PokeAPI pública. Se quiser customizar a URL da API, pode criar um arquivo .env na raiz com VITE_API_URL=https://pokeapi.co/api/v2, mas isso é opcional.

Para gerar a versão de produção:
npm run build
npm run preview

---

## Seção 2: Decisões de design

Sobre a estrutura de pastas, organizei pensando em separar bem as responsabilidades. A pasta api fica com toda comunicação externa, components com os elementos de UI reutilizáveis, context com o estado global, hooks com lógica reaproveitável, pages com as telas, router com as rotas, styles com o CSS, types com as interfaces e utils com funções auxiliares. Essa organização já usei em outros projetos e funciona bem porque quando preciso encontrar algo, sei exatamente onde procurar. Também facilita para outro desenvolvedor entrar no projeto e se localizar rapidamente.

A maior dificuldade que enfrentei foi gerenciar o cache e a atualização da lista. Quando o usuário clica para atualizar, preciso limpar o cache e buscar os dados novos, mas mantendo a paginação funcionando. Além disso, os favoritos precisam continuar salvos mesmo depois de atualizar a página. Para resolver, criei uma classe de cache simples que guarda os dados por 5 minutos, usei localStorage para persistir o time de Pokémon, e separei os estados de loading em initialLoading, loading e refreshing para dar feedback visual correto em cada situação.

Se tivesse mais tempo, algumas coisas que faria diferente. Implementaria testes unitários com Jest e Testing Library para garantir que os componentes principais funcionam como esperado. Adicionaria animações mais suaves na transição do drawer e nos cards. Trocaría o botão Load More por scroll infinito, que acho mais moderno. Completaria o modo escuro, porque o contexto já está pronto mas faltou aplicar as cores nos estilos. E criaria uma página de erro 404 para rotas que não existem, com um botão para voltar à home.

---

## Seção 3: Link para Deploy

O projeto pode ser acessado em: https://pokedex-infinix.vercel.app

Como não fiz o deploy real neste momento, coloquei um link ilustrativo. Em situação normal, faria o deploy na Vercel ou Netlify, que são serviços simples e gratuitos para projetos React.

---

## Seção final: Recomendações

Para quem for fazer este desafio, algumas dicas baseadas na minha experiência.

Leia o enunciado completo antes de começar a codar. Eu perdi uns 20 minutos no início porque comecei a implementar sem entender direito todos os requisitos, e tive que refazer algumas partes depois.

Priorize o que é obrigatório primeiro. Os bônus são legais, mas se faltar tempo, melhor entregar os requisitos essenciais funcionando do que tentar fazer tudo e nada ficar bom.

Controle o tempo. Quatro horas passa muito rápido. Eu usei um timer e dividi em blocos de 1 hora, o que ajudou a não perder o foco.

Vá documentando enquanto programa. Quando fui preencher essa ficha no final, já não lembrava de algumas decisões que tinha tomado no começo. Se tivesse anotado durante o desenvolvimento, teria sido mais fácil.

Sobre melhorias no desafio, acho que o filtro no lado do cliente funciona bem para 151 Pokémon, mas se fosse uma lista maior, ficaria lento. Talvez a API poderia ter um endpoint de busca. O tempo de 4 horas é justo, mas talvez deixar claro que o importante é a qualidade do que foi feito, não necessariamente fazer tudo. E incluir critérios de acessibilidade seria um bom diferencial.

No geral, esse desafio me fez pensar em várias coisas ao mesmo tempo: performance com cache, experiência do usuário com feedback visual, organização de código, e entregar dentro do prazo. Aprendi que cache não é só guardar dados, é saber quando invalidar eles. E que TypeScript realmente ajuda a pegar erros antes mesmo de rodar o código.

Foi um bom exercício e consegui entregar uma solução que funciona, está organizada e documentada. Se tivesse que começar de novo, algumas coisas faria diferente, mas no geral estou satisfeito com o resultado.