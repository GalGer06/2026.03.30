-- CreateTable
CREATE TABLE `Termek` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nev` VARCHAR(191) NOT NULL,
    `ar` DECIMAL(10, 2) NOT NULL,
    `raktarDarab` INTEGER NOT NULL,
    `szin` VARCHAR(191) NOT NULL,
    `ertekeles` DECIMAL(3, 1) NOT NULL DEFAULT 0,
    `kiadasEv` INTEGER NOT NULL,
    `publikalt` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
