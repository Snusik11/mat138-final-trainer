export const task3Data = {
  theory: {
    overviewRu:
      'Задача №3 (13 баллов) проверяет умение находить радиус и интервал сходимости степенных рядов $\\sum c_n (x - a)^n$ (часто два подпункта: a и b). В 80% случаев (как в Variant 0) используется признак Даламбера для нахождения конечного $R > 0$, а на двух граничных точках применяются $p$-ряд ($\\sum 1/n^p$) и признак Лейбница для знакочередующихся рядов. В 20% усложнений попадаются $R = 0$ (факториал в числителе), $R = \\infty$ (факториал в знаменателе), чётные/пропущенные степени $(x - a)^{2n}$ (ловушка с корнем из радиуса!), признак Коши (радикальный) и интегральный/предельный тест на концах.',
    formulas: [
      {
        nameEn: 'Power Series General Form',
        nameRu: 'Степенной ряд с центром $a$ (Lecture 8, p.2)',
        latex: '\\sum_{n=0}^{\\infty} c_n (x - a)^n = c_0 + c_1(x-a) + c_2(x-a)^2 + \\dots',
        noteRu: 'Если внутри стоит $(kx + b)^n = k^n(x + b/k)^n$, центр равен $a = -b/k$, либо проще проверять сразу $|u_{n+1}/u_n| < 1$.',
      },
      {
        nameEn: 'Ratio Test (d’Alembert) for Power Series',
        nameRu: 'Признак Даламбера для степенного ряда (Lecture 8, p.4–5)',
        latex: 'L = \\lim_{n\\to\\infty} \\left|\\frac{u_{n+1}}{u_n}\\right| < 1 \\quad\\text{или}\\quad R = \\lim_{n\\to\\infty} \\left|\\frac{c_n}{c_{n+1}}\\right|',
        noteRu: 'Надёжнее писать целиком $|u_{n+1}/u_n| < 1$ с $(x-a)$ внутри: тогда не ошибёшься, даже если стоит $(x-a)^{2n}$ или $(3x+1)^n$!',
      },
      {
        nameEn: 'Root Test (Cauchy)',
        nameRu: 'Радикальный признак Коши (Lecture 6 & Series_cheatsheet)',
        latex: 'L = \\lim_{n\\to\\infty} \\sqrt[n]{|u_n|} < 1',
        noteRu: 'Идеален, когда ВСЯ скобка целиком возведена в степень $n$: например $\\left(\\frac{n+1}{2n+1}\\right)^n (x-2)^n$.',
      },
      {
        nameEn: 'p-Series & Harmonic Test',
        nameRu: 'Эталонный $p$-ряд (для проверки граничных точек!)',
        latex: '\\sum_{n=1}^{\\infty} \\frac{1}{n^p}:\\quad \\begin{cases} \\text{сходится (conv)}, & p > 1, \\\\ \\text{расходится (div)}, & p \\le 1. \\end{cases}',
        noteRu: 'Гармонический ряд $\\sum 1/n$ ($p=1$) РАСХОДИТСЯ, а $\\sum 1/n^2$ ($p=2$) СХОДИТСЯ.',
      },
      {
        nameEn: 'Alternating Series Test (Leibniz)',
        nameRu: 'Признак Лейбница (знакочередующиеся концы)',
        latex: '\\sum_{n=1}^{\\infty} (-1)^n b_n\\; (b_n > 0)\\; \\text{сходится, если } b_{n+1} \\le b_n \\text{ и } \\lim_{n\\to\\infty} b_n = 0.',
        noteRu: 'Обычно на одном из двух концов $(-1)^n / n^p$ ($0 < p \\le 1$) сходится условно по Лейбницу, поэтому один конец квадратный $[$, а другой круглый $)$.',
      },
    ],
    algorithm: [
      {
        title: 'Примени признак Даламбера (или Коши) к общему члену $u_n(x)$',
        detailRu:
          'Выпиши модуль отношения $|u_{n+1}/u_n|$ (или $\\sqrt[n]{|u_n|}$, если всё в степени $n$). Вынеси $|x - a|$ (или $|kx+b|$) за знак предела $\\lim_{n\\to\\infty}$, а предел числовой части вычисли отдельно.',
        example: 'Variant 0 (a): $\\left|\\frac{u_{n+1}}{u_n}\\right| = \\frac{|x-1|^{n+1}}{(n+1)4^{n+1}} \\cdot \\frac{n 4^n}{|x-1|^n} = \\frac{n}{n+1}\\cdot\\frac{|x-1|}{4} \\xrightarrow{n\\to\\infty} \\frac{|x-1|}{4}$.',
      },
      {
        title: 'Найди открытый интервал сходимости из неравенства $L(x) < 1$',
        detailRu:
          'Приравняй найденный предел к $< 1$. Если в пределе получился $0$ (например, из-за $n!$ в знаменателе) — ряд сходится при ВСЕХ $x \\in (-\\infty, \\infty)$, $R = \\infty$, концы проверять не надо! Если предел равен $\\infty$ при $x \\ne a$ — сходится только в одной точке $x = a$, $R = 0$.',
        example: 'Variant 0 (a): $\\frac{|x-1|}{4} < 1 \\iff |x-1| < 4 \\iff -4 < x - 1 < 4 \\iff -3 < x < 5$ (радиус $R = 4$).',
      },
      {
        title: 'Подставь ЛЕВЫЙ конец в исходный ряд и упрости $(-1)^n$',
        detailRu:
          'Подставь найденное левое граничное значение $x = x_{\\text{left}}$ В САМЫЙ ПЕРВЫЙ РЯД $\\sum u_n(x_{\\text{left}})$. Обязательно сократи степени $c^n$: после подстановки всегда остаётся $(-1)^n$!',
        example: 'При $x = -3$: $(x-1)^n = (-4)^n = (-1)^n 4^n$. Сокращаем $4^n$: получаем $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$.',
      },
      {
        title: 'Исследуй числовой ряд в левом конце по схеме из Series_cheatsheet.pdf',
        detailRu:
          'Сначала проверь $\\lim b_n = 0$ (тест расходимости!). Если $0$, и есть $(-1)^n$ — проверь убывание $b_{n+1} \\le b_n$ для признака Лейбница (или абсолютную сходимость через $p$-ряд). Если ряд сходится — ставь квадратную скобку $[$; если расходится — круглую $($.',
        example: 'Для $\\sum \\frac{(-1)^n}{n}$: $b_n = 1/n$ положительно, монотонно убывает и $\\lim 1/n = 0 \\implies$ сходится по признаку Лейбница $\\implies$ точка $x=-3$ ВКЛЮЧАЕТСЯ.',
      },
      {
        title: 'Повтори шаги 3–4 для ПРАВОГО конца и запиши итоговый интервал',
        detailRu:
          'Подставь $x = x_{\\text{right}}$ в исходный ряд (степени $c^n$ сократятся в $+1$). Классифицируй полученный знакоположительный ряд ($p$-ряд, сравнение или тест расходимости) и выпиши финальный ответ: $(a, b)$, $[a, b)$, $(a, b]$ или $[a, b]$.',
        example: 'При $x = 5$: $\\frac{(5-1)^n}{n4^n} = \\frac{1}{n}$ — гармонический ряд ($p=1 \\le 1$), расходится $\\implies$ точка $5$ НЕ включается. Итого: $[-3, 5)$.',
      },
    ],
    complications20: [
      {
        title: 'Чётная или сдвинутая степень $(x - a)^{2n}$ или $(kx + b)^n$',
        trigger: 'Степень $x$ отличается от $n$ (стоит $2n$ или $3n$) или коэффициент при $x$ не равен $1$.',
        howToHandle: 'В $|u_{n+1}/u_n|$ вместо $|x-a|$ вылезет $|x-a|^2$! Тогда $|x-a|^2 < C \\implies |x-a| < \\sqrt{C}$, то есть $R = \\sqrt{C}$, а НЕ $C$! Для $(kx+b)^n$ либо вынеси $|k|^n$, либо решай $|kx+b| < C$.',
        miniExample: 'Если $\\lim \\frac{|x-2|^2}{9} < 1$, то $R = \\sqrt{9} = 3$, интервал $(-1, 5)$.',
      },
      {
        title: 'Крайние случаи радиуса: $R = 0$ и $R = \\infty$',
        trigger: 'В ряде стоит факториал $n!$, $(2n)!$ или степень $n^n$.',
        howToHandle: 'Если $n!$ в числителе — предел $\\lim |u_{n+1}/u_n| = \\infty$ при любом $x \\ne a$, ответ: только $\{a\}$ ($R=0$). Если $n!$ в знаменателе — предел равен $0 < 1$ для всех $x$, ответ: $(-\\infty, \\infty)$ ($R=\\infty$).',
        miniExample: '$\\sum n! (x-2)^n \\implies R=0,\\; x\\in\\{2\\}$. $\\sum \\frac{x^n}{n!} \\implies R=\\infty,\\; (-\\infty, \\infty)$.',
      },
      {
        title: 'Радикальный признак Коши вместо Даламбера',
        trigger: 'Видишь конструкцию вида $\\left(\\frac{an+b}{cn+d}\\right)^n (x-x_0)^n$ или $2^{n^2} x^n$.',
        howToHandle: 'Признак Даламбера здесь утонет в громоздких дробях $(n+1)^{n+1}/n^n$. Извлеки корень $n$-й степени $\\sqrt[n]{|u_n|}$ — степень $n$ мгновенно пропадёт!',
        miniExample: '$\\sqrt[n]{\\left(\\frac{n+1}{2n+1}\\right)^n |x-1|^n} = \\frac{n+1}{2n+1}|x-1| \\to \\frac{1}{2}|x-1| < 1 \\implies R=2$.',
      },
      {
        title: 'Хитрые граничные точки (Интегральный тест, Сравнение, $\\lim a_n \\ne 0$)',
        trigger: 'После подстановки конца получается $\\frac{1}{n\\ln n}$, $\\frac{1}{\\sqrt{n^2+1}}$ или $\\frac{n}{n+1}$.',
        howToHandle: 'Не ставь автоматом Лейбница или $p$-ряд! Сначала проверь $\\lim b_n = 0$. Если $b_n \\sim 1/n$ (как $\\frac{1}{\\sqrt{n^2+1}}$) — докажи расходимость через Limit Comparison с $1/n$. Если $\\frac{1}{n\\ln n}$ — бери интеграл $\\int_2^{\\infty} \\frac{dx}{x\\ln x} = \\infty$.',
        miniExample: 'Для $\\sum \\frac{(x-3)^n}{n\\ln n}$ при $x=4$ получаем $\\sum \\frac{1}{n\\ln n}$ — расходится по интегральному тесту!',
      },
    ],
    decisionTree: [
      {
        question: '1. Все множители с $n$ (кроме, возможно, полинома) стоят в $n$-й степени $(...)^n$?',
        yesAction: 'Бери Root Test (Коши): $L = \\lim \\sqrt[n]{|u_n|} < 1$ — степень $n$ сразу исчезнет!',
        noNext: 'Перейди к Ratio Test (Даламбера): $L = \\lim |u_{n+1}/u_n| < 1$.',
      },
      {
        question: '2. Чему равен найденный предел $L$?',
        yesAction: 'Если $L=0$ для всех $x$: ответ $(-\\infty, \\infty)$, $R=\\infty$. Если $L=\\infty$ при $x\\ne a$: ответ $\\{a\\}$, $R=0$. Если $0 < L < \\infty$: раскрой $|x-a| < R$, получи $(a-R, a+R)$ и ПРОВЕРЬ ОБА КОНЦА!',
        noNext: 'Если стоит $|x-a|^k$, не забудь извлечь корень $R = (\\dots)^{1/k}$.',
      },
      {
        question: '3. На граничной точке $x = x_0$: стремится ли $|u_n(x_0)| \\to 0$?',
        yesAction: 'Если НЕТ ($\\lim \\ne 0$) — сразу расходится по Divergence Test! Если ДА — смотри: со знаком $(-1)^n$ бери Лейбница (или абс. сходимость через $p$-ряд), без знака бери $p$-ряд / Comparison / Limit Comparison / Integral Test.',
        noNext: 'Срочно проверь вычисление предела на конце.',
      },
    ],
    traps: [
      {
        title: 'Ловушка 1: Забыли проверить граничные точки!',
        detailRu: 'Ratio Test определяет только радиус $R$ и открытый интервал $(a-R, a+R)$, но НИЧЕГО не говорит про концы! За непроверенные концы снимают до половины баллов за подпункт.',
      },
      {
        title: 'Ловушка 2: Радиус $R$ для $(3x + 1)^n$ и $(x - 1)^n/4^n$',
        detailRu: 'Для $\\sum \\frac{(3x+1)^n}{n^2}$ предел даёт $|3x+1| < 1$, т.е. $|x + 1/3| < 1/3$ ($R = 1/3$, а НЕ $1$!).',
      },
      {
        title: 'Ловушка 3: Расходятся $1/\\sqrt{n}$ и $\\sum (-1)^n \\frac{n}{n+1}$',
        detailRu: 'Для сходимости по Лейбницу мало знака $(-1)^n$! В $\\sum (-1)^n \\frac{n}{n+1}$ предел $\\frac{n}{n+1} \\to 1 \\ne 0$, так что ряд РАСХОДИТСЯ сразу по Divergence Test.',
      },
      {
        title: 'Ловушка 4: Перепутана скобка для $(x - a)^{2n}$',
        detailRu: 'При замене $n \\to n+1$ выражение $(x-1)^{2n}$ превращается в $(x-1)^{2(n+1)} = (x-1)^{2n+2}$, поэтому отношение даёт $(x-1)^2$, а не $(x-1)$.',
      },
    ],
  },
  problems: [
    {
      id: 't3-v0',
      taskNum: 3,
      isVariant0: true,
      tier: 'v0',
      source: 'Final Card № 0 · Task 3 (13 pts)',
      difficulty: 'Exam Core',
      variation: 'Ratio Test + Endpoints',
      statement: 'Find the intervals of convergence:\n$$\\text{a) } \\sum_{n=1}^{\\infty} \\frac{(x - 1)^n}{n\\, 4^n};\\qquad\\qquad \\text{b) } \\sum_{n=1}^{\\infty} \\frac{(3x + 1)^n}{n^2}.$$',
      hint: 'В обоих пунктах применяем Ratio Test, получаем открытые интервалы $(-3, 5)$ и $(-2/3, 0)$, а затем ОБЯЗАТЕЛЬНО подставляем оба конца в исходные ряды!',
      steps: [
        {
          title: 'Часть a) Нахождение радиуса по признаку Даламбера',
          explanation: 'Для $u_n = \\frac{(x-1)^n}{n 4^n}$ вычисляем $\\lim_{n\\to\\infty} \\left|\\frac{u_{n+1}}{u_n}\\right|$:',
          math: '\\lim_{n\\to\\infty} \\left|\\frac{(x-1)^{n+1}}{(n+1)4^{n+1}} \\cdot \\frac{n 4^n}{(x-1)^n}\\right| = \\lim_{n\\to\\infty} \\frac{n}{n+1}\\cdot\\frac{|x-1|}{4} = \\frac{|x-1|}{4}',
        },
        {
          title: 'Часть a) Открытый интервал сходимости',
          explanation: 'По признаку Даламбера ряд абсолютно сходится при $L < 1$:',
          math: '\\frac{|x - 1|}{4} < 1 \\iff |x - 1| < 4 \\iff -4 < x - 1 < 4 \\iff -3 < x < 5\\quad (R = 4)',
        },
        {
          title: 'Часть a) Проверка концов $x = -3$ и $x = 5$',
          explanation: 'Подставляем левый конец $x = -3$: $(-3-1)^n = (-4)^n = (-1)^n 4^n$. После сокращения на $4^n$ получаем знакочередующийся гармонический ряд, который СХОДИТСЯ по признаку Лейбница ($1/n \\downarrow 0$). При $x = 5$: $\\frac{4^n}{n 4^n} = \\frac{1}{n}$ — гармонический ряд ($p=1 \\le 1$), РАСХОДИТСЯ.',
          math: 'x = -3:\\; \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}\\; (\\text{conv, AST});\\qquad x = 5:\\; \\sum_{n=1}^{\\infty} \\frac{1}{n}\\; (\\text{div, } p=1) \\implies I_a = [-3,\\, 5)',
        },
        {
          title: 'Часть b) Нахождение открытого интервала по признаку Даламбера',
          explanation: 'Для $v_n = \\frac{(3x+1)^n}{n^2}$ вычисляем предел отношения:',
          math: '\\lim_{n\\to\\infty} \\left|\\frac{(3x+1)^{n+1}}{(n+1)^2} \\cdot \\frac{n^2}{(3x+1)^n}\\right| = \\lim_{n\\to\\infty} \\left(\\frac{n}{n+1}\\right)^2 |3x+1| = |3x + 1|',
        },
        {
          title: 'Часть b) Решение неравенства для $x$',
          explanation: 'Требуем $|3x + 1| < 1$:',
          math: '-1 < 3x + 1 < 1 \\iff -2 < 3x < 0 \\iff -\\frac{2}{3} < x < 0\\quad \\left(\\text{center } a=-\\frac{1}{3},\\; R=\\frac{1}{3}\\right)',
        },
        {
          title: 'Часть b) Проверка концов $x = -2/3$ и $x = 0$',
          explanation: 'При $x = -2/3$: $3x+1 = -1$, ряд $\\sum_{n=1}^\\infty \\frac{(-1)^n}{n^2}$ сходится абсолютно ($\\sum |v_n| = \\sum 1/n^2$ — $p$-ряд с $p=2 > 1$). При $x = 0$: $3x+1 = 1$, ряд $\\sum_{n=1}^\\infty \\frac{1}{n^2}$ также сходится ($p = 2 > 1$). Оба конца включаются!',
          math: 'I_b = \\left[-\\frac{2}{3},\\, 0\\right]',
        },
      ],
      answer: '\\text{a) } [-3,\\, 5);\\qquad\\qquad \\text{b) } \\left[-\\frac{2}{3},\\, 0\\right]',
      plot: {
        kind: 'interval-line',
        label: 'Variant 0: Intervals of Convergence for (a) and (b)',
        intervals: [
          {
            label: 'a) Σ (x-1)^n / (n·4^n)',
            kind: 'finite',
            center: 1,
            centerLabel: '1',
            left: -3,
            leftLabel: '-3',
            right: 5,
            rightLabel: '5',
            leftClosed: true,
            rightClosed: false,
            leftTest: 'AST conv',
            rightTest: 'p=1 div',
          },
          {
            label: 'b) Σ (3x+1)^n / n^2',
            kind: 'finite',
            center: -1 / 3,
            centerLabel: '-1/3',
            left: -2 / 3,
            leftLabel: '-2/3',
            right: 0,
            rightLabel: '0',
            leftClosed: true,
            rightClosed: true,
            leftTest: 'p=2 abs.conv',
            rightTest: 'p=2 conv',
          },
        ],
      },
    },
    {
      id: 't3-c1',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Lecture 8 (p.3, #4) · Standard Shifted',
      difficulty: 'Basic',
      variation: 'Ratio Test + Endpoints',
      statement: 'Find the radius and interval of convergence of the power series:\n$$\\sum_{n=1}^{\\infty} \\frac{(x - 3)^n}{n\\, 2^n}.$$',
      hint: 'Центр $a = 3$, радиус $R = 2$. Поведение на концах точно такое же, как в Variant 0 (a): один конец по Лейбницу, второй гармонический.',
      steps: [
        {
          title: 'Применение признака Даламбера',
          explanation: 'Составляем предел отношения соседних членов:',
          math: 'L = \\lim_{n\\to\\infty} \\left|\\frac{(x-3)^{n+1}}{(n+1)2^{n+1}} \\cdot \\frac{n\\,2^n}{(x-3)^n}\\right| = \\lim_{n\\to\\infty} \\frac{n}{n+1}\\cdot\\frac{|x-3|}{2} = \\frac{|x-3|}{2}',
        },
        {
          title: 'Открытый интервал и радиус $R$',
          explanation: 'Из $L < 1$:',
          math: '\\frac{|x-3|}{2} < 1 \\iff |x-3| < 2 \\iff 1 < x < 5\\quad (R = 2)',
        },
        {
          title: 'Проверка левого конца $x = 1$',
          explanation: 'При $x = 1$: $(1-3)^n = (-2)^n = (-1)^n 2^n$. Сокращаем $2^n$:',
          math: '\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n} \\quad\\text{сходится по признаку Лейбница (} b_n=\\frac{1}{n} \\downarrow 0\\text{)}',
        },
        {
          title: 'Проверка правого конца $x = 5$',
          explanation: 'При $x = 5$: $(5-3)^n = 2^n$, ряд сводится к гармоническому:',
          math: '\\sum_{n=1}^{\\infty} \\frac{1}{n} \\quad\\text{расходится (} p = 1 \\le 1\\text{)}',
        },
        {
          title: 'Итоговый интервал',
          explanation: 'Левый конец включаем, правый нет:',
          math: 'R = 2,\\qquad I = [1,\\, 5)',
        },
      ],
      answer: 'R = 2,\\qquad I = [1,\\, 5)',
      plot: {
        kind: 'interval-line',
        label: 'Lecture 8 Ex: Σ (x-3)^n / (n·2^n)',
        intervals: [
          { label: 'Interval of convergence', kind: 'finite', center: 3, centerLabel: '3', left: 1, leftLabel: '1', right: 5, rightLabel: '5', leftClosed: true, rightClosed: false, leftTest: 'AST conv', rightTest: 'p=1 div' },
        ],
      },
    },
    {
      id: 't3-c2',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Thomas Ch.10.7 · Alternating Power Series',
      difficulty: 'Medium',
      variation: 'Ratio Test + Endpoints',
      statement: 'Find the interval of convergence of the series:\n$$\\sum_{n=1}^{\\infty} \\frac{(-1)^n (x + 2)^n}{\\sqrt{n}\\, 3^n}.$$',
      hint: 'Заранее стоящий знак $(-1)^n$ влияет на то, какой именно из двух концов включится! Здесь на левом конце $(-1)^n(-1)^n = +1$, так что включится ПРАВЫЙ конец!',
      steps: [
        {
          title: 'Запись исходного ряда и проверка центра $a = -2$',
          explanation: 'Перепишем ряд в виде $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n}} \\left(\\frac{x+2}{3}\\right)^n$, откуда центр ряда $a = -2$.',
          math: 'u_n(x) = \\frac{(-1)^n (x + 2)^n}{\\sqrt{n}\\, 3^n}',
        },
        {
          title: 'Модуль отношения для Даламбера',
          explanation: 'Множитель $(-1)^n$ исчезает под модулем $|u_{n+1}/u_n|$:',
          math: 'L = \\lim_{n\\to\\infty} \\sqrt{\\frac{n}{n+1}} \\cdot \\frac{|x+2|}{3} = \\frac{|x+2|}{3} < 1',
        },
        {
          title: 'Открытый интервал сходимости и радиус $R$',
          explanation: 'Решаем неравенство $|x+2| < 3$:',
          math: '-3 < x + 2 < 3 \\iff -5 < x < 1\\qquad (R = 3)',
        },
        {
          title: 'Подстановка левого конца $x = -5$',
          explanation: 'При $x = -5$: $(x+2)^n = (-3)^n = (-1)^n 3^n$. Два знака $(-1)^n \\cdot (-1)^n = (-1)^{2n} = +1$ схлопываются в плюс!',
          math: '\\sum_{n=1}^{\\infty} \\frac{(-1)^n (-1)^n 3^n}{\\sqrt{n}\\,3^n} = \\sum_{n=1}^{\\infty} \\frac{1}{n^{1/2}} \\quad\\text{расходится (} p = \\frac{1}{2} \\le 1\\text{)}',
        },
        {
          title: 'Подстановка правого конца $x = 1$',
          explanation: 'При $x = 1$: $(1+2)^n = 3^n$, остаётся $(-1)^n$:',
          math: '\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n}} \\quad\\text{сходится по Лейбницу (} \\frac{1}{\\sqrt{n}} \\downarrow 0\\text{)}',
        },
        {
          title: 'Вывод и запись интервала',
          explanation: 'Именно поэтому нельзя угадывать скобки «всегда квадратная слева» — всегда нужно подставлять в исходный ряд!',
          math: 'I = (-5,\\, 1]',
        },
      ],
      answer: 'I = (-5,\\, 1]',
      plot: {
        kind: 'interval-line',
        label: 'Thomas Ex: (-1)^n reverses which endpoint converges',
        intervals: [
          { label: 'Interval', kind: 'finite', center: -2, centerLabel: '-2', left: -5, leftLabel: '-5', right: 1, rightLabel: '1', leftClosed: false, rightClosed: true, leftTest: 'p=1/2 div', rightTest: 'AST conv' },
        ],
      },
    },
    {
      id: 't3-c3',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Variant 0 (b) Analog · Linear Scaling',
      difficulty: 'Medium',
      variation: 'Linear Inside Power (kx+b)',
      statement: 'Find the interval of convergence:\n$$\\sum_{n=1}^{\\infty} \\frac{(2x - 5)^n}{n\\, 3^n}.$$',
      hint: 'Условие Даламбера: $\\frac{|2x-5|}{3} < 1 \\iff -3 < 2x - 5 < 3 \\iff 1 < x < 4$. Затем проверь $x=1$ и $x=4$.',
      steps: [
        {
          title: 'Запись общего члена ряда и выбор признака',
          explanation: 'Выделяем центр $a = \\frac{5}{2}$ и выносим $2^n$ или применяем Даламбера прямо к $(2x-5)^n$:',
          math: 'u_n(x) = \\frac{(2x - 5)^n}{n\\,3^n}',
        },
        {
          title: 'Признак Даламбера',
          explanation: 'Находим предел отношения:',
          math: 'L = \\lim_{n\\to\\infty} \\frac{n}{n+1}\\cdot\\frac{|2x-5|}{3} = \\frac{|2x-5|}{3} < 1',
        },
        {
          title: 'Открытый интервал и радиус $R$',
          explanation: 'Решаем двойное неравенство $-3 < 2x - 5 < 3$:',
          math: '2 < 2x < 8 \\iff 1 < x < 4\\quad \\left(\\text{center } \\frac{5}{2},\\; R = \\frac{3}{2}\\right)',
        },
        {
          title: 'Проверка левого конца $x = 1$',
          explanation: 'При $x = 1$: $2(1)-5 = -3$, после сокращения $3^n$ получаем знакочередующийся гармонический ряд:',
          math: '\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}\\; (\\text{сходится по Лейбницу, AST})',
        },
        {
          title: 'Проверка правого конца $x = 4$ и центр',
          explanation: 'При $x = 4$: $2(4)-5 = 3 \\implies \\sum \\frac{1}{n}$ расходится ($p=1$). Середина $\\frac{1+4}{2} = \\frac{5}{2}$ совпадает с центром!',
          math: 'R = \\frac{3}{2},\\qquad I = [1,\\, 4)',
        },
      ],
      answer: 'I = [1,\\, 4)',
      plot: {
        kind: 'interval-line',
        label: 'Linear Scaling: Σ (2x-5)^n / (n·3^n)',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 2.5, centerLabel: '5/2', left: 1, leftLabel: '1', right: 4, rightLabel: '4', leftClosed: true, rightClosed: false, leftTest: 'AST conv', rightTest: 'p=1 div' },
        ],
      },
    },
    {
      id: 't3-c4',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Ryabushko Ч.2 ИДЗ 11.2 · Quadratic Denom',
      difficulty: 'Basic',
      variation: 'Both Endpoints Converge',
      statement: 'Find the interval of convergence:\n$$\\sum_{n=1}^{\\infty} \\frac{(x + 1)^n}{n^2\\, 2^n}.$$',
      hint: 'Так как в знаменателе $n^2$ ($p = 2 > 1$), на обоих концах ряд сойдётся абсолютно!',
      steps: [
        {
          title: 'Признак Даламбера',
          explanation: 'Находим предел отношения $u_{n+1}/u_n$:',
          math: 'L = \\lim_{n\\to\\infty} \\left(\\frac{n}{n+1}\\right)^2 \\frac{|x+1|}{2} = \\frac{|x+1|}{2}',
        },
        {
          title: 'Открытый интервал и радиус $R$',
          explanation: 'Из $L < 1$ получаем $|x+1| < 2$:',
          math: '-2 < x + 1 < 2 \\iff -3 < x < 1\\quad (R = 2)',
        },
        {
          title: 'Левый конец $x = -3$',
          explanation: 'Подставляем $x = -3 \\implies (x+1)^n = (-2)^n = (-1)^n 2^n$:',
          math: '\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2} \\quad\\text{сходится абсолютно, так как } \\sum \\frac{1}{n^2}\\; (p=2>1)\\text{ сходится}',
        },
        {
          title: 'Правый конец $x = 1$',
          explanation: 'Подставляем $x = 1 \\implies (1+1)^n = 2^n$:',
          math: '\\sum_{n=1}^{\\infty} \\frac{1}{n^2} \\quad\\text{сходится (} p=2>1\\text{)}',
        },
        {
          title: 'Ответ',
          explanation: 'Оба конца включаются в интервал сходимости:',
          math: 'I = [-3,\\, 1]',
        },
      ],
      answer: 'I = [-3,\\, 1]',
      plot: {
        kind: 'interval-line',
        label: 'Ryabushko: Both endpoints converge (p = 2)',
        intervals: [
          { label: 'Interval', kind: 'finite', center: -1, centerLabel: '-1', left: -3, leftLabel: '-3', right: 1, rightLabel: '1', leftClosed: true, rightClosed: true, leftTest: 'p=2 abs.conv', rightTest: 'p=2 conv' },
        ],
      },
    },
    {
      id: 't3-c5',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Lecture 8 · Divergence Test at Both Ends',
      difficulty: 'Basic',
      variation: 'Open Interval (Divergence Test)',
      statement: 'Find the interval of convergence:\n$$\\sum_{n=1}^{\\infty} \\frac{n\\, (x - 2)^n}{3^n}.$$',
      hint: 'Множитель $n$ стоит в ЧИСЛИТЕЛЕ! Поэтому на концах $u_n$ не стремится к нулю — оба конца расходятся по Divergence Test.',
      steps: [
        {
          title: 'Выделение структуры общего члена',
          explanation: 'Здесь $n$ стоит в числителе (а не в знаменателе!), центр ряда $a = 2$:',
          math: 'u_n(x) = n\\left(\\frac{x-2}{3}\\right)^n',
        },
        {
          title: 'Признак Даламбера',
          explanation: 'Находим радиус сходимости:',
          math: 'L = \\lim_{n\\to\\infty} \\frac{n+1}{n} \\cdot \\frac{|x-2|}{3} = \\frac{|x-2|}{3}',
        },
        {
          title: 'Открытый интервал сходимости',
          explanation: 'Требуем $\\frac{|x-2|}{3} < 1$:',
          math: '|x - 2| < 3 \\iff -1 < x < 5\\quad (R = 3)',
        },
        {
          title: 'Левый конец $x = -1$',
          explanation: 'Получаем $\\sum_{n=1}^{\\infty} (-1)^n n$. Здесь $\\lim_{n\\to\\infty} |(-1)^n n| = \\infty \\ne 0$ — не выполнен необходимый признак сходимости (Divergence Test):',
          math: '\\lim_{n\\to\\infty} (-1)^n n \\ne 0 \\implies \\text{diverges}',
        },
        {
          title: 'Правый конец $x = 5$ и итог',
          explanation: 'Получаем $\\sum_{n=1}^{\\infty} n$, где $\\lim_{n\\to\\infty} n = \\infty \\ne 0$ — также расходится по Divergence Test.',
          math: 'R = 3,\\qquad I = (-1,\\, 5)',
        },
      ],
      answer: 'I = (-1,\\, 5)',
      plot: {
        kind: 'interval-line',
        label: 'Open interval: Divergence Test fails at both endpoints',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 2, centerLabel: '2', left: -1, leftLabel: '-1', right: 5, rightLabel: '5', leftClosed: false, rightClosed: false, leftTest: 'lim≠0 div', rightTest: 'lim≠0 div' },
        ],
      },
    },
    {
      id: 't3-c6',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Thomas Ch.10.7 · Mixed Rational Coeff',
      difficulty: 'Medium',
      variation: 'Ratio Test + Endpoints',
      statement: 'Find the interval of convergence:\n$$\\sum_{n=1}^{\\infty} \\frac{n + 1}{2n + 1}\\cdot \\frac{(x - 4)^n}{5^n}.$$',
      hint: 'Фактор $\\frac{n+1}{2n+1} \\to \\frac{1}{2}$ при $n\\to\\infty$, поэтому на открытом интервале он не влияет на $R = 5$, зато НА КОНЦАХ общий член $\\to \\pm \\frac{1}{2} \\ne 0$!',
      steps: [
        {
          title: 'Составление отношения Даламбера',
          explanation: 'Обозначим $u_n = \\frac{n+1}{2n+1}\\cdot\\frac{(x-4)^n}{5^n}$ и запишем $\\left|\\frac{u_{n+1}}{u_n}\\right|$:',
          math: '\\left|\\frac{u_{n+1}}{u_n}\\right| = \\frac{n+2}{2n+3} \\cdot \\frac{2n+1}{n+1} \\cdot \\frac{|x - 4|}{5}',
        },
        {
          title: 'Вычисление предела и радиуса $R$',
          explanation: 'Отношение $\\frac{(n+2)(2n+1)}{(2n+3)(n+1)} = \\frac{2n^2+5n+2}{2n^2+5n+3} \\xrightarrow{n\\to\\infty} 1$:',
          math: 'L = 1 \\cdot \\frac{|x-4|}{5} < 1 \\iff -1 < x < 9\\quad (R = 5)',
        },
        {
          title: 'Проверка левого конца $x = -1$',
          explanation: 'Подставляем $x = -1 \\implies (x-4)^n = (-5)^n = (-1)^n 5^n$. Сокращаем $5^n$:',
          math: 'u_n(-1) = (-1)^n \\frac{n+1}{2n+1},\\qquad \\lim_{n\\to\\infty} |u_n(-1)| = \\frac{1}{2} \\ne 0 \\implies \\text{diverges (Divergence Test)}',
        },
        {
          title: 'Проверка правого конца $x = 9$',
          explanation: 'Подставляем $x = 9$: получаем $\\sum \\frac{n+1}{2n+1}$, предел общего члена равен $1/2 \\ne 0$:',
          math: '\\lim_{n\\to\\infty} \\frac{n+1}{2n+1} = \\frac{1}{2} \\ne 0 \\implies \\text{diverges}',
        },
        {
          title: 'Итоговый интервал',
          explanation: 'Оба конца исключаются:',
          math: 'I = (-1,\\, 9)',
        },
      ],
      answer: 'I = (-1,\\, 9)',
      plot: {
        kind: 'interval-line',
        label: 'Divergence Test (lim = 1/2 ≠ 0) opens both endpoints',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 4, centerLabel: '4', left: -1, leftLabel: '-1', right: 9, rightLabel: '9', leftClosed: false, rightClosed: false, leftTest: 'lim≠0 div', rightTest: 'lim≠0 div' },
        ],
      },
    },
    {
      id: 't3-h1',
      taskNum: 3,
      isVariant0: false,
      tier: 'hard',
      source: '20% Complication · Extreme Radii (R = 0 & R = ∞)',
      difficulty: 'Hard',
      variation: 'R = 0 and R = ∞',
      statement: 'Find the radius and interval of convergence:\n$$\\text{a) } \\sum_{n=0}^{\\infty} \\frac{(-1)^n (x + 3)^n}{n!};\\qquad\\qquad \\text{b) } \\sum_{n=0}^{\\infty} n!\\, (2x - 1)^n.$$',
      hint: 'Ловушка 20%: в (a) факториал в знаменателе даёт $L = 0$ при ВСЕХ $x$ ($R = \\infty$). В (b) факториал в числителе даёт $L = \\infty$ при $2x-1 \\ne 0$ ($R = 0$).',
      steps: [
        {
          title: 'Часть a) Запись отношения Даламбера с $n!$',
          explanation: 'Для $u_n = \\frac{(-1)^n (x+3)^n}{n!}$ берём модуль отношения:',
          math: '\\left|\\frac{u_{n+1}}{u_n}\\right| = \\frac{|x+3|^{n+1}}{(n+1)!} \\cdot \\frac{n!}{|x+3|^n} = \\frac{|x+3|}{n+1}',
        },
        {
          title: 'Часть a) Предел при $n \\to \\infty$',
          explanation: 'При любом фиксированном $x \\in \\mathbb{R}$ знаменатель $n+1$ растёт неограниченно:',
          math: 'L = \\lim_{n\\to\\infty} \\frac{|x+3|}{n+1} = 0 < 1\\quad \\forall x \\in \\mathbb{R}',
        },
        {
          title: 'Часть a) Ответ для $R = \\infty$',
          explanation: 'Так как предел меньше $1$ при любом $x \\in \\mathbb{R}$, ряд сходится везде, концов нет:',
          math: 'R_a = \\infty,\\qquad I_a = (-\\infty,\\, \\infty)',
        },
        {
          title: 'Часть b) Предел Даламбера с $n!$ в числителе',
          explanation: 'Если $2x - 1 = 0$ ($x = 1/2$), то все члены кроме $n=0$ равны нулю, и ряд тривиально сходится. Если $x \\ne 1/2$:',
          math: 'L = \\lim_{n\\to\\infty} \\frac{(n+1)!\\,|2x-1|^{n+1}}{n!\\,|2x-1|^n} = \\lim_{n\\to\\infty} (n+1)|2x-1| = \\infty > 1',
        },
        {
          title: 'Часть b) Ответ для $R = 0$',
          explanation: 'Ряд расходится при любом $x \\ne 1/2$ и сходится только в своём центре:',
          math: 'R_b = 0,\\qquad I_b = \\left\\{\\frac{1}{2}\\right\\}',
        },
      ],
      answer: '\\text{a) } R = \\infty,\\; (-\\infty,\\, \\infty);\\qquad \\text{b) } R = 0,\\; \\left\\{\\frac{1}{2}\\right\\}',
      plot: {
        kind: 'interval-line',
        label: 'Extreme Radii: R = ∞ vs R = 0',
        intervals: [
          { label: 'a) Σ (-1)^n(x+3)^n / n!', kind: 'all', center: -3, centerLabel: '-3' },
          { label: 'b) Σ n!(2x-1)^n', kind: 'point', center: 0.5, centerLabel: '1/2' },
        ],
      },
    },
    {
      id: 't3-h2',
      taskNum: 3,
      isVariant0: false,
      tier: 'hard',
      source: '20% Complication · Even Powers (x-a)^(2n)',
      difficulty: 'Hard',
      variation: 'Even Powers (Square-Root Trap)',
      statement: 'Find the radius and interval of convergence:\n$$\\sum_{n=1}^{\\infty} \\frac{(x - 2)^{2n}}{n\\, 9^n}.$$',
      hint: 'Ловушка 20%: показатель равен $2n$! При подстановке $n+1$ получится $(x-2)^{2n+2}$, поэтому предел Даламбера даёт $\\frac{|x-2|^2}{9} < 1 \\implies |x-2| < 3$, а НЕ $< 9$!',
      steps: [
        {
          title: 'Отношение соседних членов при показателе $2n$',
          explanation: 'Обращаем особое внимание: при замене $n \\to n+1$ выражение $2n$ становится $2(n+1) = 2n+2$:',
          math: 'L = \\lim_{n\\to\\infty} \\left|\\frac{(x-2)^{2n+2}}{(n+1)9^{n+1}} \\cdot \\frac{n\\,9^n}{(x-2)^{2n}}\\right| = \\lim_{n\\to\\infty} \\frac{n}{n+1}\\cdot\\frac{(x-2)^2}{9} = \\frac{(x-2)^2}{9}',
        },
        {
          title: 'Извлечение квадратного корня для радиуса $R$',
          explanation: 'Из $L < 1$ получаем $(x-2)^2 < 9$:',
          math: '|x - 2| < \\sqrt{9} = 3 \\iff -1 < x < 5\\quad (R = 3)',
        },
        {
          title: 'Проверка левого конца $x = -1$ (чётная степень!)',
          explanation: 'Из-за чётной степени $2n$ при $x = -1$ имеем $(-3)^{2n} = ((-3)^2)^n = 9^n$ — МИНУСА НЕТ!',
          math: '\\sum_{n=1}^{\\infty} \\frac{9^n}{n\\,9^n} = \\sum_{n=1}^{\\infty} \\frac{1}{n}\\quad (\\text{гармонический, расходится})',
        },
        {
          title: 'Проверка правого конца $x = 5$',
          explanation: 'При $x = 5$ имеем $3^{2n} = 9^n$, тот же гармонический ряд:',
          math: '\\sum_{n=1}^{\\infty} \\frac{1}{n}\\quad (\\text{расходится, } p = 1)',
        },
        {
          title: 'Ответ',
          explanation: 'Оба конца открыты!',
          math: 'R = 3,\\qquad I = (-1,\\, 5)',
        },
      ],
      answer: 'R = 3,\\qquad I = (-1,\\, 5)',
      plot: {
        kind: 'interval-line',
        label: 'Even Power Trap: (x-2)^{2n} kills (-1)^n on left end',
        intervals: [
          { label: 'Σ (x-2)^{2n} / (n·9^n)', kind: 'finite', center: 2, centerLabel: '2', left: -1, leftLabel: '-1', right: 5, rightLabel: '5', leftClosed: false, rightClosed: false, leftTest: 'p=1 div', rightTest: 'p=1 div' },
        ],
      },
    },
    {
      id: 't3-h3',
      taskNum: 3,
      isVariant0: false,
      tier: 'hard',
      source: '20% Complication · Cauchy Root Test',
      difficulty: 'Hard',
      variation: 'Root Test',
      statement: 'Find the interval of convergence:\n$$\\sum_{n=1}^{\\infty} \\left(\\frac{n + 1}{2n + 1}\\right)^n (x - 1)^n.$$',
      hint: 'Даламбер здесь ужасно громоздкий, а вот Root Test $\\sqrt[n]{|u_n|}$ за одну строку убирает степень $n$! На концах сработает неожиданное следствие $e^{1/2}$!',
      steps: [
        {
          title: 'Выбор радикального признака Коши (Root Test)',
          explanation: 'Так как весь общий член возведён в степень $n$, признак Коши мгновенно убирает степень:',
          math: '\\sqrt[n]{|u_n|} = \\frac{n+1}{2n+1}|x - 1|',
        },
        {
          title: 'Вычисление предела при $n \\to \\infty$',
          explanation: 'Делим числитель и знаменатель дроби на $n$:',
          math: 'L = \\lim_{n\\to\\infty} \\frac{1 + 1/n}{2 + 1/n}|x-1| = \\frac{|x - 1|}{2}',
        },
        {
          title: 'Открытый интервал сходимости',
          explanation: 'Требуем $L < 1$:',
          math: '\\frac{|x - 1|}{2} < 1 \\iff |x - 1| < 2 \\iff -1 < x < 3\\quad (R = 2)',
        },
        {
          title: 'Проверка правого конца $x = 3$ (второй замечательный предел!)',
          explanation: 'При $x = 3$: $x-1 = 2$, имеем $u_n = \\left(\\frac{2n+2}{2n+1}\\right)^n = \\left(1 + \\frac{1}{2n+1}\\right)^n \\xrightarrow{n\\to\\infty} e^{1/2} \\ne 0$ — расходится по Divergence Test!',
          math: '\\lim_{n\\to\\infty} \\left(1 + \\frac{1}{2n+1}\\right)^{\\frac{2n+1}{2} \\cdot \\frac{2n}{2n+1}} = e^{1/2} \\ne 0 \\implies \\text{diverges}',
        },
        {
          title: 'Проверка левого конца $x = -1$ и ответ',
          explanation: 'При $x = -1$ модуль общего члена тот же ($|u_n| \\to e^{1/2} \\ne 0$), значит $\\lim u_n$ не существует (не равен $0$) — тоже расходится.',
          math: 'R = 2,\\qquad I = (-1,\\, 3)',
        },
      ],
      answer: 'I = (-1,\\, 3)',
      plot: {
        kind: 'interval-line',
        label: 'Cauchy Root Test + Limit e^{1/2} ≠ 0 at endpoints',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 1, centerLabel: '1', left: -1, leftLabel: '-1', right: 3, rightLabel: '3', leftClosed: false, rightClosed: false, leftTest: 'lim≠0 div', rightTest: 'lim≠0 div' },
        ],
      },
    },
    {
      id: 't3-h4',
      taskNum: 3,
      isVariant0: false,
      tier: 'hard',
      source: '20% Complication · Integral Test at Endpoint',
      difficulty: 'Hard',
      variation: 'Integral Test Endpoint',
      statement: 'Find the interval of convergence:\n$$\\sum_{n=2}^{\\infty} \\frac{(x - 3)^n}{n\\ln n}.$$',
      hint: 'На правом конце $x = 4$ получается ряд $\\sum_{n=2}^{\\infty} \\frac{1}{n\\ln n}$, который проверяется Интегральным тестом ($\\int_2^\\infty \\frac{dx}{x\\ln x}$).',
      steps: [
        {
          title: 'Признак Даламбера для радиуса $R$',
          explanation: 'Выписываем $\\left|\\frac{u_{n+1}}{u_n}\\right|$ и используем $\\lim_{n\\to\\infty} \\frac{\\ln n}{\\ln(n+1)} = 1$ по правилу Лопиталя:',
          math: 'L = \\lim_{n\\to\\infty} \\frac{n\\ln n}{(n+1)\\ln(n+1)}|x - 3| = |x - 3|',
        },
        {
          title: 'Открытый интервал сходимости',
          explanation: 'Решаем $|x - 3| < 1$:',
          math: '2 < x < 4\\qquad (R = 1)',
        },
        {
          title: 'Левый конец $x = 2$',
          explanation: 'Получаем $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n\\ln n}$. Поскольку $b_n = \\frac{1}{n\\ln n} > 0$, монотонно убывает и стремится к $0$, ряд СХОДИТСЯ по признаку Лейбница.',
          math: 'x = 2:\\; \\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n\\ln n}\\; (\\text{converges by AST})',
        },
        {
          title: 'Правый конец $x = 4$ (Интегральный тест из Series_cheatsheet.pdf)',
          explanation: 'Функция $f(x) = \\frac{1}{x\\ln x}$ положительна, непрерывна и убывает на $[2, \\infty)$. Считаем несобственный интеграл заменой $u = \\ln x, du = dx/x$:',
          math: '\\int_2^{\\infty} \\frac{dx}{x\\ln x} = \\Big[\\ln(\\ln x)\\Big]_2^{\\infty} = \\infty \\implies \\text{diverges by Integral Test}',
        },
        {
          title: 'Ответ',
          explanation: 'Левый конец включён, правый исключён:',
          math: 'I = [2,\\, 4)',
        },
      ],
      answer: 'I = [2,\\, 4)',
      plot: {
        kind: 'interval-line',
        label: 'Integral Test Endpoint: Σ (x-3)^n / (n ln n)',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 3, centerLabel: '3', left: 2, leftLabel: '2', right: 4, rightLabel: '4', leftClosed: true, rightClosed: false, leftTest: 'AST conv', rightTest: 'IntTest div' },
        ],
      },
    },
    {
      id: 't3-h5',
      taskNum: 3,
      isVariant0: false,
      tier: 'hard',
      source: '20% Complication · Limit Comparison Endpoint',
      difficulty: 'Hard',
      variation: 'Limit Comparison Endpoint',
      statement: 'Find the interval of convergence:\n$$\\sum_{n=1}^{\\infty} \\frac{(x + 1)^n}{\\sqrt{n^2 + 1}\\, 2^n}.$$',
      hint: 'На правом конце $x = 1$ получается $\\sum \\frac{1}{\\sqrt{n^2+1}}$, который ведёт себя как $\\frac{1}{n}$ — докажи расходимость через Limit Comparison Test!',
      steps: [
        {
          title: 'Отношение Даламбера',
          explanation: 'Вычисляем предел $\\left|\\frac{u_{n+1}}{u_n}\\right|$, деля подкоренные выражения на $n^2$:',
          math: 'L = \\lim_{n\\to\\infty} \\sqrt{\\frac{n^2+1}{(n+1)^2+1}} \\cdot \\frac{|x+1|}{2} = \\frac{|x+1|}{2}',
        },
        {
          title: 'Открытый интервал сходимости',
          explanation: 'Из $L < 1$ находим центр $a = -1$ и радиус $R = 2$:',
          math: '|x + 1| < 2 \\iff -3 < x < 1',
        },
        {
          title: 'Левый конец $x = -3$',
          explanation: 'Получаем $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n^2+1}}$. Так как $\\frac{1}{\\sqrt{n^2+1}}$ положительно, убывает ($\\sqrt{(n+1)^2+1} > \\sqrt{n^2+1}$) и стремится к $0$, ряд СХОДИТСЯ по признаку Лейбница.',
          math: 'x = -3:\\; \\text{converges (AST)}',
        },
        {
          title: 'Правый конец $x = 1$ (Limit Comparison Test)',
          explanation: 'Сравниваем $a_n = \\frac{1}{\\sqrt{n^2+1}}$ с эталонным $b_n = \\frac{1}{n}$:',
          math: '\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{n}{\\sqrt{n^2+1}} = 1 \\in (0, \\infty)',
        },
        {
          title: 'Заключение и ответ',
          explanation: 'Так как $\\sum \\frac{1}{n}$ расходится, то и $\\sum \\frac{1}{\\sqrt{n^2+1}}$ РАСХОДИТСЯ по предельному признаку сравнения.',
          math: 'I = [-3,\\, 1)',
        },
      ],
      answer: 'I = [-3,\\, 1)',
      plot: {
        kind: 'interval-line',
        label: 'Limit Comparison Endpoint: 1/√(n²+1) ~ 1/n',
        intervals: [
          { label: 'Interval', kind: 'finite', center: -1, centerLabel: '-1', left: -3, leftLabel: '-3', right: 1, rightLabel: '1', leftClosed: true, rightClosed: false, leftTest: 'AST conv', rightTest: 'LCT(1/n) div' },
        ],
      },
    },
    {
      id: 't3-rb1',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Ryabushko Ч.3 · ИДЗ 12.2, № 1.25 (p. 67)',
      difficulty: 'Medium',
      variation: 'Ratio Test + LCT Endpoint',
      statement: 'Find the interval of convergence of the power series:\n$$\\sum_{n=1}^{\\infty} \\frac{x^n}{2^n \\sqrt{3n - 1}}.$$',
      hint: 'Центр $a = 0$, радиус $R = 2$. На левом конце $x = -2$ сработает признак Лейбница (AST), а на правом конце $x = 2$ сравни ряд с расходящимся $p$-рядом $\\sum \\frac{1}{\\sqrt{n}}$ ($p = \\frac{1}{2}$).',
      steps: [
        {
          title: 'Запись общего члена и признак Даламбера',
          explanation: 'Для $u_n(x) = \\frac{x^n}{2^n \\sqrt{3n - 1}}$ составляем модуль отношения соседних членов:',
          math: '\\left|\\frac{u_{n+1}}{u_n}\\right| = \\frac{|x|^{n+1}}{2^{n+1}\\sqrt{3n + 2}} \\cdot \\frac{2^n\\sqrt{3n - 1}}{|x|^n} = \\sqrt{\\frac{3n - 1}{3n + 2}}\\cdot\\frac{|x|}{2}',
        },
        {
          title: 'Вычисление предела и открытый интервал',
          explanation: 'Так как $\\frac{3n-1}{3n+2} \\to 1$, получаем $L = \\frac{|x|}{2} < 1$:',
          math: '\\frac{|x|}{2} < 1 \\iff |x| < 2 \\iff -2 < x < 2\\qquad (R = 2)',
        },
        {
          title: 'Проверка левого конца $x = -2$',
          explanation: 'Подставляем $x = -2$: $(-2)^n = (-1)^n 2^n$, степени $2^n$ сокращаются. Последовательность $b_n = \\frac{1}{\\sqrt{3n-1}}$ положительна, убывает ($\\sqrt{3n+2} > \\sqrt{3n-1}$) и стремится к $0$:',
          math: 'x = -2:\\; \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{3n - 1}} \\quad\\text{сходится по признаку Лейбница (AST)}',
        },
        {
          title: 'Проверка правого конца $x = 2$ (Limit Comparison Test)',
          explanation: 'При $x = 2$ получаем $\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{3n-1}}$. Сравниваем с эталонным $p$-рядом $b_n = \\frac{1}{\\sqrt{n}}$ ($p = \\frac{1}{2} \\le 1$, расходится):',
          math: '\\lim_{n\\to\\infty} \\frac{1/\\sqrt{3n - 1}}{1/\\sqrt{n}} = \\lim_{n\\to\\infty} \\sqrt{\\frac{n}{3n - 1}} = \\frac{1}{\\sqrt{3}} \\in (0, \\infty) \\implies \\text{diverges}',
        },
        {
          title: 'Итоговый интервал сходимости',
          explanation: 'Левый конец $x = -2$ включаем, правый конец $x = 2$ исключаем:',
          math: 'R = 2,\\qquad I = [-2,\\, 2)',
        },
      ],
      answer: 'I = [-2,\\, 2)',
      plot: {
        kind: 'interval-line',
        label: 'Ryabushko 12.2 #1.25: Σ x^n / (2^n √(3n-1))',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 0, centerLabel: '0', left: -2, leftLabel: '-2', right: 2, rightLabel: '2', leftClosed: true, rightClosed: false, leftTest: 'AST conv', rightTest: 'LCT(1/√n) div' },
        ],
      },
    },
    {
      id: 't3-rb2',
      taskNum: 3,
      isVariant0: false,
      tier: 'core',
      source: 'Ryabushko Ч.3 · ИДЗ 12.2, № 1.10 (p. 65)',
      difficulty: 'Medium',
      variation: 'Cubic Powers x^(3n) + Both Ends Converge',
      statement: 'Find the radius and interval of convergence of the power series:\n$$\\sum_{n=1}^{\\infty} \\frac{x^{3n}}{8^n(n^2 + 1)}.$$',
      hint: 'Внимание на степень $x^{3n}$! При замене $n \\to n+1$ получается $x^{3n+3}$, поэтому предел Даламбера даёт $\\frac{|x|^3}{8} < 1 \\implies |x| < \\sqrt[3]{8} = 2$.',
      steps: [
        {
          title: 'Составление отношения Даламбера для $x^{3n}$',
          explanation: 'При замене $n \\to n+1$ степень $3n$ становится $3(n+1) = 3n + 3$, так что остаётся $|x|^3$:',
          math: '\\left|\\frac{u_{n+1}}{u_n}\\right| = \\frac{|x|^{3n+3}}{8^{n+1}((n+1)^2 + 1)} \\cdot \\frac{8^n(n^2 + 1)}{|x|^{3n}} = \\frac{n^2 + 1}{n^2 + 2n + 2}\\cdot\\frac{|x|^3}{8}',
        },
        {
          title: 'Предел и извлечение кубического корня',
          explanation: 'Так как $\\frac{n^2+1}{n^2+2n+2} \\to 1$, решаем неравенство $\\frac{|x|^3}{8} < 1$:',
          math: '|x|^3 < 8 \\iff |x| < \\sqrt[3]{8} = 2 \\iff -2 < x < 2\\qquad (R = 2)',
        },
        {
          title: 'Проверка правого конца $x = 2$',
          explanation: 'Подставляем $x = 2$: $2^{3n} = 8^n$, оно сокращается с $8^n$ в знаменателе. Сравниваем с $p$-рядом $\\sum \\frac{1}{n^2}$ ($p = 2 > 1$):',
          math: '0 < \\frac{1}{n^2 + 1} < \\frac{1}{n^2},\\qquad \\sum_{n=1}^{\\infty} \\frac{1}{n^2}\\text{ conv} \\implies \\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 1}\\text{ conv (DCT)}',
        },
        {
          title: 'Проверка левого конца $x = -2$ (нечётная степень $3n$!)',
          explanation: 'При $x = -2$: $(-2)^{3n} = (-8)^n = (-1)^n 8^n$. Ряд $\\sum \\frac{(-1)^n}{n^2+1}$ сходится АБСОЛЮТНО, так как ряд из модулей $\\sum \\frac{1}{n^2+1}$ уже сошёлся выше:',
          math: 'x = -2:\\; \\sum_{n=1}^{\\infty} \\left|\\frac{(-1)^n}{n^2 + 1}\\right| = \\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 1}\\text{ conv} \\implies \\text{abs. conv}',
        },
        {
          title: 'Ответ',
          explanation: 'Оба конца включаются в область сходимости:',
          math: 'R = 2,\\qquad I = [-2,\\, 2]',
        },
      ],
      answer: 'R = 2,\\qquad I = [-2,\\, 2]',
      plot: {
        kind: 'interval-line',
        label: 'Ryabushko 12.2 #1.10: Σ x^{3n} / (8^n (n^2+1))',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 0, centerLabel: '0', left: -2, leftLabel: '-2', right: 2, rightLabel: '2', leftClosed: true, rightClosed: true, leftTest: 'DCT abs.conv', rightTest: 'DCT conv' },
        ],
      },
    },
    {
      id: 't3-rb3',
      taskNum: 3,
      isVariant0: false,
      tier: 'hard',
      source: 'Ryabushko Ч.3 · ИДЗ 12.2, № 1.30 (p. 67)',
      difficulty: 'Hard',
      variation: 'Cauchy Root Test + e^(1/2) Endpoint Trap',
      statement: 'Find the interval of convergence of the power series:\n$$\\sum_{n=1}^{\\infty} \\left(\\frac{n}{n + 1}\\right)^{n^2} \\frac{x^n}{5^n}.$$',
      hint: 'Используй радикальный признак Коши $\\sqrt[n]{|u_n|}$ — степень $n^2$ превратится в $n$, и появится второй замечательный предел $e^{-1}$! На концах $x = \\pm 5e$ разложи $\\ln(1 + 1/n)$ по Тейлору до $1/n^2$.',
      steps: [
        {
          title: 'Применение радикального признака Коши (Root Test)',
          explanation: 'Извлекаем корень $n$-й степени из $|u_n|$: показатель $n^2$ делится на $n$ и становится просто $n$:',
          math: '\\sqrt[n]{|u_n|} = \\left(\\frac{n}{n + 1}\\right)^n \\frac{|x|}{5} = \\frac{1}{\\left(1 + \\frac{1}{n}\\right)^n} \\cdot \\frac{|x|}{5}',
        },
        {
          title: 'Предел и нахождение радиуса $R = 5e$',
          explanation: 'По второму замечательному пределу $\\left(1 + \\frac{1}{n}\\right)^n \\xrightarrow{n\\to\\infty} e$:',
          math: 'L = \\lim_{n\\to\\infty} \\sqrt[n]{|u_n|} = \\frac{|x|}{5e} < 1 \\iff -5e < x < 5e\\qquad (R = 5e)',
        },
        {
          title: 'Анализ модуля общего члена на концах $x = \\pm 5e$',
          explanation: 'При $x = \\pm 5e$ имеем $|u_n(\\pm 5e)| = \\left(\\frac{n}{n+1}\\right)^{n^2} e^n$. Возьмём натуральный логарифм:',
          math: '\\ln|u_n(\\pm 5e)| = n - n^2\\ln\\left(1 + \\frac{1}{n}\\right)',
        },
        {
          title: 'Разложение $\\ln(1 + 1/n)$ и предел при $n \\to \\infty$',
          explanation: 'Используем формулу Тейлора $\\ln(1 + t) = t - \\frac{t^2}{2} + O(t^3)$ при $t = \\frac{1}{n}$:',
          math: '\\ln|u_n(\\pm 5e)| = n - n^2\\left(\\frac{1}{n} - \\frac{1}{2n^2} + O\\left(\\frac{1}{n^3}\\right)\\right) = \\frac{1}{2} + O\\left(\\frac{1}{n}\\right) \\xrightarrow{n\\to\\infty} \\frac{1}{2}',
        },
        {
          title: 'Применение Divergence Test на обоих концах',
          explanation: 'Значит $|u_n(\\pm 5e)| \\xrightarrow{n\\to\\infty} e^{1/2} = \\sqrt{e} \\ne 0$. Необходимый признак сходимости нарушается И в $x = -5e$, И в $x = 5e$:',
          math: '\\lim_{n\\to\\infty} |u_n(\\pm 5e)| = \\sqrt{e} \\ne 0 \\implies \\text{diverges at both endpoints} \\implies I = (-5e,\\, 5e)',
        },
      ],
      answer: 'I = (-5e,\\, 5e)',
      plot: {
        kind: 'interval-line',
        label: 'Ryabushko 12.2 #1.30: Root test gives R = 5e, |u_n| → √e ≠ 0',
        intervals: [
          { label: 'Interval', kind: 'finite', center: 0, centerLabel: '0', left: -5 * Math.E, leftLabel: '-5e', right: 5 * Math.E, rightLabel: '5e', leftClosed: false, rightClosed: false, leftTest: 'lim=√e div', rightTest: 'lim=√e div' },
        ],
      },
    },
  ],
};
