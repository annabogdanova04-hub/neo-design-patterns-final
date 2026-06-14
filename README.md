# Домашка - Фінальний проєкт

# «Генератор резюме з JSON‑опису»

## Опис завдання

У цьому фінальному домашньому завданні необхідно реалізувати генератор резюме, який демонструє застосування п'яти патернів проектування: Facade, Template Method, Factory Method, Composite, Decorator.

Завдання має на меті навчити вас:

- Правильно застосовувати патерни проектування в практичних сценаріях
- Створювати модульну, розширювану архітектуру
- Структурувати код з використанням патернів

Необхідно сформувати самодостатню HTML‑сторінку‑резюме, яка будується з єдиного джерела даних — файл `resume.json`. Усі стилі фіксовані у `styles.css`, сторонніх бібліотек або фреймворків не використовуємо. Після компіляції `main.ts` і відкриття `index.html` сторінка повинна безпомилково відобразити повне резюме, а проєкти з прапорцем `"isRecent": true` — підсвітити червоним.

## Структура проекту

```
/
├── index.html                  # Статичний макет сторінки
├── resume.json                 # Джерело даних для сторінки
├── vite.config.js              # Конфігурація Vite
├── tsconfig.json               # Конфігурація TypeScript
├── dist/                       # Директорія для збірки
└── src/
    ├── styles.css              # Базові стилі + .highlight
    ├── facade/
    │   └── ResumePage.ts       # Фасад проєкту
    ├── importer/
    │   ├── AbstractImporter.ts # Базовий Template Method
    │   └── ResumeImporter.ts   # Конкретна реалізація
    ├── blocks/                 # Конкретні блоки резюме
    │   ├── BlockFactory.ts     # Factory Method
    │   ├── HeaderBlock.ts
    │   ├── SummaryBlock.ts
    │   ├── ExperienceBlock.ts  # Composite‑контейнер
    │   ├── ProjectBlock.ts
    │   ├── EducationBlock.ts
    │   └── SkillsBlock.ts
    ├── decorators/
    │   └── HighlightDecorator.ts
    ├── models/
    │   └── ResumeModel.ts      # Типи внутрішньої моделі
    └── main.ts                 # Точка входу
```

## Запуск проекту

1. Встановлення залежностей:

   ```bash
   npm install
   ```

2. Режим розробки:

   ```bash
   npm run dev
   ```

3. Збірка для продакшену:

   ```bash
   npm run build
   ```

4. Попередній перегляд збірки:
   ```bash
   npm run preview
   ```

## Запуск проєкту

```bash
npm install
npm run dev
```

Для збірки production-версії:

```bash
npm run build
```

Після запуску `npm run dev` відкрий вказану в терміналі адресу
(наприклад, `http://localhost:3000`) — сторінка резюме згенерується
автоматично з даних у `resume.json`.

## Реалізація патернів

### 1. Facade — `src/facade/ResumePage.ts`

Клас `ResumePage` надає єдину точку входу до всієї підсистеми генерації
резюме. Метод `init(jsonPath)` приховує деталі завантаження JSON,
валідації, маппінгу та рендерингу — користувачу класу (`main.ts`)
достатньо викликати один метод:

```ts
const page = new ResumePage();
page.init("/resume.json");
```

### 2. Template Method — `src/importer/AbstractImporter.ts` → `ResumeImporter.ts`

`AbstractImporter` визначає незмінний скелет алгоритму імпорту:
`load → validate → map → render`. Метод `import()` є шаблонним і не може
бути перевизначений.

`ResumeImporter` реалізує абстрактні кроки:

- `validate()` — перевіряє наявність обов'язкових секцій
  (`header`, `summary`, `experience`, `education`, `skills`);
- `map()` — трансформує "сирий" JSON у внутрішню модель `ResumeModel`;
- `render()` — створює `BlockFactory`, генерує блоки та додає їх
  у контейнер `#resume-content`.

### 3. Factory Method — `src/blocks/BlockFactory.ts`

Клас `BlockFactory` інкапсулює створення блоків резюме. Метод
`createBlock(type, model)` приймає тип блоку (`"header"`, `"summary"`,
`"experience"`, `"education"`, `"skills"`) і повертає відповідний
інстанс, що реалізує спільний інтерфейс:

```ts
interface IBlock {
  render(): HTMLElement;
}
```

### 4. Composite — `ExperienceBlock.ts` → `ProjectBlock.ts`

`ExperienceBlock` — композитний елемент, що рендерить секцію "Досвід
роботи" та рекурсивно обробляє вкладені проєкти. `ProjectBlock` —
листовий вузол, що рендерить один проєкт і не має дітей. Обидва
реалізують `IBlock`, тож обробляються однаково.

### 5. Decorator — `src/decorators/HighlightDecorator.ts`

`HighlightDecorator` оборачує будь-який `IBlock` та додає клас
`.highlight` до згенерованого `HTMLElement`, не змінюючи внутрішню
логіку рендеру обгорнутого блоку. У `ExperienceBlock` декоратор
застосовується до проєктів з `isRecent: true`:

```ts
let block: IBlock = new ProjectBlock(project);
if (project.isRecent) {
  block = new HighlightDecorator(block);
}
```

## Як додати новий блок резюме (наприклад, "Certificates")

1. Додати тип `Certificate` у `src/models/ResumeModel.ts` та поле
   `certificates: Certificate[]` у `ResumeModel`.
2. Створити клас `CertificatesBlock.ts` у `src/blocks/`, що реалізує
   `IBlock` (метод `render(): HTMLElement`).
3. У `BlockFactory.ts`:
   - додати `"certificates"` до типу `BlockType`;
   - додати гілку `case "certificates": return new CertificatesBlock(model.certificates);`
4. У `ResumeImporter.render()` додати створення та вставку нового блоку:
   ```ts
   const certificatesBlock = factory.createBlock("certificates", model);
   container.appendChild(certificatesBlock.render());
   ```
5. Додати дані `certificates` у `resume.json`.

Завдяки Factory Method та єдиному інтерфейсу `IBlock` решта системи
(Facade, Template Method, Composite, Decorator) не потребує жодних змін.
