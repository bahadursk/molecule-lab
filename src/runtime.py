# The Molecule Lab: the small Python layer that runs inside the page.
# It supplies book-sized versions of numpy and matplotlib.pyplot, plus the
# two helper modules the book uses: molview (3D molecules) and labapp (sliders).
import sys, math, types, json
from browser import self as _win


class _Out:
    def __init__(self, kind):
        self.kind = kind

    def write(self, text):
        _win.mlOut(self.kind, str(text))
        return len(str(text))

    def flush(self):
        pass


sys.stdout = _Out('out')
sys.stderr = _Out('err')

MISSING = ("'{}' is not part of the small {} built into this book. "
           "Save the notebook and try it in Google Colab, which has the full library.")


def _module(name, members, label):
    m = types.ModuleType(name)
    for k, v in members.items():
        setattr(m, k, v)

    def missing(attr):
        if attr.startswith('__'):
            raise AttributeError(attr)
        raise AttributeError(MISSING.format(attr, label))
    m.__getattr__ = missing
    sys.modules[name] = m
    return m


# ---------------------------------------------------------------- numpy
def _unwrap(x):
    return x._d if isinstance(x, ndarray) else x


class ndarray:
    """A one-dimensional numpy-style array."""

    def __init__(self, data):
        self._d = list(data)

    @property
    def size(self):
        return len(self._d)

    @property
    def shape(self):
        return (len(self._d),)

    def __len__(self):
        return len(self._d)

    def __iter__(self):
        return iter(self._d)

    def __getitem__(self, i):
        if isinstance(i, slice):
            return ndarray(self._d[i])
        if isinstance(i, (ndarray, list)):
            i = list(i)
            if i and isinstance(i[0], bool):
                if len(i) != len(self._d):
                    raise IndexError('boolean index did not match the array length')
                return ndarray([v for v, keep in zip(self._d, i) if keep])
            return ndarray([self._d[j] for j in i])
        return self._d[i]

    def __setitem__(self, i, v):
        if isinstance(i, slice):
            idx = range(*i.indices(len(self._d)))
        elif isinstance(i, (ndarray, list)):
            i = list(i)
            idx = [j for j, keep in enumerate(i) if keep] if i and isinstance(i[0], bool) else i
        else:
            self._d[i] = v
            return
        vals = list(v) if isinstance(v, (ndarray, list, tuple)) else [v] * len(idx)
        if len(vals) != len(idx):
            raise ValueError('could not broadcast input array to the selected shape')
        for j, val in zip(idx, vals):
            self._d[j] = val

    def _op(self, other, f):
        if isinstance(other, (ndarray, list, tuple)):
            other = list(other)
            if len(other) != len(self._d):
                raise ValueError('operands could not be broadcast together with shapes '
                                 '(%d,) (%d,)' % (len(self._d), len(other)))
            return ndarray([f(a, b) for a, b in zip(self._d, other)])
        return ndarray([f(a, other) for a in self._d])

    def __add__(self, o): return self._op(o, lambda a, b: a + b)
    def __radd__(self, o): return self._op(o, lambda a, b: b + a)
    def __sub__(self, o): return self._op(o, lambda a, b: a - b)
    def __rsub__(self, o): return self._op(o, lambda a, b: b - a)
    def __mul__(self, o): return self._op(o, lambda a, b: a * b)
    def __rmul__(self, o): return self._op(o, lambda a, b: b * a)
    def __truediv__(self, o): return self._op(o, _div)
    def __rtruediv__(self, o): return self._op(o, lambda a, b: _div(b, a))
    def __pow__(self, o): return self._op(o, lambda a, b: a ** b)
    def __rpow__(self, o): return self._op(o, lambda a, b: b ** a)
    def __mod__(self, o): return self._op(o, lambda a, b: a % b)
    def __neg__(self): return ndarray([-a for a in self._d])
    def __abs__(self): return ndarray([abs(a) for a in self._d])
    def __lt__(self, o): return self._op(o, lambda a, b: a < b)
    def __le__(self, o): return self._op(o, lambda a, b: a <= b)
    def __gt__(self, o): return self._op(o, lambda a, b: a > b)
    def __ge__(self, o): return self._op(o, lambda a, b: a >= b)
    def __eq__(self, o): return self._op(o, lambda a, b: a == b)
    def __ne__(self, o): return self._op(o, lambda a, b: a != b)
    def __and__(self, o): return self._op(o, lambda a, b: a and b)
    def __or__(self, o): return self._op(o, lambda a, b: a or b)

    def __bool__(self):
        if len(self._d) == 1:
            return bool(self._d[0])
        raise ValueError('The truth value of an array with more than one element is '
                         'ambiguous. Use a.any() or a.all()')

    def sum(self): return sum(self._d)
    def mean(self): return sum(self._d) / len(self._d)
    def max(self): return max(self._d)
    def min(self): return min(self._d)
    def argmax(self): return self._d.index(max(self._d))
    def argmin(self): return self._d.index(min(self._d))
    def any(self): return any(self._d)
    def all(self): return all(self._d)
    def copy(self): return ndarray(self._d)
    def tolist(self): return list(self._d)

    def std(self):
        m = self.mean()
        return math.sqrt(sum((a - m) ** 2 for a in self._d) / len(self._d))

    def round(self, n=0): return ndarray([round(a, n) for a in self._d])

    def __str__(self):
        d = self._d
        if len(d) > 1000:
            return '[' + ' '.join(self._fmt(d[:3])) + ' ... ' + ' '.join(self._fmt(d[-3:])) + ']'
        lines, line = [], ''
        for s in self._fmt(d):
            if len(line) + len(s) + 1 > 72:
                lines.append(line)
                line = ''
            line += (' ' if line else '') + s
        lines.append(line)
        return '[' + '\n '.join(lines) + ']'

    @staticmethod
    def _fmt(d):
        if any(isinstance(a, float) for a in d):
            out = []
            for a in d:
                s = repr(round(float(a), 8))
                out.append(s[:-1] if s.endswith('.0') else s)
            dec = max((len(s.split('.')[1]) if '.' in s and 'e' not in s else 0) for s in out)
            out = [s + ' ' * (dec - len(s.split('.')[1])) if '.' in s and 'e' not in s else s for s in out]
        else:
            out = [str(a) for a in d]
        w = max((len(s) for s in out), default=0)
        return [s.rjust(w) for s in out]

    def __repr__(self):
        return 'array(' + str(self).replace('\n', '\n      ') + ')'


