export const CHEATSHEETS = [
  {
    id: 'cheat-ode',
    title: '1. ОДУ и UC (Task 1)',
    cards: [
      {
        title: 'Три случая характеристического уравнения $ar^2+br+c=0$',
        rows: [
          { left: '$D > 0,\\; r_1 \\ne r_2 \\in \\mathbb{R}$', right: '$y_h = C_1 e^{r_1 x} + C_2 e^{r_2 x}$', note: 'Два разных действительных корня' },
          { left: '$D = 0,\\; r_1 = r_2 = r$', right: '$y_h = (C_1 + C_2 x)e^{rx}$', note: 'Кратный корень ($s=2$ при резонансе!)' },
          { left: '$D < 0,\\; r = \\alpha \\pm i\\beta$', right: '$y_h = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$', note: '$\\alpha = -b/(2a),\\; \\beta = \\sqrt{|D|}/(2a)$' },
        ],
      },
      {
        title: 'Таблица подбора $y_p(x)$ (Метод неопределённых коэффициентов)',
        rows: [
          { left: '$g(x) = mx + b$ (или $c$)', right: '$x^s(Ax + B)$ (или $x^s A$)', note: '$\\alpha = 0$: проверь $r = 0$!' },
          { left: '$g(x) = (mx+b)e^{\\alpha x}$', right: '$x^s(Ax + B)e^{\\alpha x}$', note: '$s = 0, 1, 2$ по кратности $\\alpha$' },
          { left: '$g(x) = a\\cos\\beta x + b\\sin\\beta x$', right: '$x^s(A\\cos\\beta x + B\\sin\\beta x)$', note: '$s = 1$, если корни $\\pm i\\beta$' },
          { left: '$g(x) = e^{\\alpha x}\\cos\\beta x$ / $e^{\\alpha x}\\sin\\beta x$', right: '$x^s e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)$', note: 'Всегда оба $\\cos$ и $\\sin$ (если умножено на $x$, ставь $Ax+B$)' },
        ],
      },
      {
        title: 'Производные линейно-экспоненциального вида',
        rows: [
          { left: '$y_p = (Ax + B)e^{kx}$', right: '$y_p\' = (kAx + A + kB)e^{kx}$', note: 'Выноси $e^{kx}$ сразу после дифференцирования!' },
          { left: '$y_p = x(Ax + B)e^{kx}$', right: '$y_p\' = [kAx^2 + (2A+kB)x + B]e^{kx}$', note: 'При $x=0$: $y_p(0)=0,\\; y_p\'(0)=B$' },
          { left: '$y_p = Ax^2 e^{kx}$', right: '$y_p\' = A(kx^2+2x)e^{kx}$', note: 'При $x=0$: $y_p(0)=y_p\'(0)=0$' },
        ],
      },
    ],
  },
  {
    id: 'cheat-laplace',
    title: '2. Таблица Лапласа и Дроби (Task 2)',
    cards: [
      {
        title: 'Таблица преобразований (Lecture 4, p.24)',
        rows: [
          { left: '$1$', right: '$\\dfrac{1}{s}$', note: 'Константа $c \\to c/s$' },
          { left: '$t^n\\; (n \\in \\mathbb{N})$', right: '$\\dfrac{n!}{s^{n+1}}$', note: '$\\mathcal{L}^{-1}\\{1/s^{n+1}\\} = t^n / n!$' },
          { left: '$e^{at}$', right: '$\\dfrac{1}{s - a}$', note: 'Осторожно со знаком: $e^{-3t} \\to \\frac{1}{s+3}$' },
          { left: '$t^n e^{at}$', right: '$\\dfrac{n!}{(s - a)^{n+1}}$', note: 'First Shifting Theorem: $s \\to s-a$' },
          { left: '$\\sin(bt)$', right: '$\\dfrac{b}{s^2 + b^2}$', note: 'В числителе константа $b$!' },
          { left: '$\\cos(bt)$', right: '$\\dfrac{s}{s^2 + b^2}$', note: 'В числителе $s$!' },
          { left: '$e^{at}\\sin(bt)$', right: '$\\dfrac{b}{(s - a)^2 + b^2}$', note: 'Затухающий синус' },
          { left: '$e^{at}\\cos(bt)$', right: '$\\dfrac{s - a}{(s - a)^2 + b^2}$', note: 'Затухающий косинус' },
          { left: '$t\\sin(bt)$', right: '$\\dfrac{2bs}{(s^2 + b^2)^2}$', note: 'Резонансный случай №1' },
          { left: '$t\\cos(bt)$', right: '$\\dfrac{s^2 - b^2}{(s^2 + b^2)^2}$', note: 'Резонансный случай №2' },
        ],
      },
      {
        title: 'Производные и разложение дробей (Lecture 4, p.27 & p.32)',
        rows: [
          { left: '$\\mathcal{L}\\{y\'(t)\\}$', right: '$sY(s) - y(0)$', note: 'Минус $y(0)$' },
          { left: '$\\mathcal{L}\\{y\'\'(t)\\}$', right: '$s^2 Y(s) - s y(0) - y\'(0)$', note: 'Не забудь множитель $s$ перед $y(0)$!' },
          { left: 'Простой полюс $(s-a)$', right: '$\\dfrac{A}{s-a} \\longrightarrow A e^{at}$', note: 'Heaviside cover-up при $s=a$' },
          { left: 'Кратный полюс $(s-a)^2$', right: '$\\dfrac{A_1}{s-a} + \\dfrac{A_2}{(s-a)^2} \\longrightarrow (A_1 + A_2 t)e^{at}$', note: 'Для $A_2$ работает прикрытие, для $A_1$ — система / предел' },
          { left: 'Квадратный $(s-\\alpha)^2+\\beta^2$', right: '$\\dfrac{B(s-\\alpha) + C\\beta}{(s-\\alpha)^2 + \\beta^2} \\longrightarrow e^{\\alpha t}(B\\cos\\beta t + C\\sin\\beta t)$', note: 'Выделяй полный квадрат!' },
        ],
      },
    ],
  },
  {
    id: 'cheat-series',
    title: '3. Ряды: Series_cheatsheet.pdf (Task 3)',
    cards: [
      {
        title: 'Степенной ряд и граничные тесты (Lectures 6–8)',
        rows: [
          { left: 'Ratio Test (Даламбер)', right: '$L = \\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}}{u_n}\\right| < 1$', note: 'Базовый инструмент для $R$' },
          { left: 'Root Test (Коши)', right: '$L = \\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} < 1$', note: 'Если всё выражение в $n$-й степени $(...)^n$' },
          { left: 'Особые радиусы', right: '$L=0\\; \\forall x \\implies R=\\infty\\; (-\\infty,\\infty)$; $L=\\infty \\implies R=0\\; \\{a\\}$', note: '$1/n! \\to R=\\infty$; $n! \\to R=0$' },
          { left: 'Divergence Test (Шаг 2)', right: '$\\lim_{n\\to\\infty} a_n \\ne 0 \\implies \\text{diverges}$', note: 'Проверяй ПЕРВЫМ на концах! Если $0$, нужен другой тест' },
          { left: '$p$-Series', right: '$\\sum \\frac{1}{n^p}:\\; p > 1 \\text{ conv},\\; p \\le 1 \\text{ div}$', note: '$\\sum 1/n$ расходится, $\\sum 1/n^2$ сходится' },
          { left: 'Geometric Series', right: '$\\sum a r^n:\\; |r| < 1 \\text{ conv}\\; (S=\\frac{a}{1-r}),\\; |r|\\ge 1 \\text{ div}$', note: 'Первый член / $(1 - q)$' },
          { left: 'Alternating Test (Лейбниц)', right: '$\\sum (-1)^n b_n:\\; b_{n+1}\\le b_n \\text{ и } \\lim b_n=0 \\implies \\text{conv}$', note: 'Обычно закрывает один из концов' },
          { left: 'Limit Comparison Test', right: '$\\lim \\frac{a_n}{b_n} = c \\in (0, \\infty) \\implies \\text{ведут себя одинаково}$', note: 'Для $\\frac{1}{\\sqrt{n^2+1}}$ сравнивай с $1/n$' },
          { left: 'Integral Test', right: '$f(x)>0,\\;\\text{cont},\\;\\text{decr}:\\; \\sum a_n \\iff \\int_1^\\infty f(x)\\,dx$', note: 'Для $\\frac{1}{n\\ln n} \\to \\ln(\\ln x) = \\infty$ (div)' },
        ],
      },
    ],
  },
  {
    id: 'cheat-int-vec',
    title: '4. Интегралы и 3D Векторы (Tasks 4–7)',
    cards: [
      {
        title: 'Полярные и декартовы двойные интегралы (Tasks 4–5)',
        rows: [
          { left: 'Полярная замена', right: '$x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; x^2+y^2=r^2$', note: 'Угол $y=x \\to \\pi/4$; $y=\\sqrt{3}x \\to \\pi/3$' },
          { left: 'Якобиан площади', right: '$dx\\,dy = dA = r\\,dr\\,d\\theta$', note: 'НЕ забудь $r$ перед $dr\\,d\\theta$!' },
          { left: 'Сдвинутые круги', right: '$x^2+y^2=2ax \\iff r=2a\\cos\\theta$; $2ay \\iff r=2a\\sin\\theta$', note: 'Пределы угла: $[-\\pi/2,\\pi/2]$ и $[0,\\pi]$' },
          { left: 'Площадь $D$ (Task 5)', right: '$A = \\iint_D 1\\,dA = \\int_a^b\\int_{y_{\\text{low}}}^{y_{\\text{top}}} dy\\,dx$', note: 'Или $dx\\,dy$ для границ вида $x=g(y)$' },
        ],
      },
      {
        title: 'Кинематика, касательная и длина дуги (Tasks 6–7)',
        rows: [
          { left: 'Скорость, ускорение, speed', right: '$\\mathbf{v} = \\mathbf{r}\'(t),\\; \\mathbf{a} = \\mathbf{r}\'\'(t),\\; |\\mathbf{v}| = \\sqrt{v_x^2+v_y^2+v_z^2}$', note: '$\\mathbf{T}(t_0) = \\mathbf{v}(t_0)/|\\mathbf{v}(t_0)|$' },
          { left: 'Касательная прямая в $t_0$', right: '$x = x_0 + v_x u,\\; y = y_0 + v_y u,\\; z = z_0 + v_z u$', note: 'Через $\\mathbf{r}(t_0)$ вдоль $\\mathbf{v}(t_0)$' },
          { left: 'Векторная IVP (Task 7)', right: '$\\mathbf{r}(t) = \\int \\mathbf{r}\'(t)\\,dt + \\mathbf{C}$', note: 'Находим $C_1, C_2, C_3$ из $\\mathbf{r}(t_0)$' },
          { left: 'Длина дуги (Arc Length)', right: '$L = \\int_a^b |\\mathbf{r}\'(t)|\\,dt$', note: 'Ищи $(a-b)^2+4ab = (a+b)^2$ под корнем!' },
        ],
      },
    ],
  },
  {
    id: 'cheat-fourier',
    title: '5. Ряды Фурье + DI-таблица (Task 8)',
    cards: [
      {
        title: 'Формулы Эйлера–Фурье и Дирихле (Lecture 9)',
        rows: [
          { left: 'Ряд ($2\\pi$-период)', right: '$f(x) \\sim \\dfrac{a_0}{2} + \\sum_{n=1}^{\\infty}(a_n\\cos nx + b_n\\sin nx)$', note: 'В ряде стоит $a_0/2$!' },
          { left: 'Коэффициенты ($[-\\pi,\\pi]$)', right: '$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi f(x)\\,dx$; $a_n = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi f\\cos nx\\,dx$; $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi f\\sin nx\\,dx$', note: 'Все три делятся на $\\pi$!' },
          { left: 'Период $2l$ ($[-l, l]$)', right: '$a_n = \\frac{1}{l}\\int_{-l}^l f(x)\\cos\\frac{n\\pi x}{l}\\,dx$, $b_n = \\frac{1}{l}\\int_{-l}^l f(x)\\sin\\frac{n\\pi x}{l}\\,dx$', note: 'Гармоника $\\frac{n\\pi x}{l}$' },
          { left: 'Теорема Дирихле (график)', right: '$S(x_0) = \\dfrac{f(x_0 - 0) + f(x_0 + 0)}{2}$', note: 'На стыках $\\pm l$: $f(l^-) + f(-l^+)$ делим на $2$' },
          { left: 'Чётность / Нечётность', right: 'Чётная $\\implies b_n=0,\\; a_n=\\frac{2}{l}\\int_0^l$; Нечётная $\\implies a_0=a_n=0,\\; b_n=\\frac{2}{l}\\int_0^l$', note: 'Срезает половину вычислений' },
          { left: 'Значения в $n\\pi$', right: '$\\cos(n\\pi) = (-1)^n,\\; \\sin(n\\pi) = 0,\\; (-1)^{n+1} = -(-1)^n$', note: '$\\cos(0)=1,\\; \\sin(0)=0$' },
        ],
      },
      {
        title: 'Готовые шаблоны DI-таблицы (по частям)',
        rows: [
          { left: '$\\int (ax+b)\\sin(nx)\\,dx$', right: '$-(ax+b)\\dfrac{\\cos nx}{n} + a\\dfrac{\\sin nx}{n^2}$', note: 'На $(0, \\pi)$ слагаемое с $\\sin(nx)$ всегда $0$!' },
          { left: '$\\int (ax+b)\\cos(nx)\\,dx$', right: '$(ax+b)\\dfrac{\\sin nx}{n} + a\\dfrac{\\cos nx}{n^2}$', note: 'В $0$ и $\\pi$ остаётся только $\\cos$' },
          { left: '$\\int x^2\\cos(nx)\\,dx$', right: '$x^2\\dfrac{\\sin nx}{n} + 2x\\dfrac{\\cos nx}{n^2} - 2\\dfrac{\\sin nx}{n^3}$', note: 'Знаки в DI: $+\\, -\\, +$' },
          { left: '$\\int e^{ax}\\cos(bx)\\,dx$', right: '$\\dfrac{e^{ax}(a\\cos bx + b\\sin bx)}{a^2 + b^2}$', note: 'Для $e^x\\sin(nx)$: $\\frac{e^x(\\sin nx - n\\cos nx)}{n^2+1}$' },
        ],
      },
    ],
  },
];
