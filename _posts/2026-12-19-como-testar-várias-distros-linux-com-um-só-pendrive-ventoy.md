---
layout: post
title: Como testar várias distros Linux com um só pendrive (Ventoy)
date: 2026-12-19T16:08:00
categories:
  - Linux
excerpt: "Com o Ventoy você prepara o pendrive uma única vez e depois basta copiar as ISOs para testar várias distros Linux sem formatar de novo."
---

Quer testar uma distro Linux sem instalar nada? Com o **Ventoy** você prepara o pendrive uma vez e depois é só copiar as ISOs para ele.

Nada de gravar o pendrive de novo a cada distro.

## O que você precisa

* Um pendrive de 8 GB ou mais
* As ISOs das distros que quer testar
* Um computador para preparar o pendrive

## 1. Baixar o Ventoy

Baixe o Ventoy no [site oficial](https://www.ventoy.net) e extraia o arquivo.

## 2. Instalar no pendrive

No Linux, abra um terminal na pasta extraída e rode:

    sudo sh VentoyWeb.sh

Abra o endereço que aparecer no navegador, escolha o pendrive e clique em **Install**.

**Atenção:** isso apaga tudo que estiver no pendrive. Confira se escolheu o dispositivo certo.

No Windows, é só abrir o `Ventoy2Disk.exe` e fazer o mesmo.

## 3. Copiar as ISOs

Depois da instalação, o pendrive aparece com uma partição vazia.

Copie as ISOs para ela, como se fossem arquivos comuns.

Pode colocar quantas couberem.

## 4. Dar boot

Reinicie o PC e abra o menu de boot.

A tecla muda conforme o fabricante: costuma ser **F12**, **F11**, **F8** ou **Esc**.

Escolha o pendrive.

O Ventoy mostra uma lista com todas as ISOs.

Escolha uma e teste a distro rodando direto do pendrive.

## Dicas

* Para atualizar o Ventoy depois, use a opção **Update** do mesmo programa, sem apagar suas ISOs.
* Se o PC usa **Secure Boot** e o boot falhar, desative o Secure Boot na BIOS ou veja a documentação do Ventoy.
* Para ir além do teste, a maioria das distros tem o instalador dentro da própria sessão ao vivo.

Qual distro você vai testar primeiro? Conta aqui nos comentários.
