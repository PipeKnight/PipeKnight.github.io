---
title: "DRIG"
translationKey: "drig"
weight: 1
tagline: "DRIG: открытая реимплементация Race Driver: GRID (2008) для современных систем"
description: "DRIG — открытая реимплементация Race Driver: GRID (2008) на Rust и движке Bevy."
tech: ["Rust", "Bevy", "GPL-3.0-or-later"]
repo: "https://github.com/PipeKnight/drig-race-driver"
site: "https://pipeknight.github.io/drig-race-driver/ru/"
---

{{< figure src="https://github.com/user-attachments/assets/f46aebc0-85d4-422a-9b75-f2b3b9c99744" alt="Гонка в DRIG" caption="Скриншот DRIG. На нём контент из Race Driver: GRID (2008), который принадлежит правообладателям и не подпадает под лицензию этого сайта." loading="lazy" >}}

## Что это

DRIG — реимплементация Race Driver: GRID (2008) от Codemasters на Rust с движком [Bevy](https://bevyengine.org/). Цель — точное воссоздание: та же управляемость, ИИ, повреждения, события и меню, что в оригинальной игре, на современной открытой кодовой базе.

В репозитории нет файлов игры. DRIG читает трассы, машины, текстуры, звуки и игровые данные из вашей установленной копии GRID — так же, как OpenMW использует файлы Morrowind.

Оригинальную программу изучают в Ghidra и других инструментах обратной разработки, а её поведение заново пишут на Rust и сверяют с оригиналом. Порт не использует оригинальный код и не содержит оригинальных данных.

## Состояние

Ранняя экспериментальная версия, но в ней уже можно гоняться. Сейчас работают:

- физика машины, шины, подвеска, коробка передач и помощники водителю, перенесённые из оригинального кода;
- кольцевые гонки, Time Trial, дрифт, Touge, Demolition Derby, «24 часа Ле-Мана» и чемпионаты — выбор через оригинальное меню Race Day;
- соперники с ИИ на оригинальных гоночных траекториях;
- повреждения кузова, механики и управляемости, в том числе отрыв колёс;
- карьера (GRID World), повторы и Flashback;
- клавиатура, геймпад и руль.

Возможны вылеты, недостающие функции и отличия в картинке от оригинала. Полный список и ссылки на план работ — в [README](https://github.com/PipeKnight/drig-race-driver#status) (на английском).

## Платформы

<dl class="facts">
  <dt>Windows</dt><dd>Windows 10 или 11, один файл программы</dd>
  <dt>Linux</dt><dd>x86_64, glibc 2.35 или новее, Vulkan; AppImage или tar.gz. Пока проверено только в WSLg</dd>
  <dt>macOS</dt><dd>Apple Silicon</dd>
  <dt>Android</dt><dd>экспериментальная сборка, arm64, Android 12 или новее</dd>
</dl>

## Скачать

Сборки для каждой системы — на [странице релизов](https://github.com/PipeKnight/drig-race-driver/releases). Начните с [последнего релиза](https://github.com/PipeKnight/drig-race-driver/releases/latest); в его описании указано, что проверено на каждой системе.

## Нужна своя копия игры

Файлов игры в DRIG нет. Чтобы играть, нужна легально купленная копия Race Driver: GRID (2008) для ПК, например из Steam. Установку Steam DRIG находит сам.

DRIG — независимый проект. Он не связан с Codemasters или Electronic Arts и не одобрен ими. «Race Driver: GRID» и связанные названия — товарные знаки их владельцев. DRIG распространяется по лицензии GNU General Public License версии 3 или новее.