def _div(a, b):
    if b == 0:
        return math.nan if a == 0 else math.copysign(math.inf, a)
    return a / b


def _array(data, dtype=None):
    data = list(data)
    if data and isinstance(data[0], (list, tuple, ndarray)):
        raise TypeError('The small numpy in this book has one-dimensional arrays only.')
    if dtype is None and any(isinstance(a, float) for a in data):
        dtype = float
    return ndarray([dtype(a) for a in data] if dtype else data)


def _linspace(a, b, num=50):
    if num == 1:
        return ndarray([float(a)])
    step = (b - a) / (num - 1)
    d = [a + i * step for i in range(num)]
    d[-1] = float(b)
    d[0] = float(a)
    return ndarray(d)


def _arange(*args):
    start, stop, step = 0, None, 1
    if len(args) == 1:
        stop = args[0]
    elif len(args) == 2:
        start, stop = args
    else:
        start, stop, step = args
    n = max(0, math.ceil((stop - start) / step - 1e-12))
    return ndarray([start + i * step for i in range(n)])


def _ufunc(f):
    def g(x):
        if isinstance(x, (ndarray, list, tuple)):
            return ndarray([f(a) for a in x])
        return f(x)
    return g


def _safelog(f):
    def g(a):
        if a > 0:
            return f(a)
        return -math.inf if a == 0 else math.nan
    return g


def _where(c, a, b):
    n = len(c)
    a = list(a) if isinstance(a, (ndarray, list)) else [a] * n
    b = list(b) if isinstance(b, (ndarray, list)) else [b] * n
    return ndarray([x if k else y for k, x, y in zip(c, a, b)])


def _gradient(y, x=1.0):
    y = list(y)
    n = len(y)
    x = [i * x for i in range(n)] if isinstance(x, (int, float)) else list(x)
    out = [(y[1] - y[0]) / (x[1] - x[0])]
    for i in range(1, n - 1):
        hs, hd = x[i] - x[i - 1], x[i + 1] - x[i]
        out.append((hs ** 2 * y[i + 1] + (hd ** 2 - hs ** 2) * y[i] - hd ** 2 * y[i - 1])
                   / (hs * hd * (hd + hs)))
    out.append((y[-1] - y[-2]) / (x[-1] - x[-2]))
    return ndarray(out)


