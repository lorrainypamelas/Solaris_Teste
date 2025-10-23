# 2 Requisitos
Nesta seção (2) deve-se descrever os requisitos comtemplados na descrição arquitetural, divididos em dois grupos: funcionais e não funcionais. 

## 2.1 Lista de Atores
Para mapear os atores, foi adotado a abordagem de Design Thinking, que prioriza a empatia, a experimentação e a prototipação para entender as necessidades dos usuários. (SEBRAE, 2022)

* Maria, 35 anos (Dona de casa): representa famílias que querem compreender o impacto dos eletrodomésticos na conta de luz e adotar práticas simples de economia.
* João, 22 anos (Estudante universitário): representa jovens que precisam controlar despesas em moradias compartilhadas e aprender sobre sustentabilidade de forma interativa.
* Ana, 45 anos (Gestora escolar): representa educadores que utilizam o sistema em projetos pedagógicos para conscientizar alunos sobre consumo consciente.
* Carlos, 50 anos (Técnico em energia): representa profissionais que analisam relatórios de consumo para diagnosticar instalações e propor soluções de eficiência.
* Miguel, 30 anos (Proprietário de pequeno comércio): precisa monitorar o consumo diário da loja e avaliar o retorno sobre investimentos em eficiência energética.
* Patrícia, 40 anos (Síndica de condomínio): acompanha o consumo agregado de várias unidades e comunica dicas de economia aos moradores.
* Lucas, 25 anos (Projetista de sistemas fotovoltaicos): usa dados de perfil de uso e tarifas regionais para dimensionar instalações de geração própria.


## 2.2 Lista de Funcionalidades
Os requisitos aqui apresentados correspondem às funcionalidades solicitadas pelo parceiro/cliente na visão de negócio, tais como:

* Cadastrar e autenticar usuários: criar conta, realizar login/logout, recuperar senha e editar perfil.
* Cadastrar e gerenciar aparelhos domésticos com informações de potência, tempo de uso e consumo estimado.
* Utilizar banco de aparelhos pré-definidos, com potências médias, e importar para seu perfil.
* Calcular consumo e custo de energia por aparelho e também de forma agregada, como por exemplo, por período.
* Visualizar dashboards e gráficos sobre consumo: por aparelho, por categoria e ao longo do tempo.
* Receber alertas inteligentes com sugestões personalizadas para reduzir o consumo.
* Acessar dicas e sugestões de economia: pesquisar, salvar e curtir conteúdos.
* Consultar notícias atualizadas sobre sustentabilidade e energia, com filtros temáticos.
* Participar de onboarding/tutorial interativo para facilitar o primeiro uso da plataforma.
* Receber e assinar newsletter com boletins de novidades e conteúdos sobre sustentabilidade.
* Acessar seção de perguntas frequentes (FAQ) para tirar dúvidas comuns.
* Administradores criar, editar e remover dicas e sugestões de economia, mantendo atualizado o repositório de boas práticas.
* Manter a base de FAQ (perguntas frequentes) atualizada para melhorar o suporte aos usuários.
* Gerenciar integração com APIs externas, como o feed de notícias de sustentabilidade/energia.
* Gerenciar banco de aparelhos padrão, atualizando potências médias e categorias para manter os cálculos precisos.

## 2.3 Requisitos Funcionais
Enumerem os requisitos funcionais previstos para a aplicação a ser desenvolvida. Lembrem-se de listar todos os requisitos que serão implementados, com a dificuldade e a prioridade relativa de cada um no projeto. A dificuldade prevista tem relação com o esforço necessário para implementação, e a prioridade tem relação com a importância daquele requisito específico.



