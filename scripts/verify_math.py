import math
import sympy as sp

x, t, y, r, th = sp.symbols('x t y r th', real=True)
n = sp.symbols('n', integer=True, positive=True)
f = sp.Function('f')

checks = []

def assert_eq(name, expr1, expr2):
    diff = sp.simplify((expr1 - expr2).rewrite(sp.exp))
    assert diff == 0, f"MISMATCH in {name}: {expr1} vs {expr2} (diff={diff})"
    checks.append(name)

# --- Task 1 (Undetermined Coefficients) ---
assert_eq('t1-v0', sp.dsolve(sp.Eq(f(x).diff(x,2)-f(x).diff(x)-2*f(x), (6*x+1)*sp.exp(x)), ics={f(0):1, f(x).diff(x).subs(x,0):-2}).rhs,
          2*sp.exp(2*x) + sp.exp(-x) - (3*x+2)*sp.exp(x))
assert_eq('t1-h1', sp.dsolve(sp.Eq(f(x).diff(x,2)-3*f(x).diff(x)+2*f(x), 6*sp.exp(x)), ics={f(0):0, f(x).diff(x).subs(x,0):1}).rhs,
          -7*sp.exp(x) + 7*sp.exp(2*x) - 6*x*sp.exp(x))
assert_eq('t1-h2', sp.dsolve(sp.Eq(f(x).diff(x,2)-2*f(x).diff(x)+f(x), 12*sp.exp(x)), ics={f(0):1, f(x).diff(x).subs(x,0):3}).rhs,
          (1 + 2*x + 6*x**2)*sp.exp(x))
assert_eq('t1-h3', sp.dsolve(sp.Eq(f(x).diff(x,2)-f(x).diff(x)-2*f(x), (9*x+3)*sp.exp(2*x)), ics={f(0):0, f(x).diff(x).subs(x,0):1}).rhs,
          sp.Rational(1,3)*sp.exp(2*x) - sp.Rational(1,3)*sp.exp(-x) + sp.Rational(3,2)*x**2*sp.exp(2*x))
assert_eq('t1-h4', sp.dsolve(sp.Eq(f(x).diff(x,2)+4*f(x), 8*sp.cos(2*x)), ics={f(0):1, f(x).diff(x).subs(x,0):4}).rhs,
          sp.cos(2*x) + 2*sp.sin(2*x) + 2*x*sp.sin(2*x))
assert_eq('t1-h5', sp.dsolve(sp.Eq(f(x).diff(x,2)-f(x).diff(x)-2*f(x), 18*sp.exp(-x)*sp.sin(3*x)), ics={f(0):0, f(x).diff(x).subs(x,0):3}).rhs,
          2*sp.exp(2*x) - 3*sp.exp(-x) + sp.exp(-x)*(sp.cos(3*x) - sp.sin(3*x)))

# --- Task 2 (Laplace Transform) ---
assert_eq('t2-v0', sp.dsolve(sp.Eq(f(t).diff(t,2)+4*f(t).diff(t)+3*f(t), 8*sp.exp(t)), ics={f(0):1, f(t).diff(t).subs(t,0):-1}).rhs,
          sp.exp(t) - sp.exp(-t) + sp.exp(-3*t))
assert_eq('t2-h1', sp.dsolve(sp.Eq(f(t).diff(t,2)+2*f(t).diff(t)+f(t), 2*sp.exp(-t)), ics={f(0):1, f(t).diff(t).subs(t,0):0}).rhs,
          (t**2 + t + 1)*sp.exp(-t))
assert_eq('t2-h2', sp.dsolve(sp.Eq(f(t).diff(t,2)+7*f(t).diff(t)+10*f(t), 4*t*sp.exp(-3*t)), ics={f(0):0, f(t).diff(t).subs(t,0):1}).rhs,
          sp.Rational(5,3)*sp.exp(-2*t) - sp.Rational(2,3)*sp.exp(-5*t) - (2*t+1)*sp.exp(-3*t))
assert_eq('t2-h3', sp.dsolve(sp.Eq(f(t).diff(t,2)+2*f(t).diff(t)+5*f(t), 8*sp.exp(-t)), ics={f(0):1, f(t).diff(t).subs(t,0):1}).rhs,
          sp.exp(-t)*(2 - sp.cos(2*t) + sp.sin(2*t)))
assert_eq('t2-h4', sp.dsolve(sp.Eq(f(t).diff(t,2)+9*f(t), 6*sp.cos(3*t)), ics={f(0):0, f(t).diff(t).subs(t,0):2}).rhs,
          (t + sp.Rational(2,3))*sp.sin(3*t))
assert_eq('t2-h5', sp.dsolve(sp.Eq(f(t).diff(t,2)+2*f(t).diff(t)+f(t), t*sp.exp(-2*t)), ics={f(0):1, f(t).diff(t).subs(t,0):0}).rhs,
          (2*t - 1)*sp.exp(-t) + (t + 2)*sp.exp(-2*t))