def _polyfit(x, y, deg):
    if deg != 1:
        raise ValueError('The small numpy in this book fits straight lines only (deg=1).')
    x, y = list(x), list(y)
    mx, my = sum(x) / len(x), sum(y) / len(y)
    m = sum((a - mx) * (b - my) for a, b in zip(x, y)) / sum((a - mx) ** 2 for a in x)
    return ndarray([m, my - m * mx])


_red = lambda name: (lambda a: getattr(a if isinstance(a, ndarray) else ndarray(a), name)())
_linalg = _module('numpy.linalg', {'norm': lambda a: math.sqrt(sum(v * v for v in a))}, 'numpy')
_np = _module('numpy', {
    '__version__': 'book edition', '__path__': [], 'ndarray': ndarray, 'array': _array, 'linspace': _linspace,
    'arange': _arange, 'zeros': lambda n: ndarray([0.0] * n), 'ones': lambda n: ndarray([1.0] * n),
    'exp': _ufunc(math.exp), 'log': _ufunc(_safelog(math.log)), 'log10': _ufunc(_safelog(math.log10)),
    'sqrt': _ufunc(lambda a: math.sqrt(a) if a >= 0 else math.nan), 'sin': _ufunc(math.sin),
    'cos': _ufunc(math.cos), 'tan': _ufunc(math.tan), 'arccos': _ufunc(math.acos), 'degrees': _ufunc(math.degrees),
    'radians': _ufunc(math.radians), 'abs': _ufunc(abs), 'round': lambda a, n=0: a.round(n) if isinstance(a, ndarray) else round(a, n),
    'pi': math.pi, 'e': math.e, 'inf': math.inf, 'nan': math.nan,
    'argmax': _red('argmax'), 'argmin': _red('argmin'), 'sum': _red('sum'), 'mean': _red('mean'),
    'max': _red('max'), 'min': _red('min'), 'std': _red('std'), 'where': _where,
    'diff': lambda a: ndarray([q - p for p, q in zip(list(a)[:-1], list(a)[1:])]),
    'gradient': _gradient, 'polyfit': _polyfit, 'dot': lambda a, b: sum(p * q for p, q in zip(a, b)),
    'cross': lambda a, b: ndarray([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]),
    'linalg': _linalg}, 'numpy')


# ---------------------------------------------------------------- matplotlib.pyplot
_fig = None


def _new():
    return {'series': [], 'lines': [], 'texts': [], 'x': '', 'y': '', 't': '', 'legend': False,
            'grid': False, 'xlim': None, 'ylim': None, 'xticks': None}


def _cur():
    global _fig
    if _fig is None:
        _fig = _new()
    return _fig


def _num(v):
    v = float(v)
    return v if math.isfinite(v) else None


def _cats(xs, f):
    xs = list(xs)
    if xs and isinstance(xs[0], str):
        f['xticks'] = [list(range(len(xs))), xs]
        return list(range(len(xs)))
    return [_num(v) for v in xs]


def _seq(v):
    return list(v) if isinstance(v, (ndarray, list, tuple, range)) or hasattr(v, '__iter__') else [v]


def _plot(*args, label=None, color=None, linestyle=None, marker=None, linewidth=None, alpha=None,
          ls=None, lw=None, markersize=None):
    fmt = None
    if args and isinstance(args[-1], str):
        fmt, args = args[-1], args[:-1]
    if len(args) == 1:
        ys = _seq(args[0])
        xs = list(range(len(ys)))
    else:
        xs, ys = _seq(args[0]), _seq(args[1])
    if len(xs) != len(ys):
        raise ValueError('x and y must have same first dimension, but have shapes (%d,) and (%d,)'
                         % (len(xs), len(ys)))
    ls = linestyle or ls
    if fmt:
        for s in ('--', ':', '-.', '-'):
            if s in fmt:
                ls = ls or s
                fmt = fmt.replace(s, '')
                break
        else:
            ls = ls or 'none'
        for c in fmt:
            if c in 'os^.x+':
                marker = c
            else:
                color = c
        if ls == 'none' and not marker:
            ls = '-'
    f = _cur()
    f['series'].append({'k': 'line', 'x': _cats(xs, f), 'y': [_num(v) for v in ys], 'label': label, 'color': color,
                        'ls': ls or '-', 'marker': marker, 'lw': linewidth or lw, 'alpha': alpha})


