export const SIBLING_TOPICS = [
  {
    id: 'sib-ode1',
    shortTitle: 'ОДУ 1-го порядка',
    title: 'ОДУ 1-го порядка: таблица распознавания (Weeks 2–3, Lec 2–3)',
    badge: 'Weeks 2–3 · Reference',
    accent: '#6366f1',
    overviewRu:
      'Компактный справочник по всем методам решения ОДУ 1-го порядка из начала семестра (пригодится, если встретится смежная задача или на повторение с Midterm I/II).',
    formulas: [
      {
        nameEn: 'Separable Equation',
        nameRu: 'С разделяющимися переменными',
        latex: '\\frac{dy}{dx} = g(x)h(y) \\implies \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C',
        noteRu: 'Проверь, не потеряны ли особые решения при $h(y) = 0$!',
      },
      {
        nameEn: 'First-Order Linear ODE',
        nameRu: 'Линейное ОДУ 1-го порядка',
        latex: 'y\' + P(x)y = Q(x);\\qquad \\mu(x) = e^{\\int P(x)\\,dx},\\qquad y = \\frac{1}{\\mu(x)}\\left(\\int \\mu(x)Q(x)\\,dx + C\\right)',
        noteRu: 'Сначала приведи коэффициент при $y\'$ к $1$!',
      },
      {
        nameEn: 'Bernoulli Equation',
        nameRu: 'Уравнение Бернулли',
        latex: 'y\' + P(x)y = Q(x)y^n \\xrightarrow{v = y^{1-n}} v\' + (1-n)P(x)v = (1-n)Q(x)',
        noteRu: 'Подстановка $v = y^{1-n}$ сводит уравнение к линейному!',
      },
      {
        nameEn: 'Exact Equation & Integrating Factor',
        nameRu: 'Уравнение в полных дифференциалах',
        latex: 'M\\,dx + N\\,dy = 0,\\quad \\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x};\\qquad \\mu(x) = e^{\\int \\frac{M_y - N_x}{N}dx},\\quad \\mu(y) = e^{\\int \\frac{N_x - M_y}{M}dy}',
        noteRu: 'Если не точное, ищи интегрирующий множитель $\\mu(x)$ или $\\mu(y)$ (как на Midterm I/II).',
      },
      {
        nameEn: 'Homogeneous 1st-Order ODE',
        nameRu: 'Однородное ОДУ 1-го порядка',
        latex: 'y\' = F\\!\\left(\\frac{y}{x}\\right) \\xrightarrow{y = vx,\\; y\' = v + xv\'} x\\frac{dv}{dx} = F(v) - v',
        noteRu: 'Все члены в $M$ и $N$ имеют одинаковую суммарную степень.',
      },
    ],
    examples: [
      {
        title: 'Пример 1 (Midterm 0 №4): Линейное ОДУ $y\' + y = 2\\cos x,\\; y(0)=1$',
        steps: [
          { t: 'Интегрирующий множитель', m: '\\mu(x) = e^{\\int 1\\,dx} = e^x' },
          { t: 'Умножение и интегрирование', m: '(ye^x)\' = 2e^x\\cos x \\implies ye^x = e^x(\\cos x + \\sin x) + C' },
          { t: 'Начальное условие $y(0)=1$', m: '1 = 1 + C \\implies C = 0 \\implies y(x) = \\cos x + \\sin x' },
        ],
      },
      {
        title: 'Пример 2 (Midterm 0 №3): Уравнение Бернулли $y\' + y = xy^2$',
        steps: [
          { t: 'Делим на $y^2$ и ставим $v = y^{-1}$', m: 'y^{-2}y\' + y^{-1} = x \\implies -v\' + v = x \\implies v\' - v = -x' },
          { t: 'Интегрирующий множитель $\\mu(x) = e^{-x}$', m: '(ve^{-x})\' = -xe^{-x} \\implies ve^{-x} = (x+1)e^{-x} + C' },
          { t: 'Обратная замена $y = 1/v$', m: 'v = x + 1 + Ce^x \\implies y(x) = \\frac{1}{x + 1 + Ce^x}' },
        ],
      },
    ],
  },
  {
    id: 'sib-varpar',
    shortTitle: 'Reduction & Var. Par.',
    title: 'Reduction of Order и Variation of Parameters (Lecture 4, p.15–18)',
    badge: 'Lecture 4 · Sibling',
    accent: '#8b5cf6',
    overviewRu:
      'Методы для ОДУ 2-го порядка, когда метод неопределённых коэффициентов (UC) НЕ работает (например, $g(x) = \\tan x,\\; \\sec x,\\; 1/x,\\; \\ln x$) или когда известно одно решение $y_1(x)$ уравнения с переменными коэффициентами.',
    formulas: [
      {
        nameEn: 'Reduction of Order',
        nameRu: 'Понижение порядка (известно $y_1(x)$)',
        latex: 'y_2(x) = y_1(x) \\int \\frac{e^{-\\int P(x)\\,dx}}{\\big(y_1(x)\\big)^2}\\,dx',
        noteRu: 'Сначала приведи уравнение к стандартному виду $y\'\' + P(x)y\' + Q(x)y = 0$ (коэффициент при $y\'\'$ равен $1$)!',
      },
      {
        nameEn: 'Wronskian',
        nameRu: 'Вронскиан двух решений $y_1, y_2$',
        latex: 'W(y_1, y_2) = \\begin{vmatrix} y_1 & y_2 \\\\ y_1\' & y_2\' \\end{vmatrix} = y_1 y_2\' - y_2 y_1\'',
        noteRu: 'Если $W \\ne 0$, решения линейно независимы.',
      },
      {
        nameEn: 'Variation of Parameters (Lecture 4, p.16)',
        nameRu: 'Вариация постоянных для $y\'\' + P(x)y\' + Q(x)y = g(x)$',
        latex: 'y_p(x) = -y_1\\int \\frac{y_2\\,g(x)}{W}\\,dx + y_2\\int \\frac{y_1\\,g(x)}{W}\\,dx',
        noteRu: 'Работает для ЛЮБОЙ правой части $g(x)$! Не забудь поделить всё ОДУ на старший коэффициент $a(x)$, чтобы получить чистый $g(x)$.',
      },
    ],
    examples: [
      {
        title: 'Пример из Lecture 4 (p.17): $y\'\' + y = \\tan x$',
        steps: [
          { t: 'Однородное решение и Вронскиан', m: 'y_1 = \\cos x,\\; y_2 = \\sin x,\\quad W = \\cos^2 x + \\sin^2 x = 1' },
          { t: 'Вычисление интегралов $u_1$ и $u_2$', m: 'u_1 = -\\int \\sin x\\tan x\\,dx = \\sin x - \\ln|\\sec x + \\tan x|;\\quad u_2 = \\int \\cos x\\tan x\\,dx = -\\cos x' },
          { t: 'Сборка $y_p = u_1 y_1 + u_2 y_2$', m: 'y_p = -\\cos x\\,\\ln|\\sec x + \\tan x| \\implies y = C_1\\cos x + C_2\\sin x - \\cos x\\,\\ln|\\sec x + \\tan x|' },
        ],
      },
    ],
  },
  {
    id: 'sib-systems',
    shortTitle: 'Системы ОДУ',
    title: 'Системы линейных ОДУ 1-го порядка (Lecture 5, p.9–50)',
    badge: 'Lecture 5 · Sibling',
    accent: '#06b6d4',
    overviewRu:
      'Два способа решения системы $\\mathbf{X}\' = A\\mathbf{X}$: матричный метод (собственные значения и векторы) и преобразование Лапласа. Эти задачи часто встречались на Midterm I & II.',
    formulas: [
      {
        nameEn: 'Matrix Eigenvalue Method',
        nameRu: 'Матричный метод ($\\mathbf{X}\' = A\\mathbf{X}$)',
        latex: '\\det(A - \\lambda I) = 0,\\qquad (A - \\lambda_k I)\\mathbf{v}_k = \\mathbf{0},\\qquad \\mathbf{X}(t) = \\sum_k C_k \\mathbf{v}_k e^{\\lambda_k t}',
        noteRu: 'При комплексных $\\lambda = \\alpha \\pm i\\beta$ бери действительную и мнимую части от $\\mathbf{v} e^{(\\alpha+i\\beta)t}$.',
      },
      {
        nameEn: 'Laplace Method for Systems',
        nameRu: 'Системы через Лапласа (Lecture 5, p.41)',
        latex: 'sX(s) - x(0) = a_{11}X + a_{12}Y,\\qquad sY(s) - y(0) = a_{21}X + a_{22}Y',
        noteRu: 'Решаешь линейную систему $2\\times 2$ относительно $X(s), Y(s)$ и делаешь $\\mathcal{L}^{-1}$.',
      },
    ],
    examples: [
      {
        title: 'Пример из Midterm 0 (№1): $\\mathbf{X}\' = \\begin{pmatrix}2 & 1 \\\\ 1 & 2\\end{pmatrix}\\mathbf{X},\\; \\mathbf{X}(0) = \\begin{pmatrix}1 \\\\ 0\\end{pmatrix}$',
        steps: [
          { t: 'Собственные значения', m: '(2-\\lambda)^2 - 1 = 0 \\implies \\lambda_1 = 3,\\; \\lambda_2 = 1' },
          { t: 'Собственные векторы', m: '\\lambda_1=3:\\; \\mathbf{v}_1 = \\begin{pmatrix}1\\\\1\\end{pmatrix};\\qquad \\lambda_2=1:\\; \\mathbf{v}_2 = \\begin{pmatrix}1\\\\-1\\end{pmatrix}' },
          { t: 'Начальное условие $\\mathbf{X}(0)=\\langle 1,0\\rangle$', m: 'C_1+C_2=1,\\; C_1-C_2=0 \\implies C_1=C_2=\\frac{1}{2} \\implies \\mathbf{X}(t) = \\frac{1}{2}\\begin{pmatrix}e^{3t}+e^t \\\\ e^{3t}-e^t\\end{pmatrix}' },
        ],
      },
    ],
  },
  {
    id: 'sib-taylor',
    shortTitle: 'Тейлор / Маклорен',
    title: 'Ряды Тейлора, Маклорена и почленное исчисление (Lecture 8, p.14–29)',
    badge: 'Lecture 8 · Sibling',
    accent: '#ec4899',
    overviewRu:
      'Таблица эталонных рядов Маклорена и приём почленного дифференцирования/интегрирования — нужно для приближённых вычислений (как на Quiz 2 №6) и задач со степенными рядами.',
    formulas: [
      {
        nameEn: 'Taylor Series at x = a',
        nameRu: 'Общая формула ряда Тейлора',
        latex: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x - a)^n',
        noteRu: 'При $a = 0$ называется рядом Маклорена.',
      },
      {
        nameEn: 'Essential Maclaurin Series',
        nameRu: 'Главные разложения Маклорена',
        latex: '\\frac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n\\;(|x|<1);\\qquad e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}\\;(\\forall x)',
        noteRu: 'Из $\\frac{1}{1-x}$ заменой $x \\to -x^2$ и интегрированием мгновенно получается $\\arctan x$!',
      },
      {
        nameEn: 'Sine, Cosine & Logarithm',
        nameRu: 'Тригонометрия и логарифм',
        latex: '\\sin x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!};\\quad \\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!};\\quad \\ln(1+x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}x^n}{n}\\;(-1<x\\le 1)',
        noteRu: 'Для $\\sin x$ — нечётные степени, для $\\cos x$ — чётные!',
      },
      {
        nameEn: 'Term-by-Term Radius Rule',
        nameRu: 'Почленное дифференцирование / интегрирование',
        latex: '\\text{Радиус } R \\text{ сохраняется, но концы интервала нужно перепроверять!}',
        noteRu: 'При дифференцировании $n$ уходит в числитель (концы могут стать открытыми); при интегрировании — в знаменатель (могут закрыться).',
      },
    ],
    examples: [
      {
        title: 'Пример из Quiz 2 (№6): приблизить $\\int_0^1 \\sin(x^2)\\,dx$ с точностью до $0.001$',
        steps: [
          { t: 'Подстановка $x^2$ в ряд $\\sin u$', m: '\\sin(x^2) = x^2 - \\frac{x^6}{3!} + \\frac{x^{10}}{5!} - \\cdots' },
          { t: 'Почленное интегрирование на $[0, 1]$', m: '\\int_0^1 \\sin(x^2)\\,dx = \\frac{1}{3} - \\frac{1}{42} + \\frac{1}{1320} - \\cdots' },
          { t: 'Оценка остатка (Лейбниц)', m: '\\frac{1}{1320} \\approx 0.00076 < 0.001 \\implies \\frac{1}{3} - \\frac{1}{42} = \\frac{13}{42} \\approx 0.310' },
        ],
      },
    ],
  },
  {
    id: 'sib-polar1d',
    shortTitle: 'Полярные 1D',
    title: 'Приложения полярных координат (Lecture 10, p.3–9)',
    badge: 'Lecture 10 · Sibling',
    accent: '#14b8a6',
    overviewRu:
      'Одиночные интегралы в полярных координатах (были в Quiz 3 Task 2): площадь сектора, площадь между двумя полярными кривыми, длина полярной дуги и площадь поверхности вращения.',
    formulas: [
      {
        nameEn: 'Polar Area',
        nameRu: 'Площадь сектора и между двумя кривыми',
        latex: 'A = \\frac{1}{2}\\int_{\\alpha}^{\\beta} r^2\\,d\\theta;\\qquad A = \\frac{1}{2}\\int_{\\alpha}^{\\beta} \\big(r_{\\text{out}}^2 - r_{\\text{in}}^2\\big)\\,d\\theta',
        noteRu: 'Не путай с двойным интегралом $\\iint f\\,r\\,dr\\,d\\theta$: здесь внутри именно $r^2/2$!',
      },
      {
        nameEn: 'Polar Arc Length (Lecture 10, p.7)',
        nameRu: 'Длина полярной кривой $r = f(\\theta)$',
        latex: 'L = \\int_{\\alpha}^{\\beta} \\sqrt{r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta',
        noteRu: 'Следи, чтобы кривая проходилась ровно ОДИН раз на $[\\alpha, \\beta]$.',
      },
      {
        nameEn: 'Surface Area of Revolution (Lecture 10, p.8)',
        nameRu: 'Площадь поверхности вращения',
        latex: 'S_x = \\int_{\\alpha}^{\\beta} 2\\pi r\\sin\\theta\\,\\sqrt{r^2+(r\')^2}\\,d\\theta;\\qquad S_y = \\int_{\\alpha}^{\\beta} 2\\pi r\\cos\\theta\\,\\sqrt{r^2+(r\')^2}\\,d\\theta',
        noteRu: 'Множитель $y = r\\sin\\theta$ при вращении вокруг оси $x$, и $x = r\\cos\\theta$ вокруг оси $y$.',
      },
    ],
    examples: [
      {
        title: 'Пример из Lecture 10 (p.4): площадь внутри кардиоиды $r = 2(1 + \\cos\\theta)$',
        steps: [
          { t: 'Постановка интеграла по $[0, 2\\pi]$', m: 'A = \\frac{1}{2}\\int_0^{2\\pi} 4(1 + \\cos\\theta)^2\\,d\\theta = 2\\int_0^{2\\pi} (1 + 2\\cos\\theta + \\cos^2\\theta)\\,d\\theta' },
          { t: 'Понижение степени $\\cos^2\\theta$', m: 'A = 2\\int_0^{2\\pi} \\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{\\cos 2\\theta}{2}\\right)d\\theta = 2 \\cdot \\frac{3}{2}\\cdot 2\\pi = 6\\pi' },
        ],
      },
    ],
  },
  {
    id: 'sib-lineint',
    shortTitle: 'Поля и ∫f ds',
    title: 'Векторные поля, градиенты и криволинейные интегралы 1-го рода (Lecture 12, p.10–15)',
    badge: 'Lecture 12 · Sibling',
    accent: '#f59e0b',
    overviewRu:
      'Финальные слайды Lecture 12 Мадины Каламан (которые не попали в её нулёвку, но есть в лекции и в нулёвке Ларисы как №7).',
    formulas: [
      {
        nameEn: 'Gradient Field (Lecture 12, p.12)',
        nameRu: 'Градиентное векторное поле',
        latex: '\\nabla f = \\frac{\\partial f}{\\partial x}\\mathbf{i} + \\frac{\\partial f}{\\partial y}\\mathbf{j} + \\frac{\\partial f}{\\partial z}\\mathbf{k}',
        noteRu: 'Если $\\mathbf{F} = \\nabla f$, поле называется потенциальным (conservative).',
      },
      {
        nameEn: 'Line Integral of the 1st Type (Lecture 12, p.13)',
        nameRu: 'Криволинейный интеграл 1-го рода (по длине дуги)',
        latex: '\\int_C f(x,y,z)\\,ds = \\int_a^b f\\big(x(t), y(t), z(t)\\big)\\,|\\mathbf{r}\'(t)|\\,dt',
        noteRu: 'Значение не зависит от направления обхода кривой $C$!',
      },
      {
        nameEn: 'Basic Plane Fields (Lecture 12, p.11)',
        nameRu: 'Радиальное и вращательное поля',
        latex: '\\mathbf{F}_{\\text{radial}} = x\\mathbf{i} + y\\mathbf{j};\\qquad \\mathbf{F}_{\\text{spin}} = -y\\mathbf{i} + x\\mathbf{j}',
        noteRu: 'Радиальное поле направлено от $(0,0)$, вращательное — по касательной к окружностям против часовой.',
      },
    ],
    examples: [
      {
        title: 'Пример из Lecture 12 (p.14, Ex.14): $\\int_C (x - 3y^2 + z)\\,ds$ по отрезку от $(0,0,0)$ до $(1,1,1)$',
        steps: [
          { t: 'Параметризация отрезка и $|\\mathbf{r}\'(t)|$', m: '\\mathbf{r}(t) = t\\mathbf{i} + t\\mathbf{j} + t\\mathbf{k},\\; 0\\le t\\le 1 \\implies |\\mathbf{r}\'(t)| = \\sqrt{1+1+1} = \\sqrt{3}' },
          { t: 'Подстановка в интеграл', m: '\\int_0^1 (t - 3t^2 + t)\\sqrt{3}\\,dt = \\sqrt{3}\\int_0^1 (2t - 3t^2)\\,dt' },
          { t: 'Вычисление', m: '\\sqrt{3}\\Big[t^2 - t^3\\Big]_0^1 = \\sqrt{3}(1 - 1) = 0' },
        ],
      },
    ],
  },
];
