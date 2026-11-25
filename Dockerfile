#Definir uma imagem do Node Js para o projeto
FROM  node:24.21.0-alpine 

#Definir uma pasta de trabalho do projeto
WORKDIR /app

#Copiar o arquivo com bibliotecas do Node.js
COPY  package*.json ./

#Instalar as dependencias do projeto
RUN npm install

# Copiar o retante dos arquivos 
COPY . . 

# Expor a porta de acesso ao conteiner
EXPOSE 3000

# Executar comandonpara iniciar a aplicação 
CMD ["npm","run", "start"]
