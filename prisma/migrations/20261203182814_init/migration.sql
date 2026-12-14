-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `role` ENUM('ADMIN', 'SACRISTA', 'VISITANTE') NOT NULL DEFAULT 'SACRISTA',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `alfaias` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(255) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `etapaLavagem` VARCHAR(191) NOT NULL,
    `localizacao` VARCHAR(255) NOT NULL,
    `imagem` TEXT NULL,
    `descricao` TEXT NULL,
    `historia` TEXT NULL,
    `simbolismoLiturgico` TEXT NULL,
    `material` VARCHAR(255) NULL,
    `codigoPatrimonial` VARCHAR(191) NULL,
    `dataAquisicao` VARCHAR(191) NULL,
    `responsavel` VARCHAR(191) NULL,
    `observacao` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `alfaias_codigo_key`(`codigo`),
    INDEX `alfaias_tipo_idx`(`tipo`),
    INDEX `alfaias_etapaLavagem_idx`(`etapaLavagem`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `toalhas` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(255) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `corLiturgica` VARCHAR(191) NULL,
    `localizacao` VARCHAR(255) NOT NULL,
    `imagem` TEXT NULL,
    `descricao` TEXT NULL,
    `historia` TEXT NULL,
    `simbolismoLiturgico` TEXT NULL,
    `material` VARCHAR(255) NULL,
    `codigoPatrimonial` VARCHAR(191) NULL,
    `dataAquisicao` VARCHAR(191) NULL,
    `responsavel` VARCHAR(191) NULL,
    `observacao` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `toalhas_codigo_key`(`codigo`),
    INDEX `toalhas_status_idx`(`status`),
    INDEX `toalhas_tipo_idx`(`tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `paramentos` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(255) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `corLiturgica` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `localizacao` VARCHAR(255) NOT NULL,
    `imagem` TEXT NULL,
    `descricao` TEXT NULL,
    `historia` TEXT NULL,
    `simbolismoLiturgico` TEXT NULL,
    `material` VARCHAR(255) NULL,
    `codigoPatrimonial` VARCHAR(191) NULL,
    `dataAquisicao` VARCHAR(191) NULL,
    `responsavel` VARCHAR(191) NULL,
    `observacao` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `paramentos_codigo_key`(`codigo`),
    INDEX `paramentos_status_idx`(`status`),
    INDEX `paramentos_corLiturgica_idx`(`corLiturgica`),
    INDEX `paramentos_tipo_idx`(`tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vasos_sagrados` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(255) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `material` VARCHAR(255) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `localizacao` VARCHAR(255) NOT NULL,
    `imagem` TEXT NULL,
    `descricao` TEXT NULL,
    `historia` TEXT NULL,
    `simbolismoLiturgico` TEXT NULL,
    `codigoPatrimonial` VARCHAR(191) NULL,
    `dataAquisicao` VARCHAR(191) NULL,
    `responsavel` VARCHAR(191) NULL,
    `observacao` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `vasos_sagrados_codigo_key`(`codigo`),
    INDEX `vasos_sagrados_status_idx`(`status`),
    INDEX `vasos_sagrados_tipo_idx`(`tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `consumiveis` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(255) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `quantidadeAtual` DOUBLE NOT NULL,
    `unidadeMedida` VARCHAR(191) NOT NULL,
    `capacidadeMaxima` DOUBLE NOT NULL,
    `taxaConsumoPorDia` DOUBLE NULL,
    `taxaConsumoPorCelebracao` DOUBLE NOT NULL,
    `alertaMinimo` DOUBLE NOT NULL,
    `imagem` TEXT NULL,
    `observacao` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `consumiveis_tipo_idx`(`tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `decoracoes` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(255) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `localizacao` VARCHAR(255) NOT NULL,
    `imagem` TEXT NULL,
    `descricao` TEXT NULL,
    `historia` TEXT NULL,
    `simbolismoLiturgico` TEXT NULL,
    `material` VARCHAR(255) NULL,
    `codigoPatrimonial` VARCHAR(191) NULL,
    `dataAquisicao` VARCHAR(191) NULL,
    `responsavel` VARCHAR(191) NULL,
    `observacao` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `decoracoes_codigo_key`(`codigo`),
    INDEX `decoracoes_status_idx`(`status`),
    INDEX `decoracoes_tipo_idx`(`tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