| ID   | Descrição Resumida                                                                                  | Dificuldade <br> (B/M/A)* | Prioridade <br> (B/M/A)* |
|------|-----------------------------------------------------------------------------------------------------|---------------------------|--------------------------|
| RF01 | O sistema deve permitir o cadastro de usuário (nome, e-mail, senha, unidade/estado)                 | B                         | A                        |
| RF02 | O sistema deve permitir a autenticação de login (e-mail/senha) e o logout                           | B                         | A                        |
| RF03 | O sistema deve permitir a recuperação de senha (envio de e-mail com token)                          | B                         | A                        |
| RF04 | O sistema deve permitir a edição de perfil (nome, telefone, unidade/estado)                         | B                         | A                        |
| RF05 | O sistema deve permitir o cadastro e a gestão de residências/unidades do usuário                    | M                         | A                        |
| RF06 | O sistema deve permitir o cadastro de aparelhos do usuário (nome, potência W, horas/dia, dias/mês, voltagem opcional) | M | A |
| RF07 | O sistema deve disponibilizar um banco padrão de aparelhos com potências médias e permitir a importação | M | A |
| RF08 | O sistema deve calcular o consumo por aparelho (kWh/mês) e o custo pela tarifa informada             | B                         | A                        |
| RF09 | O sistema deve calcular o consumo agregado e o custo por residência                     | B                         | A                        |
| RF10 | O sistema deve gerar alertas inteligentes com sugestões personalizadas (ex.: “chuveiro > X% do consumo”) | M | A |
| RF11 | O sistema deve exibir dashboards e gráficos (por aparelho, por categoria, evolução temporal)         | M                         | A                        |
| RF12 | O sistema deve permitir a comparação de consumo/custo por estado/região (médias; tarifa informada)   | M                         | M                        |
| RF13 | O sistema deve permitir a comparação com perfis similares de aparelhos (faixa de aparelhos/horas)                 | M                         | M                        |
| RF14 | O sistema deve permitir o cadastro de dicas/sugestões de economia (admin)                               | B                         | A                        |
| RF15 | O sistema deve permitir a exibição, a busca, o curtir/salvar e o compartilhamento de dicas           | B                         | M                        |
| RF16 | O sistema deve integrar com API de notícias “sustentabilidade/energia” e exibir feed com filtros     | M                         | A                        |
| RF17 | O sistema deve gerar relatórios e permitir a exportação (CSV/PDF) por período/unidade/aparelhos      | M                         | A                        |
| RF18 | O sistema deve permitir a definição de perfis e permissões (Comum vs. Administrador)                 | B                         | A                        |
| RF19 | O sistema deve permitir a busca global (aparelhos, dicas, FAQ, notícias) com filtros                 | M                         | M                        |
| RF20 | O sistema deve oferecer um onboarding/tutorial interativo para primeiro uso                          | B                         | M                        |


*B=Baixa, M=Média, A=Alta.
Obs: acrescente quantas linhas forem  necessárias.

## 2.4 Requisitos Não Funcionais
Enumere, nesta seção secundária, os requisitos não-funcionais previstos para sua aplicação. Entre os requisitos não funcionais, inclua todos os que julgar importante do ponto de vista arquitetural, ou seja, os requisitos que terão impacto na definição da arquitetura. Os requisitos devem ser descritos de forma completa e preferencialmente quantitativa.


| ID    | Descrição Resumida                                                                 | Prioridade (B/M/A)* |
|-------|-------------------------------------------------------------------------------------|---------------------|
| RNF01 | O sistema deve ser acessível nas plataformas web e móvel.                          | A |
| RNF02 | O sistema deve responder às ações do usuário em tempo adequado, sem causar lentidão perceptível. | A |
| RNF03 | O sistema deve estar disponível para acesso na maior parte do tempo, salvo períodos de manutenção. | M |
| RNF04 | As senhas dos usuários devem ser armazenadas de forma segura e o acesso ao sistema deve exigir autenticação. | A |
| RNF05 | A aplicação deve ter interface simples e intuitiva, de fácil compreensão para diferentes perfis de usuários. | A |
| RNF06 | O sistema deve ser desenvolvido de forma organizada, permitindo que alterações futuras sejam feitas sem grande dificuldade. | M |
| RNF07 | O sistema deve permitir integração com serviços externos, como APIs de notícias e tarifas de energia. | M |
| RNF08 | As informações cadastradas pelos usuários não devem ser perdidas em caso de falhas simples no sistema. | A |

*B = Baixa, M = Média, A = Alta

## 2.5 Histórias de Usuários
As histórias de usuário abaixo foram elaboradas a partir dos atores identificados e dos requisitos funcionais do sistema. Elas descrevem as necessidades dos usuários e o valor esperado em cada interação.

