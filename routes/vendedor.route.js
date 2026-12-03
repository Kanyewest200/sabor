const express = require('express');
const router = express.Router();
const path = require("path");
const multer = require("multer");//1.chamar  o multer para o código
const fs = require('fs');
const VendedorController = require("../controllers/vendedor.controller.js");

const uploadDir = path.join(__dirname, '..', '/uploads');//3.definir pastar
//4.verifica se a pastat  de aquirvos já existe  no servidor
if (!fs.existsSync(uploadDir)) {
    fs.mkdir(uploadDir);//5...se não existir ele cria ela 
}

//6 configura as informações para upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, unique + path.extname(file.originalname));
    }
});

//7. configura o filtro  de arquivos e pasta
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const ok = ['image/jpeg', 'image/png', 'image/webp']
            .includes(file.mimetype);

        cb(ok ? null : new Error('Apenas JPG ,JPEG e PNG'), ok);
    }
});

//rotas para uso do Controlador de vendedores
router.post("/vendedor/entrar", VendedorController.entrar);
router.post("/vendedor/cadastrar", upload.single("imagem_vendedor"), VendedorController.cadastrar);
router.get("/vendedor/listar", VendedorController.listar);
router.post("/vendedor/atualizar/:id_vendedor", upload.single("imagem_vendedor"), VendedorController.atualizar);
router.post("/vendedor/apagar/:id_vendedor", VendedorController.apagar);

module.exports = router;