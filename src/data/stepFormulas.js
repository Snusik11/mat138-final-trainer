// Централизованный справочник формул для каждого шага пошагового решения (Tasks 1–8).
// Если у шага явно задано поле step.formula = { name, latex }, оно имеет приоритет.

export const STEP_FORMULA_CATALOG = {
  // Task 1: Undetermined Coefficients (ODE)
  t1_char_roots: { name: 'Характеристическое уравнение', latex: 'ar^2 + br + c = 0 \\implies y_h(x)' },
  t1_char_real: { name: 'Различные действительные корни', latex: 'y_h(x) = C_1 e^{r_1 x} + C_2 e^{r_2 x}' },
  t1_char_double: { name: 'Кратный корень (r₁ = r₂)', latex: 'y_h(x) = (C_1 + C_2 x)e^{rx}' },
  t1_char_complex: { name: 'Комплексные корни (α ± iβ)', latex: 'y_h(x) = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)' },
  t1_trial_poly: { name: 'Пробная форма (многочлен)', latex: 'y_p = x^s(A_m x^m + \\dots + A_0)' },
  t1_trial_exp: { name: 'Пробная форма (многочлен · e^{αx})', latex: 'y_p = x^s (Ax + B) e^{\\alpha x}\\;\\text{или}\\; x^s A e^{\\alpha x}' },
  t1_trial_trig: { name: 'Пробная форма (тригонометрия)', latex: 'y_p = x^s e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)' },
  t1_product_rule: { name: 'Правило произведения', latex: '(uv)\' = u\'v + uv\',\\quad (e^{kx})\' = k e^{kx}' },
  t1_substitute: { name: 'Подстановка в ОДУ', latex: 'ay_p\'\' + by_p\' + cy_p = g(x)' },
  t1_general_ic: { name: 'Общее решение и начальные условия', latex: 'y(x) = y_h(x) + y_p(x),\\quad y(0)=y_0,\\; y\'(0)=y_0\'' },

  // Task 2: Laplace Transform
  t2_derivs: { name: 'Преобразование производных', latex: '\\mathcal{L}\\{y\'\'\\}=s^2Y-sy(0)-y\'(0),\\quad \\mathcal{L}\\{y\'\\}=sY-y(0)' },
  t2_solve_Y: { name: 'Алгебраическое выражение Y(s)', latex: '(as^2+bs+c)Y(s) = P(s) + \\mathcal{L}\\{g(t)\\}' },
  t2_heaviside: { name: 'Метод прикрытия (Heaviside)', latex: 'A_k = \\lim_{s\\to r_k}(s-r_k)Y(s)' },
  t2_partial_rep: { name: 'Разложение для кратного полюса', latex: '\\frac{N(s)}{(s-a)^m} = \\frac{A_1}{s-a}+\\dots+\\frac{A_m}{(s-a)^m}' },
  t2_partial_quad: { name: 'Выделение полного квадрата', latex: 's^2+ps+q = (s-\\alpha)^2+\\beta^2,\\quad \\frac{B(s-\\alpha)+C\\beta}{(s-\\alpha)^2+\\beta^2}' },
  t2_inv_exp: { name: 'Обратный переход (экспонента)', latex: '\\mathcal{L}^{-1}\\left\\{\\frac{1}{s-a}\\right\\} = e^{at}' },
  t2_inv_shift: { name: 'First Shifting Theorem', latex: '\\mathcal{L}^{-1}\\{F(s-a)\\} = e^{at}f(t)' },
  t2_inv_power: { name: 'Степенная пара Лапласа', latex: '\\mathcal{L}^{-1}\\left\\{\\frac{n!}{(s-a)^{n+1}}\\right\\} = t^n e^{at}' },
  t2_inv_trig: { name: 'Тригонометрические пары', latex: '\\mathcal{L}\\{\\sin bt\\}=\\frac{b}{s^2+b^2},\\quad \\mathcal{L}\\{\\cos bt\\}=\\frac{s}{s^2+b^2}' },
  t2_inv_res: { name: 'Резонансная пара Лапласа', latex: '\\mathcal{L}^{-1}\\left\\{\\frac{2bs}{(s^2+b^2)^2}\\right\\} = t\\sin bt' },
  t2_check: { name: 'Проверка задачи Коши', latex: 'y(0) = y_0,\\quad y\'(0) = y_0\'' },

  // Task 3: Power Series
  t3_ratio: { name: 'Признак Даламбера (Ratio Test)', latex: 'L = \\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}}{u_n}\\right| < 1' },
  t3_root: { name: 'Признак Коши (Root Test)', latex: 'L = \\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} < 1' },
  t3_interval: { name: 'Открытый интервал и радиус', latex: '|x - a| < R \\iff a - R < x < a + R' },
  t3_pseries: { name: 'Эталонный p-ряд', latex: '\\sum \\frac{1}{n^p}:\\; p > 1 \\text{ conv},\\; p \\le 1 \\text{ div}' },
  t3_ast: { name: 'Признак Лейбница (AST)', latex: '\\sum (-1)^n b_n:\\; b_{n+1}\\le b_n \\text{ и } \\lim_{n\\to\\infty}b_n = 0' },
  t3_div: { name: 'Divergence Test', latex: '\\lim_{n\\to\\infty} u_n \\ne 0 \\implies \\sum u_n \\text{ diverges}' },
  t3_int_test: { name: 'Интегральный признак', latex: '\\sum_{n=k}^\\infty f(n) \\iff \\int_k^\\infty f(x)\\,dx' },
  t3_lct: { name: 'Предельное сравнение (LCT)', latex: '\\lim_{n\\to\\infty}\\frac{a_n}{b_n} = c \\in (0, \\infty)' },
  t3_extreme: { name: 'Крайний случай радиуса', latex: 'L=0\\implies R=\\infty;\\quad L=\\infty\\implies R=0' },
  t3_endpoints_summary: { name: 'Итоговый интервал', latex: 'I \\in \\{(a,b),\\; [a,b),\\; (a,b],\\; [a,b]\\}' },

  // Task 4: Polar Double Integrals
  t4_conv: { name: 'Связь полярных и декартовых', latex: 'x = r\\cos\\theta,\\quad y = r\\sin\\theta,\\quad x^2+y^2 = r^2' },
  t4_jacobian: { name: 'Якобиан площади в полярных', latex: 'dx\\,dy = dA = r\\,dr\\,d\\theta' },
  t4_limits: { name: 'Повторный интеграл в полярных', latex: '\\int_{\\alpha}^{\\beta}\\int_{r_{\\text{in}}(\\theta)}^{r_{\\text{out}}(\\theta)} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta' },
  t4_circle_shift: { name: 'Сдвинутая окружность', latex: 'x^2+y^2=2ax\\iff r=2a\\cos\\theta;\\quad 2ay\\iff r=2a\\sin\\theta' },
  t4_usub: { name: 'Замена u = r² (или a ± r²)', latex: 'u = r^2 \\implies r\\,dr = \\tfrac{1}{2}du' },
  t4_theta_int: { name: 'Интегрирование по углу θ', latex: '\\int_{\\alpha}^{\\beta} d\\theta = \\beta - \\alpha' },
  t4_power_red: { name: 'Понижение степени', latex: '\\sin^2\\theta = \\frac{1-\\cos 2\\theta}{2},\\quad \\cos^2\\theta = \\frac{1+\\cos 2\\theta}{2}' },
  t4_separate: { name: 'Разделение переменных', latex: '\\int_\\alpha^\\beta h(\\theta)\\,d\\theta \\cdot \\int_{r_1}^{r_2} g(r)r\\,dr' },

  // Task 5: Area as Double Integral
  t5_intersect: { name: 'Точки пересечения границ', latex: 'f_1(x) = f_2(x) \\quad (\\text{или } g_1(y) = g_2(y))' },
  t5_area_def: { name: 'Площадь через двойной интеграл', latex: 'A = \\iint_D 1\\,dA' },
  t5_dydx: { name: 'Вертикальные полосы (dy dx)', latex: 'A = \\int_a^b \\int_{y_{\\text{low}}(x)}^{y_{\\text{top}}(x)} 1\\,dy\\,dx' },
  t5_dxdy: { name: 'Горизонтальные полосы (dx dy)', latex: 'A = \\int_c^d \\int_{x_{\\text{left}}(y)}^{x_{\\text{right}}(y)} 1\\,dx\\,dy' },
  t5_split: { name: 'Аддитивность площади', latex: 'D = D_1 \\cup D_2 \\implies A = \\iint_{D_1}dA + \\iint_{D_2}dA' },
  t5_inner_y: { name: 'Внутренний интеграл по y', latex: '\\int_{y_1}^{y_2} 1\\,dy = y_2(x) - y_1(x)' },
  t5_inner_x: { name: 'Внутренний интеграл по x', latex: '\\int_{x_1}^{x_2} 1\\,dx = x_2(y) - x_1(y)' },
  t5_ftc: { name: 'Формула Ньютона–Лейбница', latex: '\\int_a^b F\'(t)\\,dt = F(b) - F(a)' },

  // Task 6: Particle Motion & Tangent Line in 3D
  t6_point: { name: 'Точка на кривой при t = t₀', latex: 'P_0 = \\mathbf{r}(t_0) = \\langle x(t_0),\\, y(t_0),\\, z(t_0)\\rangle' },
  t6_vel: { name: 'Вектор скорости', latex: '\\mathbf{v}(t) = \\mathbf{r}\'(t) = x\'(t)\\mathbf{i} + y\'(t)\\mathbf{j} + z\'(t)\\mathbf{k}' },
  t6_acc: { name: 'Вектор ускорения', latex: '\\mathbf{a}(t) = \\mathbf{v}\'(t) = \\mathbf{r}\'\'(t)' },
  t6_speed: { name: 'Скалярная скорость (Speed)', latex: '|\\mathbf{v}(t_0)| = \\sqrt{v_x^2 + v_y^2 + v_z^2}' },
  t6_tangent: { name: 'Параметрическая касательная', latex: 'x = x_0 + v_x u,\\quad y = y_0 + v_y u,\\quad z = z_0 + v_z u' },
  t6_unit_t: { name: 'Единичный касательный вектор', latex: '\\mathbf{T}(t_0) = \\frac{\\mathbf{v}(t_0)}{|\\mathbf{v}(t_0)|}' },
  t6_angle: { name: 'Угол между векторами v и a', latex: '\\cos\\theta = \\frac{\\mathbf{v}\\cdot\\mathbf{a}}{|\\mathbf{v}|\\,|\\mathbf{a}|}' },
  t6_normal_plane: { name: 'Нормальная плоскость', latex: 'v_x(x-x_0) + v_y(y-y_0) + v_z(z-z_0) = 0' },
  t6_at: { name: 'Тангенциальное ускорение', latex: 'a_T = \\frac{\\mathbf{v}\\cdot\\mathbf{a}}{|\\mathbf{v}|}' },
  t6_an: { name: 'Нормальное ускорение', latex: 'a_N = \\sqrt{|\\mathbf{a}|^2 - a_T^2}' },

  // Task 7: Vector IVP & Arc Length
  t7_int: { name: 'Интегрирование вектор-функции', latex: '\\mathbf{r}(t) = \\int \\mathbf{r}\'(t)\\,dt + \\mathbf{C}' },
  t7_ic: { name: 'Начальное условие задачи Коши', latex: '\\mathbf{r}(t_0) = \\mathbf{r}_0 \\implies C_1, C_2, C_3' },
  t7_ivp2: { name: 'Двукратное интегрирование (2-й порядок)', latex: '\\mathbf{v}(t)=\\int\\mathbf{a}(t)\\,dt+\\mathbf{C}_1,\\quad \\mathbf{r}(t)=\\int\\mathbf{v}(t)\\,dt+\\mathbf{C}_2' },
  t7_speed_sq: { name: 'Модуль скорости (полный квадрат)', latex: '|\\mathbf{r}\'(t)| = \\sqrt{(x\')^2 + (y\')^2 + (z\')^2}' },
  t7_arc_def: { name: 'Длина дуги пространственной кривой', latex: 'L = \\int_a^b |\\mathbf{r}\'(t)|\\,dt' },
  t7_usub: { name: 'Замена переменной в интеграле', latex: 'u = t^2 + c \\implies t\\,dt = \\tfrac{1}{2}du' },
  t7_ftc: { name: 'Формула Ньютона–Лейбница', latex: 'L = \\big[F(t)\\big]_a^b = F(b) - F(a)' },

  // Task 8: Fourier Series
  t8_dirichlet: { name: 'Теорема Дирихле (точки скачка)', latex: 'S(x_0) = \\frac{f(x_0 - 0) + f(x_0 + 0)}{2}' },
  t8_a0: { name: 'Коэффициент a₀ (Lecture 9)', latex: 'a_0 = \\frac{1}{l}\\int_{-l}^{l} f(x)\\,dx\\quad (\\text{в ряде } \\tfrac{a_0}{2})' },
  t8_an: { name: 'Коэффициент aₙ', latex: 'a_n = \\frac{1}{l}\\int_{-l}^{l} f(x)\\cos\\frac{n\\pi x}{l}\\,dx' },
  t8_bn: { name: 'Коэффициент bₙ', latex: 'b_n = \\frac{1}{l}\\int_{-l}^{l} f(x)\\sin\\frac{n\\pi x}{l}\\,dx' },
  t8_ibp_sin: { name: 'По частям для sin(nx)', latex: '\\int u\\,dv = uv - \\int v\\,du,\\quad \\int\\sin(nx)\\,dx=-\\frac{\\cos nx}{n}' },
  t8_ibp_cos: { name: 'По частям для cos(nx)', latex: '\\int u\\,dv = uv - \\int v\\,du,\\quad \\int\\cos(nx)\\,dx=\\frac{\\sin nx}{n}' },
  t8_cyclic_cos: { name: 'Циклическое по частям (cos)', latex: '\\int e^x\\cos(nx)\\,dx = \\frac{e^x(\\cos nx + n\\sin nx)}{n^2+1}' },
  t8_cyclic_sin: { name: 'Циклическое по частям (sin)', latex: '\\int e^x\\sin(nx)\\,dx = \\frac{e^x(\\sin nx - n\\cos nx)}{n^2+1}' },
  t8_npi: { name: 'Подстановка значений в nπ', latex: '\\cos(n\\pi) = (-1)^n,\\quad \\sin(n\\pi) = 0' },
  t8_parity_even: { name: 'Чётная функция f(-x) = f(x)', latex: 'b_n = 0,\\quad a_n = \\frac{2}{l}\\int_0^l f(x)\\cos\\frac{n\\pi x}{l}\\,dx' },
  t8_parity_odd: { name: 'Нечётная функция f(-x) = -f(x)', latex: 'a_0 = a_n = 0,\\quad b_n = \\frac{2}{l}\\int_0^l f(x)\\sin\\frac{n\\pi x}{l}\\,dx' },
  t8_series: { name: 'Разложение в ряд Фурье', latex: 'f(x) \\sim \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi x}{l} + b_n\\sin\\frac{n\\pi x}{l}\\right)' },
  t8_sum_eval: { name: 'Сумма числового ряда по Дирихле', latex: 'S(x_0) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty\\big(a_n\\cos(nx_0)+b_n\\sin(nx_0)\\big)' },
};