def _scatter(x, y, s=None, color=None, c=None, label=None, alpha=None, marker=None):
    f = _cur()
    x, y = _seq(x), _seq(y)
    if len(x) != len(y):
        raise ValueError('x and y must be the same size')
    f['series'].append({'k': 'scatter', 'x': _cats(x, f), 'y': [_num(v) for v in y], 'label': label,
                        'color': color or (c if isinstance(c, str) else None), 's': s if isinstance(s, (int, float)) else None, 'alpha': alpha})


def _bar(x, height, width=0.8, color=None, label=None, alpha=None):
    f = _cur()
    x, h = _seq(x), _seq(height)
    if len(h) == 1:
        h = h * len(x)
    f['series'].append({'k': 'bar', 'x': _cats(x, f), 'y': [_num(v) for v in h], 'w': width, 'label': label,
                        'color': _seq(color) if isinstance(color, (list, tuple)) else color, 'alpha': alpha})


def _hist(data, bins=10, color=None, label=None, alpha=None, density=False, range=None):
    data = [float(v) for v in data]
    if isinstance(bins, int):
        lo, hi = range if range else (min(data), max(data))
        if lo == hi:
            lo, hi = lo - 0.5, hi + 0.5
        w = (hi - lo) / bins
        edges = [lo + i * w for i in _range(bins + 1)]
    else:
        edges = [float(b) for b in bins]
    counts = [0.0] * (len(edges) - 1)
    for v in data:
        if edges[0] <= v <= edges[-1]:
            for i in _range(len(counts)):
                if v < edges[i + 1] or i == len(counts) - 1:
                    counts[i] += 1
                    break
    if density:
        tot = sum(counts)
        counts = [c / tot / (edges[i + 1] - edges[i]) for i, c in enumerate(counts)]
    _cur()['series'].append({'k': 'hist', 'x': edges, 'y': counts, 'label': label, 'color': color, 'alpha': alpha})
    return ndarray(counts), ndarray(edges), None


_range = range


def _axline(axis):
    def g(v=0, color=None, linestyle='-', label=None, linewidth=None, alpha=None, ls=None, lw=None):
        _cur()['lines'].append({'a': axis, 'v': _num(v), 'color': color, 'ls': ls or linestyle, 'label': label})
    return g


def _set(key):
    def g(v, **k):
        _cur()[key] = str(v)
    return g


def _lim(key):
    def g(a, b=None):
        if b is None and isinstance(a, (tuple, list)):
            a, b = a
        _cur()[key] = [None if a is None else float(a), None if b is None else float(b)]
    return g


def _flag(key):
    def g(*a, **k):
        _cur()[key] = True
    return g


def _text(x, y, s, **k):
    _cur()['texts'].append([_num(x), _num(y), str(s)])


def _xticks(t, labels=None, **k):
    _cur()['xticks'] = [[float(v) for v in t], [str(v) for v in (labels or t)]]


def _show():
    global _fig
    if _fig is not None:
        _win.mlOut('fig', json.dumps(_fig))
    _fig = None


def _figure(*a, **k):
    if _fig is not None and (_fig['series'] or _fig['lines']):
        _show()
    _cur()


_plt = _module('matplotlib.pyplot', {
    'plot': _plot, 'scatter': _scatter, 'bar': _bar, 'hist': _hist, 'axhline': _axline('h'), 'axvline': _axline('v'),
    'xlabel': _set('x'), 'ylabel': _set('y'), 'title': _set('t'), 'legend': _flag('legend'), 'grid': _flag('grid'),
    'xlim': _lim('xlim'), 'ylim': _lim('ylim'), 'text': _text, 'xticks': _xticks, 'show': _show, 'figure': _figure,
    'tight_layout': lambda *a, **k: None}, 'matplotlib.pyplot')
_module('matplotlib', {'pyplot': _plt, '__path__': []}, 'matplotlib')


# ---------------------------------------------------------------- molview
def _show_molecule(atoms, bonds=None, label=True):
    atoms = [[str(a[0])] + [float(v) for v in (a[1] if len(a) == 2 else a[1:4])] for a in atoms]
    _win.mlOut('mol', json.dumps({'atoms': atoms, 'bonds': [list(b) for b in bonds] if bonds else None, 'label': bool(label)}))