| EU, <br> COMO... <br> PAPEL | QUERO/PRECISO... <br> FUNCIONALIDADE | PARA... <br> MOTIVO/VALOR | Requisito Associado |
| ---- | ---- | ---- | ---- |
| Maria, dona de casa | Criar minha conta, realizar login/logout, recuperar senha e editar meu perfil | Ter acesso personalizado e seguro ao sistema | RF01 / RF02 / RF03 / RF04 |
| Maria, dona de casa | Cadastrar meus aparelhos com informações de potência e tempo de uso | Calcular o impacto deles na minha conta de luz | RF06 |
| Maria, dona de casa | Receber alertas personalizados sobre aparelhos que mais consomem energia | Reduzir meus gastos mensais com energia | RF10 |
| Maria, dona de casa | Cadastrar e gerenciar minhas residências/unidades | Controlar separadamente o consumo de cada casa ou apartamento | RF05 |
| João, estudante universitário | Criar minha conta, realizar login/logout, recuperar senha e editar meu perfil | Ter acesso personalizado e seguro ao sistema | RF01 / RF02 / RF03 / RF04 |
| João, estudante universitário | Visualizar dashboards e gráficos do meu consumo de energia | Comparar gastos ao longo do tempo e dividir despesas de forma justa | RF11 |
| João, estudante universitário | Participar de um tutorial interativo no primeiro acesso | Aprender rapidamente como usar a plataforma | RF20 |
| João, estudante universitário | Comparar os consumos da região| Verificar as regiões que mais consomem energia para projeto escolar | RF12 |
| Ana, gestora escolar | Criar minha conta, realizar login/logout, recuperar senha e editar meu perfil | Ter acesso personalizado e seguro ao sistema | RF01 / RF02 / RF03 / RF04 |
| Ana, gestora escolar | Gerar relatórios e exportar dados em PDF/CSV | Usar as informações em projetos pedagógicos de conscientização | RF17 |
| Ana, gestora escolar | Acessar conteúdos educativos e dicas de economia | Promover o consumo consciente entre os alunos | RF15 |
| Carlos, técnico em energia | Criar minha conta, realizar login/logout, recuperar senha e editar meu perfil | Ter acesso personalizado e seguro ao sistema | RF01 / RF02 / RF03 / RF04 |
| Carlos, técnico em energia | Consultar relatórios detalhados por residência e período | Diagnosticar instalações e sugerir soluções de eficiência | RF08 / RF09 / RF13 / RF17 |
| Carlos, técnico em energia | Importar aparelhos de um banco padrão com potências médias | Acelerar análises de consumo sem precisar cadastrar tudo manualmente | RF07 |
| Usuário autenticado | Buscar, salvar e curtir dicas de economia de energia | Ter um repositório personalizado de boas práticas | RF15 / RF19 |
| Usuário não autenticado | Acessar notícias sobre sustentabilidade no feed integrado | Me manter informado sem precisar criar uma conta | RF16 |
| Administrador | Criar minha conta, realizar login/logout, recuperar senha e editar meu perfil | Ter acesso personalizado e seguro ao sistema | RF01 / RF02 / RF03 / RF04 |
| Administrador | Criar, editar e excluir dicas de economia na plataforma | Manter o conteúdo atualizado e útil para os usuários | RF14 |
| Administrador | Gerenciar perguntas frequentes (FAQ) | Garantir suporte rápido às dúvidas comuns dos usuários | RF18 |


## 2.6 Restrições Arquiteturais

A seleção das tecnologias, padrões e metodologias para este projeto foi pautada pela busca de um ecossistema que garanta produtividade, manutenibilidade e escalabilidade. Nesse sentido, o software será desenvolvido em Java, utilizando o framework Spring Boot, devido à robustez e maturidade da plataforma, que acelera o ciclo de desenvolvimento através de sua abordagem de convenção sobre configuração.

 * O software deverá ser desenvolvido em Java, utilizando o framework Spring Boot;
 * A API desenvolvida deve seguir o padrão ReSTful.
 * Durante o desenvolvimento deverá ser utilziado os padrões SOLID
 * Deverá ser utilizado DDD
 * A arquitetura utilizada deverá ser Arquitetura em camadas
 * O software deverá ser feito utilizando microserviços

 Para a comunicação entre os componentes e com sistemas externos, as APIs seguirão o padrão RESTful, garantindo uma interface padronizada, que simplifica a integração e promove a interoperabilidade. Internamente, a qualidade e a clareza do código serão asseguradas pela aplicação dos princípios SOLID, resultando em um software mais compreensível e fácil de evoluir.

Alinhado a isso, a abordagem Domain-Driven Design (DDD) será utilizada para garantir que o software modele de forma fiel a complexidade e as regras do domínio de negócio. Estruturalmente, essa lógica será organizada em uma Arquitetura em Camadas para promover o desacoplamento e uma clara separação de responsabilidades. Por fim, todo o sistema será implementado sob uma arquitetura de Microserviços, dividindo a aplicação em serviços menores, coesos e independentes. Esta abordagem é crucial para promover a escalabilidade granular, a resiliência e a agilidade, permitindo que cada funcionalidade seja desenvolvida, implantada e mantida de forma autônoma.

## 2.7 Mecanismos Arquiteturais 

Esta seção apresenta uma visão geral e estruturada dos mecanismos que compõem a arquitetura do software. Com o objetivo de padronizar as decisões técnicas, a tabela a seguir detalha os componentes chave do sistema em três estágios: Análise, que define a necessidade arquitetural; Design, que estabelece a abordagem ou padrão tecnológico; e Implementação, que especifica as ferramentas e produtos a serem utilizados.

| Análise | Design | Implementação | 
|--- | --- | --- |
| Persistência de Dados | Mapeamento Objeto-Relacional (ORM) | JPA (Jakarta Persistence API) / Hibernate |
| Front end | Biblioteca JS | React, JavaScript, HTML |
| Back end | Framework para Construção de APIs RESTful e Microserviços | Spring Boot |
| Banco de Dados Principal | Banco de Dados Relacional Gerenciado | MySQL  |
| Integração | API Gateway e Cliente HTTP Declarativo | Spring Cloud Gateway e OpenFeign / WebClient |
| Teste de Software | Testes Unitários, de Integração e Mocking de Dependências | JUnit 5, Mockito, Spring Boot Test |
| Deploy | Orquestração de Contêineres / Plataforma como Serviço (PaaS) | Kubernetes (K8s), AWS ECS, Google Kubernetes Engine |
| Build e Automação de Dependências | Ferramenta de Gerenciamento de Build | Maven |
| Autenticação e Autorização | Framework de Segurança com suporte a OAuth 2.0 / JWT | Spring Security |