export function getStepFormula(taskNum, step) {
  if (step?.formula) return step.formula;
  const title = (step?.title || '').toLowerCase();
  const expl = (step?.explanation || '').toLowerCase();
  const math = (step?.math || '').toLowerCase();
  const text = `${title} ${expl}`;
  const C = STEP_FORMULA_CATALOG;

  switch (taskNum) {
    case 1:
      if (title.includes('однородн') || title.includes('двукратн') || title.includes('корн')) {
        if (text.includes('мнимы') || text.includes('\\pm 2i') || math.includes('\\cos 2x')) return C.t1_char_complex;
        if (title.includes('двукратн') || text.includes('r_1 = r_2')) return C.t1_char_double;
        if (math.includes('c_1 e^') && math.includes('c_2 e^')) return C.t1_char_real;
        return C.t1_char_roots;
      }
      if (title.includes('производн') && (title.includes('y_p') || text.includes('правил'))) return C.t1_product_rule;
      if (title.includes('дифференцир')) return C.t1_product_rule;
      if (title.includes('пробн') || title.includes('выбор') || title.includes('умножение пробн') || title.includes('двойной резонанс') || title.includes('y_{p1}') || title.includes('y_{p2}')) {
        if (math.includes('\\cos') || math.includes('\\sin')) return C.t1_trial_trig;
        if (math.includes('e^')) return C.t1_trial_exp;
        return C.t1_trial_poly;
      }
      if (title.includes('подстановка в оду') || title.includes('подстановка в $y')) return C.t1_substitute;
      if (title.includes('частное решение') || title.includes('коэффициент') || title.includes('определение $a') || title.includes('нахождение $a') || title.includes('решение системы для $a')) {
        return C.t1_substitute;
      }
      if (title.includes('начальн') || title.includes('c_1') || title.includes('общее решение') || title.includes('полное решение') || title.includes('проверка') || title.includes('сложение уравнений')) {
        return C.t1_general_ic;
      }
      return C.t1_substitute;

    case 2:
      if (title.includes('преобразование лапласа') || title.includes('применение $\\mathcal{l}') || title.includes('преобразование обеих')) {
        return C.t2_derivs;
      }
      if (title.includes('выражение $y') || title.includes('группировк') || title.includes('приведение правой') || title.includes('приведение к одной') || title.includes('запись $y') || title.includes('сокращени') || title.includes('выделение степеней') || title.includes('упрощение первой') || title.includes('выделение полного квадрата')) {
        if (text.includes('полного квадрата') || math.includes('(s+1)^2 + 4')) return C.t2_partial_quad;
        return C.t2_solve_Y;
      }
      if (title.includes('шаблон') || (title.includes('разлож') && math.includes('^2'))) return C.t2_partial_rep;
      if (title.includes('прикрыт') || title.includes('heaviside') || title.includes('разлож') || title.includes('поиск $a') || title.includes('нахождение оставшегося')) {
        return C.t2_heaviside;
      }
      if (title.includes('shift') || text.includes('first shifting')) return C.t2_inv_shift;
      if (title.includes('резонанс')) return C.t2_inv_res;
      if (title.includes('подгонка') || title.includes('тригонометр')) return C.t2_inv_trig;
      if (title.includes('проверк')) return C.t2_check;
      if (title.includes('обратн') || title.includes('переход') || title.includes('\\mathcal{l}^{-1}')) {
        if (math.includes('t^2') || math.includes('te^{-t}')) return C.t2_inv_power;
        if (math.includes('\\cos') || math.includes('\\sin')) return C.t2_inv_trig;
        return C.t2_inv_exp;
      }
      return C.t2_solve_Y;

    case 3:
      if (title.includes('коши') || title.includes('root')) return C.t3_root;
      if (title.includes('интегральн') || text.includes('интегральный тест')) return C.t3_int_test;
      if (title.includes('limit comparison') || title.includes('предельн') || text.includes('lct')) return C.t3_lct;
      if (title.includes('divergence') || text.includes('divergence test') || text.includes('\\ne 0')) return C.t3_div;
      if (title.includes('r = \\infty') || title.includes('r = 0')) return C.t3_extreme;
      if (title.includes('открытый интервал') || title.includes('решение неравенства') || title.includes('извлечение квадратного')) return C.t3_interval;
      if (title.includes('левого конца') || title.includes('правого конца') || title.includes('левый конец') || title.includes('правый конец') || title.includes('проверка концов') || title.includes('проверка $x')) {
        if (text.includes('лейбниц') || text.includes('ast')) return C.t3_ast;
        if (text.includes('divergence') || text.includes('\\ne 0')) return C.t3_div;
        if (text.includes('интегральн')) return C.t3_int_test;
        if (text.includes('предельн') || text.includes('limit comparison')) return C.t3_lct;
        return C.t3_pseries;
      }
      if (title.includes('итогов') || title.includes('ответ') || title.includes('вывод') || title.includes('заключение')) return C.t3_endpoints_summary;
      return C.t3_ratio;

    case 4:
      if (title.includes('выделение квадрата') || title.includes('сдвинут') || math.includes('2\\cos\\theta') || math.includes('4\\sin\\theta')) {
        return C.t4_circle_shift;
      }
      if (title.includes('замена') && text.includes('u =')) return C.t4_usub;
      if (title.includes('понижени')) return C.t4_power_red;
      if (title.includes('разделени')) return C.t4_separate;
      if (title.includes('якобиан') || title.includes('запись') || title.includes('переход') || title.includes('подстановка')) return C.t4_jacobian;
      if (title.includes('внешний') || title.includes('по $\\theta') || title.includes('умножение на интеграл')) return C.t4_theta_int;
      if (title.includes('внутренний') || title.includes('по $r')) return C.t4_usub;
      if (title.includes('чтение') || title.includes('област') || title.includes('границ') || title.includes('углов') || title.includes('квадрант')) return C.t4_conv;
      return C.t4_limits;

    case 5:
      if (title.includes('пересечен') || title.includes('вершин')) return C.t5_intersect;
      if (title.includes('разбиен') || title.includes('сложени')) return C.t5_split;
      if (title.includes('dx\\,dy') || title.includes('левая и правая') || title.includes('горизонт')) {
        return title.includes('интеграл') ? C.t5_dxdy : C.t5_dxdy;
      }
      if (title.includes('внутренний интеграл по $x')) return C.t5_inner_x;
      if (title.includes('внутренний интеграл')) return C.t5_inner_y;
      if (title.includes('первообразн') || title.includes('подстановка пределов') || title.includes('вычисление') || title.includes('результат')) return C.t5_ftc;
      if (title.includes('двойной интеграл') || title.includes('постановка')) return C.t5_dydx;
      return C.t5_area_def;

    case 6:
      if (title.includes('параметр $t_0') || title.includes('точка') || title.includes('положен') || title.includes('базовая')) return C.t6_point;
      if (title.includes('единичный') || math.includes('\\mathbf{t}(0)')) return C.t6_unit_t;
      if (title.includes('угол') || title.includes('косинус угла')) return C.t6_angle;
      if (title.includes('нормальн') && title.includes('плоскость')) return C.t6_normal_plane;
      if (title.includes('тангенциальн')) return C.t6_at;
      if (title.includes('нормальн') && title.includes('компонент')) return C.t6_an;
      if (title.includes('пересечени')) return C.t6_tangent;
      if (title.includes('касательн')) return C.t6_tangent;
      if (title.includes('скалярн') || title.includes('speed') || title.includes('величина ускорения')) return C.t6_speed;
      if (title.includes('ускорен')) return C.t6_acc;
      if (title.includes('скорост')) return C.t6_vel;
      return C.t6_point;

    case 7:
      if (title.includes('постановка интеграла') || title.includes('интеграл для длины') || title.includes('интеграл длины') || title.includes('интегрирование для длины') || title.includes('длины дуги')) return C.t7_arc_def;
      if (title.includes('первый шаг') || title.includes('второй шаг')) return C.t7_ivp2;
      if (title.includes('констант') || title.includes('поиск констант') || title.includes('определение $c')) return C.t7_ic;
      if (title.includes('интегрирование') || title.includes('первообразн') || title.includes('распознавание')) return C.t7_int;
      if (title.includes('замен') || text.includes('u = t^2')) return C.t7_usub;
      if (title.includes('подстановка') || title.includes('числовой ответ') || title.includes('вычисление $l') || title.includes('результат') || title.includes('ответ')) return C.t7_ftc;
      if (title.includes('модул') || title.includes('скорост') || title.includes('квадрат') || title.includes('извлечение корня') || title.includes('вынесение')) return C.t7_speed_sq;
      return C.t7_ic;

    case 8:
      if (title.includes('график') || title.includes('дирихле') || title.includes('скачк') || title.includes('разрыв')) {
        if (text.includes('нечётн')) return C.t8_parity_odd;
        if (text.includes('чётн')) return C.t8_parity_even;
        return C.t8_dirichlet;
      }
      if (title.includes('a_0')) return C.t8_a0;
      if (title.includes('циклическ')) return title.includes('b_n') ? C.t8_cyclic_sin : C.t8_cyclic_cos;
      if (title.includes('a_n')) return title.includes('по частям') || text.includes('di-таблиц') ? C.t8_ibp_cos : C.t8_an;
      if (title.includes('b_n')) return title.includes('по частям') || text.includes('di-таблиц') ? C.t8_ibp_sin : C.t8_bn;
      if (title.includes('кусок для $b_n') || title.includes('объединение $b_n')) return C.t8_bn;
      if (title.includes('\\cos(n\\pi)') || title.includes('зануление') || title.includes('обращение') || title.includes('чётности')) return C.t8_npi;
      if (title.includes('подстановка $x =') || title.includes('суммы') || title.includes('базельск') || title.includes('деление на $2')) return C.t8_sum_eval;
      if (title.includes('запись') && title.includes('ряд')) return C.t8_series;
      return C.t8_npi;

    default:
      return null;
  }
}
