require("dotenv").config();

if (process.env.AMBIEBTE=="prod"){
    console.info("Ambiente em produção");
    return;
}

if(process.env.AMBIEBTE=="dev"){
    console.info("Ambiente em desenvolvimento");
    return
}