_module('molview', {'show_molecule': _show_molecule}, 'molview')


# ---------------------------------------------------------------- labapp
_app = {}


def _make_app(title, sliders, run):
    spec = []
    for name, s in sliders.items():
        lo, hi, start = s[0], s[1], s[2]
        step = s[3] if len(s) > 3 else (1 if all(isinstance(v, int) for v in (lo, hi, start)) else (hi - lo) / 100)
        spec.append([name, lo, hi, start, step])
    _app[len(_app)] = run
    _win.mlOut('app', json.dumps({'title': title, 'sliders': spec, 'id': len(_app) - 1}))


_module('labapp', {'app': _make_app}, 'labapp')


# ---------------------------------------------------------------- running cells
HINTS = {
    'NameError': 'Python has not met that name yet. Check the spelling and capital letters, and that the line which creates it runs first.',
    'KeyError': 'The dictionary has no such key. Print the dictionary\'s keys, and remember that "Na" and "NA" are different.',
    'IndexError': 'You asked for a position past the end of the list. The first item is number 0, so a list of 5 ends at index 4.',
    'TypeError': 'Two kinds of value do not fit together, or a function got the wrong number of inputs. Use int() or float() to turn text into a number.',
    'ValueError': 'The type is right but the value is not, for example int("two").',
    'ZeroDivisionError': 'Something on the bottom of a division is 0. Print it just before this line.',
    'IndentationError': 'Check the spaces at the start of the line. Lines inside a for, if or def need four spaces.',
    'SyntaxError': 'Python could not read this line. Look for a missing colon, bracket or quote, here or on the line above.',
    'AttributeError': 'That object has no such part. Check the spelling after the dot.',
    'ModuleNotFoundError': 'That library is not in this page. Save the notebook and try it in Google Colab.',
    'AssertionError': '',
    'RecursionError': 'The function keeps calling itself. Check that it has a way to stop.',
}
_spaces = {}


def _report(e, name):
    line, tb = getattr(e, 'lineno', None), e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == name:
            line = tb.tb_lineno
        tb = tb.tb_next
    kind = type(e).__name__
    msg = getattr(e, 'msg', None) if isinstance(e, SyntaxError) else str(e)
    hint = '' if 'book' in str(msg) else HINTS.get(kind, '')
    _win.mlOut('error', json.dumps({'kind': kind, 'msg': str(msg), 'line': line, 'hint': hint}))


def _exec(src, space, quiet):
    global _fig
    _fig = None
    ns = _spaces.setdefault(space, {'__name__': '__main__'})
    try:
        exec(compile(src, 'cell', 'exec'), ns)
        if not quiet:
            _show()
        return True
    except BaseException as e:
        _show()
        _report(e, 'cell')
        return False


def _check(src, test, space):
    """Run a student's answer in a copy of the chapter's names, then test it."""
    global _fig
    _fig = None
    ns = dict(_spaces.get(space, {'__name__': '__main__'}))
    try:
        exec(compile(src, 'cell', 'exec'), ns)
        _show()
    except BaseException as e:
        _report(e, 'cell')
        return False
    _win.mlMute(True)
    ns['_source'] = src
    try:
        exec(compile(test, 'check', 'exec'), ns)
        _win.mlMute(False)
        return True
    except AssertionError as e:
        _win.mlMute(False)
        _win.mlOut('fail', str(e))
    except BaseException as e:
        _win.mlMute(False)
        if isinstance(e, NameError):
            _win.mlOut('fail', str(e)[0].upper() + str(e)[1:] + '. The check looks for that exact name.')
        else:
            _win.mlOut('fail', 'The check stopped with ' + type(e).__name__ + ': ' + str(e))
    return False


def _slide(values, app_id):
    global _fig
    _fig = None
    try:
        _app[app_id](**json.loads(values))
        _show()
    except BaseException as e:
        _report(e, 'cell')


def handle(kind, a, b, c):
    if kind == 'run':
        return _exec(a, b, c)
    if kind == 'check':
        return _check(a, b, c)
    if kind == 'slide':
        return _slide(a, b)
    if kind == 'reset':
        _spaces.pop(a, None)


_win.mlReady(handle)