# --- Task 4 (Polar Double Integrals) ---
assert_eq('t4-v0', sp.integrate(sp.integrate(sp.exp(r**2)*r, (r, 0, 2)), (th, 0, sp.pi/2)), sp.pi*(sp.exp(4)-1)/4)
assert_eq('t4-h1', sp.integrate(sp.integrate(sp.exp(-r**2)*r, (r, 1, 2)), (th, 0, sp.pi/2)), sp.pi*(sp.exp(-1)-sp.exp(-4))/4)
assert_eq('t4-h2', sp.integrate(sp.integrate(r**3, (r, 0, 2)), (th, sp.pi/4, sp.pi/3)), sp.pi/3)
assert_eq('t4-h3', sp.integrate(sp.integrate((r*sp.cos(th))*r, (r, 0, 2*sp.cos(th))), (th, -sp.pi/2, sp.pi/2)), sp.pi)
assert_eq('t4-h4', sp.integrate(sp.integrate((r*sp.cos(th)*r*sp.sin(th))*r, (r, 0, 2)), (th, 0, sp.pi/2)), 2)
assert_eq('t4-h5', sp.integrate(sp.integrate((r*sp.sin(th))*r, (r, 0, 4*sp.sin(th))), (th, 0, sp.pi)), 8*sp.pi)

# --- Task 5 (Areas) ---
assert_eq('t5-v0', sp.integrate(x+6 - x**2, (x, -2, 3)), sp.Rational(125, 6))
assert_eq('t5-h1', sp.integrate(y+2 - y**2, (y, -1, 2)), sp.Rational(9, 2))
assert_eq('t5-h2', sp.integrate((2-y**2) - y**2, (y, -1, 1)), sp.Rational(8, 3))
assert_eq('t5-h3', sp.integrate(x**2, (x, 0, 1)) + sp.integrate(2-x, (x, 1, 2)), sp.Rational(5, 6))
assert_eq('t5-h4', 2*sp.integrate(x - x**3, (x, 0, 1)), sp.Rational(1, 2))
assert_eq('t5-h5', sp.integrate(3*x, (x, 0, sp.Rational(1,2))) + sp.integrate(1/x - x, (x, sp.Rational(1,2), 1)), sp.log(2))

# --- Task 7 (Arc Lengths) ---
assert_eq('t7-v0', sp.integrate(t + 1/t, (t, 1, sp.E)), (sp.E**2 + 1)/2)
assert_eq('t7-h1', sp.integrate(2*t**2 + 1, (t, 0, 3)), 21)
assert_eq('t7-h2', sp.integrate(sp.exp(t) + sp.exp(-t), (t, 0, sp.log(2))), sp.Rational(3, 2))
assert_eq('t7-h3', sp.integrate(sp.sqrt(3)*sp.exp(t), (t, 0, sp.log(2))), sp.sqrt(3))
assert_eq('t7-h4', sp.integrate(t*sp.sqrt(t**2 + 1), (t, 0, sp.sqrt(3))), sp.Rational(7, 3))
assert_eq('t7-h5', sp.integrate(1 + 1/t**2, (t, 1, 2)), sp.Rational(3, 2))

# --- Task 8 (Fourier Series, a0/2 convention) ---
assert_eq('t8-v0-a0', sp.integrate(2*x + 1, (x, 0, sp.pi)) / sp.pi, sp.pi + 1)
assert_eq('t8-v0-bn', sp.integrate((2*x + 1)*sp.sin(n*x), (x, 0, sp.pi)) / sp.pi, (1 - (2*sp.pi + 1)*(-1)**n)/(sp.pi*n))
assert_eq('t8-h1-a0', (sp.integrate(-1, (x, -2, 0)) + sp.integrate(2, (x, 0, 2))) / 2, 1)
assert_eq('t8-h1-bn', (sp.integrate(-1*sp.sin(n*sp.pi*x/2), (x, -2, 0)) + sp.integrate(2*sp.sin(n*sp.pi*x/2), (x, 0, 2))) / 2,
          3*(1 - (-1)**n)/(sp.pi*n))
assert_eq('t8-h4-a0', 2*sp.integrate(x**2, (x, 0, sp.pi)) / sp.pi, 2*sp.pi**2/3)
assert_eq('t8-h4-an', 2*sp.integrate(x**2*sp.cos(n*x), (x, 0, sp.pi)) / sp.pi, 4*(-1)**n/n**2)
assert_eq('t8-h5-a0', sp.integrate(sp.exp(x), (x, -sp.pi, sp.pi)) / sp.pi, 2*sp.sinh(sp.pi)/sp.pi)
assert_eq('t8-h5-an', sp.integrate(sp.exp(x)*sp.cos(n*x), (x, -sp.pi, sp.pi)) / sp.pi, 2*(-1)**n*sp.sinh(sp.pi)/(sp.pi*(n**2+1)))
assert_eq('t8-h5-bn', sp.integrate(sp.exp(x)*sp.sin(n*x), (x, -sp.pi, sp.pi)) / sp.pi, -2*n*(-1)**n*sp.sinh(sp.pi)/(sp.pi*(n**2+1)))

print(f"SYMPY MATH VERIFICATION PASSED: {len(checks)}/ {len(checks)} checks exact!")
