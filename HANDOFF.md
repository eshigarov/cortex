# Cortex — передача в новую сессию (07.12.2026)

## Ссылки
- Сайт v2: https://eshigarov.github.io/cortex-v2/ (репозиторий eshigarov/cortex-v2, ветка gh-pages)
- Старый сайт: https://eshigarov.github.io/cortex/ (не трогаем, живёт отдельно)
- Данарт (клиентский прототип, вне сайта): https://eshigarov.github.io/cortex-danart/
- Бот Данарта: @danart_demo_bot

## Исходники
- Сайт: /home/shigarov/cortex-site (Next.js 16, app router, output: export)
- Демо: /home/shigarov/cortex-demos (Vite + React, VITE_DEMO=<slug>)
- ТОиР: /home/shigarov/.openclaw/workspace/projects/toir-proto
- Нефтехим: /home/shigarov/.openclaw/workspace/projects/petro-proto
- Структура сайта: /home/shigarov/cortex-site/SITE-STRUCTURE.md (26 блоков, сквозная нумерация)

## Сборка сайта (без сети не соберётся: шрифты Google)
cd /home/shigarov/cortex-site
NEXT_BASE_PATH=/cortex-v2 NEXT_PUBLIC_DEMO_BASE=/cortex-v2 \
NODE_USE_ENV_PROXY=1 HTTP_PROXY=http://127.0.0.1:8118 HTTPS_PROXY=http://127.0.0.1:8118 \
npx next build --webpack

Внимание: next build стирает out/demos. Перед сборкой сохранить:
cp -r out/demos /tmp/demos-backup — после сборки вернуть.

## Деплой
rm -rf /tmp/ctxDeploy && mkdir -p /tmp/ctxDeploy && cp -r out/* /tmp/ctxDeploy/
touch /tmp/ctxDeploy/.nojekyll
cd /tmp/ctxDeploy && git init -q && git add -A && git commit -m "..." && git branch -M gh-pages
git push -f https://github.com/eshigarov/cortex-v2.git gh-pages

Проверять живое с ?cb=<timestamp>: GitHub Pages отдаёт HTML из кеша до минуты.

## Демо (6 штук)
legal, procurement, hr, dealer, toir, petro.
- legal/procurement/hr/dealer: VITE_DEMO=<slug> npx vite build --base=/cortex-v2/demos/<slug>/ (в cortex-demos)
- toir/petro: npx vite build --base=/cortex-v2/demos/<slug>/ (в своих projects)
- dealer-cortex и dealer-danart удалены намеренно.

## Типографика (важно держать)
Шкала: 10, 11, 12, 13, 14, 15, 16, 18, 20, 24. Без дробных.
Сайт: Onest (текст) + JetBrains Mono (метки), body 16px/1.55.
Демо: та же шкала, база 14px, шрифты self-hosted (Onest, JetBrains Mono).
toir/petro: Onest добавлен в src/index.css, размеры приведены к шкале.

## Принятые решения
- Cortex не заменяет корпоративное ПО, а добавляет слои: знания (онтология+граф), память, действие (контур+журнал).
- Hero: «Мозг компании: автоматизированные решения, которые можно проверить».
- В сценариях фильтры: «отрасль» (12 отраслей + Кросс-отраслевой) и «функция» (6).
- Советник: 5 сигналов в legal/procurement/hr, 8 в dealer.
- Ссылки на сценарии: /scenarios/?s=s1 … s15 (deep link работает).

## Что дальше
Реинжиниринг: переработать страницу /solutions (раздел «Реинжиниринг ПО») — описание, кейс, артефакты, отличия от автоматизации.
Текущий текст: «Старая legacy-система — тот же функционал на новом стеке».
Файл: app/solutions/page.tsx, блок services[1].
