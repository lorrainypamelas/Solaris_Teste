# 3 Modelagem e diagramas arquiteturais: (Modelo C4)


![DiagramaArquitetural](https://github.com/user-attachments/assets/0e60fad8-699f-47d2-8df1-e4f3f047e822)

A arquitetura ilustrada no diagrama é um modelo cliente-servidor com camadas bem definidas, projetado para aplicações web modernas. A estrutura desacopla a interface do usuário da lógica de negócios.

Seus componentes principais são:

- Front-End (Cliente): A interface com a qual o usuário interage é uma aplicação desenvolvida em React.js, que é executada diretamente no navegador. Esta camada é responsável por toda a experiência visual e por capturar as ações do usuário.

- Comunicação: A conexão entre o cliente e o servidor é feita através de Requisições HTTP. Esse é o padrão para a comunicação em APIs web (como RESTful), permitindo que o front-end solicite e envie dados ao back-end.

- Back-End (Servidor): O cérebro da aplicação é um serviço Spring Boot. Este componente, que representa uma arquitetura de microserviços na imagem, é responsável por processar a lógica de negócios, autenticar usuários e gerenciar os dados. Ele está configurado para ser implantado na nuvem da Amazon através do AWS ECS, um serviço de orquestração de contêineres que garante escalabilidade e disponibilidade.

- Banco de Dados: Para o armazenamento persistente das informações, a aplicação utiliza um banco de dados relacional MySQL, que é acessado exclusivamente pelo back-end.

- Serviço Externo: A arquitetura também inclui a integração com uma API de Notícias externa, permitindo que o back-end busque dados de fontes terceiras e os entregue ao usuário através da aplicação.

## 3.1 Nível 1: Diagrama de Contexto


<p align="center">
  <img src="./images/Diagrama de Contexto.drawio (1).png" alt="Diagrama de Contexto"><br>
</p>


O diagrama de contexto apresenta o SOLARIS como um único sistema web que reúne diferentes perfis em torno do uso consciente de energia. Usuário residencial busca entender consumo, cadastrar aparelhos e receber dicas práticas; gestor ou síndica observa comparativos e agregações entre unidades ou localidades; educador utiliza dados e relatórios como apoio pedagógico; profissional técnico aprofunda análises para validar hipóteses; projetista fotovoltaico examina padrões de uso para dimensionar soluções; administrador mantém e renova o conteúdo (dicas e FAQ) garantindo relevância contínua.

Ao redor desse núcleo, dois serviços externos ampliam o valor: a API de notícias de sustentabilidade, que fornece conteúdo informativo integrado ao fluxo da plataforma, e o serviço de e-mail, que sustenta comunicações assíncronas (newsletter e recuperação de acesso). As relações representam fluxos de uso (pessoas para sistema) e dependências de saída (sistema para serviços externos), omitindo deliberadamente tecnologias internas (frameworks, banco de dados) para manter o foco em “quem interage” e “com quais fontes externas” antes de níveis mais detalhados. A visão reforça o SOLARIS como facilitador de compreensão, decisão e educação energética, sustentado por curadoria de conteúdo e integração informativa contínua.


## 3.2 Nível 2: Diagrama de Contêiner
O Diagrama de Contêiner apresentado na Figura 3 ilustra a arquitetura de alto nível da aplicação Solaris, destacando os principais componentes e suas responsabilidades.

<p align="center">
  <img src="./images/Diagrama_de_Conteiner.png" alt="Diagrama de Contêiner"><br>
  Figura 3 – Diagrama de Contêiner  (fonte: Elaborado pelos autores. (2025))
</p>

A interação inicia com o usuário, que acessa a aplicação web por meio de um navegador. Essa interface se comunica com o backend da aplicação, responsável pelo processamento de dados e aplicação das regras de negócio. O backend consulta o banco de dados para recuperar informações de usuários, consumo e tarifas, além de integrar serviços externos como a API de tarifas energéticas, o feed de notícias sustentáveis e o serviço de newsletter. Essa estrutura modular facilita a manutenção, escalabilidade e integração contínua com fontes externas de informação.


## 3.3 Nível 3: Diagrama de Componentes
O diagrama de componentes do sistema **SOLARIS** descreve a organização interna do sistema e as interfaces que permitem sua interação com usuários e serviços externos. O modelo adota a **arquitetura em camadas** e o **estilo de microserviços**, garantindo responsabilidades bem definidas, redução do acoplamento e maior escalabilidade e manutenção da aplicação.

<p align="center">
  <img src="./images/Diagrama_Componente.png" alt="Diagrama de Componente"><br>
  
</p>

*Figura 4 – Diagrama de Componentes do Sistema SOLARIS.* <br>

**Arquitetura do Sistema**

O núcleo do sistema é composto por **controllers**, responsáveis por disponibilizar **endpoints REST** que recebem e processam requisições da aplicação web e do aplicativo móvel. Os controllers interagem com os **services**, que concentram as regras de negócio. Essa divisão entre **camada de apresentação da API** e **camada de lógica de negócio** mantém o sistema modular e de fácil manutenção.

**Principais Componentes**

- **Auth Controller e User Service**  
  Gerenciam autenticação, cadastro de usuários, login/logout e recuperação de senha. Implementados com **Spring Security**, integrando **JWT/OAuth 2.0**.

- **Consumption Controller e Appliance Service**  
  Permitem cadastro de aparelhos domésticos, cálculo de consumo em kWh e estimativa de custos conforme tarifas regionais. Implementados em **Spring Boot**, com persistência via **JPA/Hibernate** em **MySQL**.

- **Tips Controller e Tips Service**  
  Fornecem dicas de economia personalizadas e FAQ. Permitem que administradores insiram e atualizem conteúdos educativos.

- **Reports Controller e Reports Service**  
  Responsáveis por gerar relatórios estatísticos, dashboards e exportação em **CSV** e **PDF**.

- **Integration Service**  
  Atua como ponto de comunicação com serviços externos, integrando a **API de notícias sobre sustentabilidade** e o **serviço de e-mail** para newsletters e recuperação de credenciais.

**Banco de Dados e Integrações**

O **MySQL** garante armazenamento persistente de usuários, aparelhos, dicas e relatórios.  
Navegadores web e o aplicativo móvel atuam como contêineres de acesso que consomem os serviços da API. O serviço de e-mail e a API de notícias são **componentes adquiridos** de terceiros e integrados ao sistema.

**Classificação dos Elementos**

- **Desenvolvidos**: Controllers e services internos (autenticação, consumo, dicas, relatórios, integração).  
- **Reutilizados**: Navegadores, Banco de Dados MySQL (SGBD open source).  
- **Adquiridos**: Serviço de e-mail (proprietário, ex.: Gmail/Microsoft Exchange) e API de notícias de sustentabilidade.
O sistema SOLARIS é **modular**, estruturado em **microserviços** e orientado a **componentes**, permitindo que funcionalidades sejam desenvolvidas, implantadas e evoluídas de forma independente, além de facilitar a **integração contínua com serviços externos**.



## 3.4 Nível 4: Código

### Diagrama de Entidade e Relacionamento (ER)
<img src="./images/diagrama_ER_v2.png" alt="Diagrama de Entidade Relacionamento"> <br>



Breve descrição do diagrama de entidade e relacionamento do sistema de consumo de energia, estruturado para atender os requisitos funcionais do projeto.  
As principais entidades são:

- **Estado**: contém os códigos oficiais do IBGE, sigla, nome e região. Permite gerar relatórios e gráficos por estado e região. **RF11, RF12**
- **TipoAparelho**: representa as categorias de aparelhos (ex.: chuveiro, iluminação, climatização), servindo como base para organização e associação de dicas. **RF11, RF13**
- **Usuario**: armazena as informações de login, perfil (usuário comum ou administrador) e vínculo com um estado. É a entidade central de autenticação e personalização. **RF01,RF02, RF03, RF04 , RF18**
- **Residencia**: relaciona-se ao usuário, incluindo nome, tipo (casa, sítio, apartamento), endereço, cidade, estado e tarifa de energia. Agrupa os aparelhos cadastrados e seus cálculos. **RF05 , RF12**
- **AparelhoPadrao**: banco de aparelhos pré-cadastrados com dados médios de potência, horas e dias de uso. Facilita o cadastro pelos usuários. **RF07**
- **Aparelho**: representa os aparelhos efetivamente utilizados em cada residência, podendo ser criados a partir de um padrão ou personalizados. **RF06, RF08**
- **Calculo**: guarda os resultados de consumo e custo total por residência em determinado mês, possibilitando análises históricas. **RF09, RF11**
- **Dica**: sugestões de economia de energia vinculadas a um tipo de aparelho. Podem ser cadastradas e gerenciadas por administradores. **RF10 , RF14**
- **DicaFavorita**: registro das dicas que cada usuário marcou como favoritas, atendendo ao requisito de personalização (RF15). **RF15**

Esse modelo garante a organização das informações necessárias para autenticação de usuários, cadastro de residências e aparelhos, execução dos cálculos de consumo e disponibilização de dicas direcionadas, além de possibilitar relatórios por estado, região e categorias de aparelhos.


[Clique aqui para abrir o ER no dbdocs](https://dbdocs.io/nayaraferreiraj2/solaris-er?view=relationships)

[Tabela em MySQL](./3.4-Tabelas_DB.md)
