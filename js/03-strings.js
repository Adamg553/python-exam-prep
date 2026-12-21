/* ===== week 2, part b: strings (course string chapter, exam question 2) ===== */
DATA.units.push(
{id: `2.5`, week: 2, title: `מחרוזות: חיתוך ומתודות`,
one: `מחרוזת היא שורה של תווים ממוספרים מ-0, ויש לה הרבה פעולות מוכנות (<b>מתודות</b>). מחרוזת אי אפשר לשנות: כל מתודה <b>מחזירה מחרוזת חדשה</b>, ואם לא שמרת אותה, היא הלכה לאיבוד.`,
definition: `
<pre class='code'>s = 'python'
s[0], s[-1]        # 'p' 'n'
s[1:4]             # 'yth'      1, 2, 3 (the end is excluded)
s[:2], s[2:]       # 'py' 'thon'
s[:-1], s[-3:]     # 'pytho' 'hon'
s[::-1]            # 'nohtyp'   reversed
'th' in s          # True
s = s.upper()      # save the result!  'PYTHON'</pre>
<table class='ops'><thead><tr><th>מתודה</th><th>מה היא מחזירה</th></tr></thead><tbody>
<tr><td><code>upper() lower()</code></td><td>הכול גדולות / הכול קטנות</td></tr>
<tr><td><code>capitalize() title()</code></td><td>אות ראשונה גדולה / אות ראשונה של כל מילה</td></tr>
<tr><td><code>replace(a, b)</code></td><td>כל a מוחלף ב-b. עם <code>''</code> במקום b, זו מחיקה</td></tr>
<tr><td><code>find(x) rfind(x)</code></td><td>אינדקס המופע הראשון / האחרון, או <code>-1</code></td></tr>
<tr><td><code>find(x, i)</code></td><td>המופע הראשון החל מאינדקס i, או <code>-1</code></td></tr>
<tr><td><code>strip()</code></td><td>בלי רווחים בקצוות. רווחים באמצע נשארים</td></tr>
<tr><td><code>count(x)</code></td><td>כמה פעמים x מופיע (בלי חפיפות)</td></tr>
<tr><td><code>startswith(x) endswith(x)</code></td><td>True / False</td></tr>
<tr><td><code>isdigit() isalpha() isalnum()</code></td><td>האם <b>כל</b> התווים ספרות / אותיות / אחד מהם. על <code>''</code> תמיד False</td></tr>
<tr><td><code>isupper() islower() isspace()</code></td><td>האם האותיות גדולות / קטנות / הכול רווחים</td></tr>
</tbody></table>
<ul>
<li><b>למה אי אפשר לכתוב <code>s[0] = 'P'</code>?</b> כי מחרוזת לא משתנה. בונים חדשה: <code>'P' + s[1:]</code>.</li>
<li><b>חיתוך לא נותן שגיאה.</b> <code>'ab'[:10]</code> הוא <code>'ab'</code>. אבל גישה לתו אחד, <code>'ab'[10]</code>, כן נותנת IndexError.</li>
<li><b>שרשור מתודות:</b> כל מתודה מחזירה מחרוזת, ולכן אפשר לקרוא מיד לבאה: <code>s.lower().count('a')</code>. קוראים משמאל לימין.</li>
<li><b>"בלי הבדל בין גדולות לקטנות":</b> ממירים את שני הצדדים ל-<code>lower()</code> ואז משווים.</li>
</ul>`,
visual: `<svg viewBox='0 0 640 164' class='viz' role='img' aria-label='חיתוך המחרוזת python בין קו 1 לקו 4'><g direction='ltr'><text x='110' y='24' text-anchor='middle' class='mono' style='font-size:14px'>0</text><text x='180' y='24' text-anchor='middle' class='mono' style='font-size:14px'>1</text><text x='250' y='24' text-anchor='middle' class='mono' style='font-size:14px'>2</text><text x='320' y='24' text-anchor='middle' class='mono' style='font-size:14px'>3</text><text x='390' y='24' text-anchor='middle' class='mono' style='font-size:14px'>4</text><text x='460' y='24' text-anchor='middle' class='mono' style='font-size:14px'>5</text><text x='530' y='24' text-anchor='middle' class='mono' style='font-size:14px'>6</text><text x='145' y='118' text-anchor='middle' class='mono' style='font-size:13px'>-6</text><text x='215' y='118' text-anchor='middle' class='mono' style='font-size:13px'>-5</text><text x='285' y='118' text-anchor='middle' class='mono' style='font-size:13px'>-4</text><text x='355' y='118' text-anchor='middle' class='mono' style='font-size:13px'>-3</text><text x='425' y='118' text-anchor='middle' class='mono' style='font-size:13px'>-2</text><text x='495' y='118' text-anchor='middle' class='mono' style='font-size:13px'>-1</text><text x='50' y='118' text-anchor='middle' class='mono' style='font-size:13px'>s[-k]</text><rect x='114' y='38' width='62' height='56' rx='6' class='b2'/><text x='145' y='71' text-anchor='middle' class='mono' style='font-size:24px'>p</text><rect x='184' y='38' width='62' height='56' rx='6' class='b3'/><text x='215' y='71' text-anchor='middle' class='mono' style='font-size:24px'>y</text><rect x='254' y='38' width='62' height='56' rx='6' class='b3'/><text x='285' y='71' text-anchor='middle' class='mono' style='font-size:24px'>t</text><rect x='324' y='38' width='62' height='56' rx='6' class='b3'/><text x='355' y='71' text-anchor='middle' class='mono' style='font-size:24px'>h</text><rect x='394' y='38' width='62' height='56' rx='6' class='b2'/><text x='425' y='71' text-anchor='middle' class='mono' style='font-size:24px'>o</text><rect x='464' y='38' width='62' height='56' rx='6' class='b2'/><text x='495' y='71' text-anchor='middle' class='mono' style='font-size:24px'>n</text><g stroke='var(--bad)' stroke-width='2' stroke-dasharray='5 4'><line x1='180' y1='30' x2='180' y2='102'/><line x1='390' y1='30' x2='390' y2='102'/></g><text x='320' y='150' text-anchor='middle' class='mono' style='font-size:14px'>s[1:4] → 'yth'      s[:1] → 'p'      s[4:] → 'on'</text></g></svg>
<p>חשוב על האינדקסים כקווים <b>בין</b> התווים: <code>s[1:4]</code> חותך בקו 1 ובקו 4 ומחזיר את מה שביניהם. לכן האורך הוא 4 פחות 1, ולכן <code>s[:k]</code> ו-<code>s[k:]</code> תמיד משלימים זה את זה בלי לאבד תו.</p>`,
steps: [
`<b>חפש מתודה מוכנה</b> לפני שכותבים לולאה. בשאלה 2 פתרון ידני מקבל רק חלק מהנקודות.`,
`<b>צריך חלק מהמחרוזת?</b> מצא את הגבולות (מספר קבוע, או <code>find</code>) וחתוך.`,
`<b>בדוק <code>-1</code>:</b> אחרי כל <code>find</code> שואלים מה קורה כשלא נמצא, לפני שמשתמשים במספר.`,
`<b>צריך לעבור תו-תו?</b> <code>for ch in s</code>, ובנייה של <code>result</code> כמו ב-1.3.`,
`<b>בדוק:</b> מחרוזת ריקה, תו אחד, אותיות גדולות, ורווחים בקצוות.`],
example: `
<p class='ex-q'>פונקציה שמקבלת שם קובץ ומחזירה אותו באותיות קטנות, עם סיומת txt במקום הסיומת שלו. אם אין נקודה, מוסיפים סיומת.</p>
<pre class='code'>def to_txt(name):
    dot = name.rfind('.')         # the LAST dot
    if dot != -1:
        name = name[:dot]         # cut the old ending
    return name.lower() + '.txt'

print(to_txt('My.Notes.PDF'))     # my.notes.txt
print(to_txt('README'))           # readme.txt</pre>
<p>למה <code>rfind</code> ולא <code>find</code>? כי בשם יכולות להיות כמה נקודות, והסיומת מתחילה באחרונה. ולמה חייבים את ה-if? בלי נקודה <code>dot</code> הוא <code>-1</code>, ו-<code>name[:-1]</code> היה מוחק בשקט את האות האחרונה.</p>`,
mistake: `
<p><b>לקרוא למתודה ולא לשמור:</b></p>
<pre class='code'>s = 'abc'
s.upper()          # the new string is lost
print(s)           # abc
s = s.upper()      # kept</pre>
<p><b>לשכוח את הסוגריים:</b> <code>if s.isdigit:</code> תמיד אמת, כי זו הפונקציה עצמה ולא התוצאה שלה. צריך <code>s.isdigit()</code>.</p>
<p><b><code>find</code> כתנאי:</b> <code>if s.find('a'):</code> שגוי פעמיים. מופע בהתחלה נותן 0, שנחשב False, ו"לא נמצא" נותן <code>-1</code>, שנחשב True. כותבים <code>if 'a' in s</code>.</p>`,
patterns: `
<ul>
<li><b>מחרוזות בכל אחד מ-6 המבחנים.</b> מ-2025 זו שאלה 2, 15 נקודות, וכתוב בה שצריך להשתמש בפונקציות המובנות.</li>
<li><b>בדיקת סיומת וחיתוך שלה</b> (2025 X): <code>endswith</code> ואז <code>w[:-k]</code>.</li>
<li><b>לחתוך מתו מסוים והלאה</b> (הסרת הערות, 2025 Y): <code>find</code>, בדיקה של <code>-1</code>, וחיתוך.</li>
<li><b>הדף שלך למבחן:</b> טבלת המתודות נמצאת גם בדף הנוסחאות. תתרגל למצוא אותה שם מהר.</li>
</ul>`,
exercises: [
{id: `2.5.7`, label: `חימום 1`, warm: true, level: 1, fn: true, exact: true, title: `שלושת הראשונים`, statement: `<code>first_three(s)</code> מחזירה את 3 התווים הראשונים של s. אם יש פחות, מחזירה את כולם.`,
io: `first_three('football')  →  'foo'`, starter: `def first_three(s):
    pass
`,
tests: [{c: `first_three('football')`, out: `'foo'`}, {c: `first_three('python')`, out: `'pyt'`}, {c: `first_three('ab')`, out: `'ab'`}, {c: `first_three('')`, out: `''`}],
hints: [`בדף הנוסחאות: צד 2, "חיתוך (הסוף לא נכלל)". איזו שורה שם לוקחת מההתחלה?`, `הסוף לא נכלל, לכן כדי לקבל את התווים 0, 1, 2 עוצרים ב-3.`],
solution: `def first_three(s):
    return s[:3]
`},
{id: `2.5.8`, label: `חימום 2`, warm: true, level: 1, fn: true, exact: true, title: `בלי הקצוות`, statement: `<code>inner(s)</code> מחזירה את s בלי התו הראשון ובלי התו האחרון. ב-s יש לפחות 2 תווים.`,
io: `inner('(Dana)')  →  'Dana'`, starter: `def inner(s):
    pass
`,
tests: [{c: `inner('(Dana)')`, out: `'Dana'`}, {c: `inner('football')`, out: `'ootbal'`}, {c: `inner('ab')`, out: `''`}, {c: `inner('[7]')`, out: `'7'`}],
hints: [`מאיזה אינדקס מתחילים כדי לדלג על התו הראשון?`, `אינדקס שלילי סופר מהסוף. <code>-1</code> הוא התו האחרון, והסוף לא נכלל בחיתוך.`],
solution: `def inner(s):
    return s[1:-1]
`},
{id: `2.5.9`, label: `חימום 3`, warm: true, level: 1, fn: true, exact: true, title: `ההתחלה עוברת לסוף`, statement: `<code>move_start(s, k)</code> מעבירה את k התווים הראשונים של s לסוף. k בין 0 לאורך של s.`,
io: `move_start('football', 4)  →  'ballfoot'`, starter: `def move_start(s, k):
    pass
`,
tests: [{c: `move_start('football', 4)`, out: `'ballfoot'`}, {c: `move_start('python', 1)`, out: `'ythonp'`}, {c: `move_start('abc', 0)`, out: `'abc'`}, {c: `move_start('abc', 3)`, out: `'abc'`}],
hints: [`חותכים את s לשני חלקים באותו מקום: עד k, ומ-k והלאה.`, `מחברים מחרוזות עם <code>+</code>. איזה חלק בא עכשיו ראשון?`],
solution: `def move_start(s, k):
    return s[k:] + s[:k]
`},
{id: `2.5.10`, label: `חימום 4`, warm: true, level: 1, fn: true, title: `בדיוק k ספרות`, statement: `<code>is_digits(s, k)</code> מחזירה <code>True</code> אם s בנויה מ-k תווים בדיוק וכולם ספרות, אחרת <code>False</code>. k הוא לפחות 1. אפשר בלי לולאה.`,
io: `is_digits('123', 3)  →  True
is_digits('12a', 3)  →  False`, starter: `def is_digits(s, k):
    pass
`,
tests: [{c: `is_digits('123', 3)`, out: `True`}, {c: `is_digits('12a', 3)`, out: `False`}, {c: `is_digits('1234', 3)`, out: `False`}, {c: `is_digits('', 3)`, out: `False`}, {c: `is_digits('7', 1)`, out: `True`}],
hints: [`בדף הנוסחאות: צד 2, טבלת המתודות. איזו מתודה בודקת את <b>כל</b> התווים בבת אחת?`, `שני תנאים שחייבים להתקיים יחד: האורך, והספרות. מחברים אותם עם <code>and</code>.`],
solution: `def is_digits(s, k):
    return len(s) == k and s.isdigit()
`},
{id: `2.5.11`, label: `חימום 5`, warm: true, level: 1, fn: true, exact: true, title: `מה שלפני הסימן`, statement: `<code>before(s, x)</code> מחזירה את הטקסט שלפני המופע הראשון של x. אם x לא נמצא, מחזירה את s כמו שהיא.`,
io: `before('dana@mail', '@')  →  'dana'
before('dana', '@')       →  'dana'`, starter: `def before(s, x):
    pass
`,
tests: [{c: `before('dana@mail', '@')`, out: `'dana'`}, {c: `before('dana', '@')`, out: `'dana'`}, {c: `before('a-b-c', '-')`, out: `'a'`}, {c: `before('@mail', '@')`, out: `''`}],
hints: [`בדף הנוסחאות: <code>s.find(x)</code> מחזירה אינדקס, או <code>-1</code>. שומרים את התוצאה במשתנה.`, `קודם <code>if</code> על <code>-1</code>. רק אחריו חותכים מההתחלה עד האינדקס שנמצא.`],
solution: `def before(s, x):
    pos = s.find(x)
    if pos == -1:
        return s
    return s[:pos]
`},
{id: `2.5.12`, label: `חימום 6`, warm: true, level: 1, fn: true, exact: true, title: `מה שאחרי התו`, statement: `<code>after(s, x)</code> מחזירה את הטקסט שאחרי המופע הראשון של x, בלי x עצמו. x הוא <b>תו אחד</b>. אם הוא לא נמצא, מחזירה <code>''</code>.`,
io: `after('dana@mail', '@')  →  'mail'
after('dana', '@')       →  ''`, starter: `def after(s, x):
    pass
`,
tests: [{c: `after('dana@mail', '@')`, out: `'mail'`}, {c: `after('dana', '@')`, out: `''`}, {c: `after('a-b-c', '-')`, out: `'b-c'`}, {c: `after('mail@', '@')`, out: `''`}],
hints: [`כמו בתרגיל הקודם: <code>find</code>, בדיקה של <code>-1</code>, ואז חיתוך עד הסוף.`, `<code>find</code> נותנת את המקום של x עצמו. הטקסט שאתה רוצה מתחיל תו אחד אחריו.`],
solution: `def after(s, x):
    pos = s.find(x)
    if pos == -1:
        return ''
    return s[pos + 1:]
`},
{id: `2.5.13`, label: `חימום 7`, warm: true, level: 1, fn: true, exact: true, title: `מה שאחרי המילה`, statement: `<code>after_word(s, x)</code> כמו הקודם, אבל x היא מחרוזת לא ריקה <b>בכל אורך</b>.`,
io: `after_word('price: 50', ': ')  →  '50'`, starter: `def after_word(s, x):
    pass
`,
tests: [{c: `after_word('price: 50', ': ')`, out: `'50'`}, {c: `after_word('id=77', 'id=')`, out: `'77'`}, {c: `after_word('a-b', '-')`, out: `'b'`}, {c: `after_word('hello', 'xyz')`, out: `''`}],
hints: [`צייר את האינדקסים מעל <code>id=77</code>. איפה <code>id=</code> מתחיל, ואיפה מתחיל ה-77?`, `אחרי תו אחד הוספת 1. כמה מוסיפים אחרי x באורך כלשהו?`],
solution: `def after_word(s, x):
    pos = s.find(x)
    if pos == -1:
        return ''
    return s[pos + len(x):]
`},
{id: `2.5.14`, label: `חימום 8`, warm: true, level: 1, fn: true, title: `המופע השני`, statement: `<code>second_pos(s, x)</code> מחזירה את האינדקס של המופע <b>השני</b> של x ב-s, או <code>-1</code> אם אין כזה.`,
io: `second_pos('banana', 'a')  →  3
second_pos('hello', 'h')   →  -1`, starter: `def second_pos(s, x):
    pass
`,
tests: [{c: `second_pos('banana', 'a')`, out: `3`}, {c: `second_pos('hello', 'h')`, out: `-1`}, {c: `second_pos('hello', 'z')`, out: `-1`}, {c: `second_pos('a-b-c', '-')`, out: `3`}, {c: `second_pos('aab', 'a')`, out: `1`}],
hints: [`בדף הנוסחאות: <code>s.find(x, i)</code> מחפשת רק מאינדקס i והלאה.`, `מוצאים את הראשון, ואז מחפשים שוב החל מהתו <b>שאחריו</b>. אם הראשון לא נמצא, אין טעם לחפש שוב.`],
solution: `def second_pos(s, x):
    first = s.find(x)
    if first == -1:
        return -1
    return s.find(x, first + 1)
`},
{id: `2.5.15`, label: `חימום 9`, warm: true, level: 1, fn: true, exact: true, title: `שם נקי`, statement: `<code>clean_name(s)</code> מחזירה את השם בלי רווחים בקצוות, כשכל מילה מתחילה באות גדולה והשאר קטנות.`,
io: `clean_name('  dana LEVI ')  →  'Dana Levi'`, starter: `def clean_name(s):
    pass
`,
tests: [{c: `clean_name('  dana LEVI ')`, out: `'Dana Levi'`}, {c: `clean_name('AVI')`, out: `'Avi'`}, {c: `clean_name('   ')`, out: `''`}],
hints: [`בדף הנוסחאות: איזו מתודה חותכת רווחים בקצוות, ואיזו נותנת <code>Hello World</code>?`, `כל מתודה מחזירה מחרוזת חדשה, ולכן אפשר לשרשר: <code>s.one().two()</code>.`],
solution: `def clean_name(s):
    return s.strip().title()
`},
{id: `2.5.1`, level: 1, fn: true, exact: true, title: `החלפת קצוות`, statement: `<code>swap_ends(s)</code> מחזירה את s כשהתו הראשון והאחרון מוחלפים ביניהם. מחרוזת באורך 0 או 1 מוחזרת כמו שהיא.`,
io: `swap_ends('python')  →  'nythop'
swap_ends('a')       →  'a'`, starter: `def swap_ends(s):
    pass
`,
tests: [{c: `swap_ends('python')`, out: `'nythop'`}, {c: `swap_ends('a')`, out: `'a'`}, {c: `swap_ends('')`, out: `''`}, {c: `swap_ends('ab')`, out: `'ba'`}],
hints: [`מחברים שלושה חלקים: האחרון, האמצע, הראשון.`, `האמצע הוא <code>s[1:-1]</code>. ב-<code>'a'</code> הנוסחה הייתה נותנת <code>'aa'</code>, ולכן מטפלים במחרוזת קצרה קודם.`],
solution: `def swap_ends(s):
    if len(s) < 2:
        return s
    return s[-1] + s[1:-1] + s[0]
`},
{id: `2.5.2`, level: 1, fn: true, title: `כמה תנועות`, statement: `<code>count_vowels(s)</code> מחזירה כמה תווים ב-s הם אחת מהאותיות a, e, i, o, u, בלי הבדל בין גדולות לקטנות.`,
io: `count_vowels('Apple Tree')  →  4`, starter: `def count_vowels(s):
    pass
`,
tests: [{c: `count_vowels('Apple Tree')`, out: `4`}, {c: `count_vowels('')`, out: `0`}, {c: `count_vowels('rhythm')`, out: `0`}, {c: `count_vowels('AEIOU')`, out: `5`}],
hints: [`קודם <code>s = s.lower()</code>, ואז מספיק לבדוק חמש אותיות קטנות.`, `<code>if ch in 'aeiou'</code>, או חיבור של <code>s.count(v)</code> לכל תנועה v.`],
solution: `def count_vowels(s):
    count = 0
    for ch in s.lower():
        if ch in 'aeiou':
            count += 1
    return count
`},
{id: `2.5.3`, level: 2, fn: true, exact: true, title: `מסתירים מספר`, statement: `<code>mask(s)</code> מחזירה את s כשכל התווים חוץ מ-4 האחרונים מוחלפים ב-<code>*</code>. אם יש 4 תווים או פחות, לא משתנה כלום. בלי לולאה.`,
io: `mask('0521234567')  →  '******4567'`, starter: `def mask(s):
    pass
`,
tests: [{c: `mask('0521234567')`, out: `'******4567'`}, {c: `mask('12345')`, out: `'*2345'`}, {c: `mask('1234')`, out: `'1234'`}, {c: `mask('12')`, out: `'12'`}],
hints: [`כמה כוכביות צריך? <code>len(s) - 4</code>. וכפל מחרוזת במספר אתה מכיר מ-1.4.`, `<code>'*' * k</code> עם k שלילי או 0 נותן <code>''</code>, ו-<code>'12'[-4:]</code> נותן <code>'12'</code>. לכן לא צריך אפילו if.`],
solution: `def mask(s):
    return '*' * (len(s) - 4) + s[-4:]
`},
{id: `2.5.4`, level: 2, fn: true, title: `קוד תקין`, statement: `קוד מוצר תקין הוא בן 5 תווים בדיוק: שתי אותיות <b>גדולות</b> ואחריהן שלוש ספרות. <code>is_valid_code(s)</code> מחזירה <code>True</code> או <code>False</code>. בלי לולאה.`,
io: `is_valid_code('AB123')  →  True
is_valid_code('Ab123')  →  False`, starter: `def is_valid_code(s):
    pass
`,
tests: [{c: `is_valid_code('AB123')`, out: `True`}, {c: `is_valid_code('Ab123')`, out: `False`}, {c: `is_valid_code('AB1234')`, out: `False`}, {c: `is_valid_code('A1123')`, out: `False`}, {c: `is_valid_code('AB12x')`, out: `False`}, {c: `is_valid_code('')`, out: `False`}],
hints: [`מפרקים: <code>s[:2]</code> ו-<code>s[2:]</code>, ובודקים כל חלק עם מתודת is.`, `<code>'A1'.isupper()</code> הוא True! היא בודקת רק את האותיות. לכן צריך גם <code>isalpha()</code>.`],
solution: `def is_valid_code(s):
    return len(s) == 5 and s[:2].isalpha() and s[:2].isupper() and s[2:].isdigit()
`},
{id: `2.5.5`, level: 2, fn: true, title: `משפט פלינדרום`, statement: `<code>is_pal_text(s)</code> מחזירה <code>True</code> אם s נקראת אותו דבר משני הכיוונים, כשמתעלמים מכל מה שאינו אות או ספרה ומההבדל בין גדולות לקטנות.`,
io: `is_pal_text('Never odd, or even!')  →  True
is_pal_text('python')               →  False`, starter: `def is_pal_text(s):
    pass
`,
tests: [{c: `is_pal_text('Never odd, or even!')`, out: `True`}, {c: `is_pal_text('python')`, out: `False`}, {c: `is_pal_text('')`, out: `True`}, {c: `is_pal_text('12-21')`, out: `True`}, {c: `is_pal_text('Ab')`, out: `False`}],
hints: [`שני שלבים: קודם בונים מחרוזת נקייה, ורק אז בודקים.`, `בניקוי: <code>if ch.isalnum(): clean += ch.lower()</code>.`, `והבדיקה: <code>clean == clean[::-1]</code>.`],
solution: `def is_pal_text(s):
    clean = ''
    for ch in s:
        if ch.isalnum():
            clean += ch.lower()
    return clean == clean[::-1]
`},
{id: `2.5.6`, level: 3, exam: true, fn: true, exact: true, title: `מה שבין הסימנים`, statement: `<code>between(s, a, b)</code> מחזירה את הטקסט שבין המופע הראשון של a לבין המופע הראשון של b <b>שבא אחריו</b>, בלי רווחים בקצוות. a ו-b הן מחרוזות לא ריקות באורך כלשהו. אם אחת מהן חסרה, מחזירה <code>''</code>. השתמשו בפונקציות המובנות.`,
io: `between('price: [ 45 ] nis', '[', ']')      →  '45'
between('x] then [ok]', '[', ']')           →  'ok'
between('<b>hi</b>', '<b>', '</b>')         →  'hi'`, starter: `def between(s, a, b):
    pass
`,
tests: [{c: `between('price: [ 45 ] nis', '[', ']')`, out: `'45'`}, {c: `between('x] then [ok]', '[', ']')`, out: `'ok'`}, {c: `between('<b>hi</b>', '<b>', '</b>')`, out: `'hi'`}, {c: `between('no marks', '[', ']')`, out: `''`}, {c: `between('only [ open', '[', ']')`, out: `''`}, {c: `between('say *yes* now', '*', '*')`, out: `'yes'`}, {c: `between('[]', '[', ']')`, out: `''`}],
hints: [`מוצאים את a עם <code>find</code>. הטקסט מתחיל לא במיקום של a, אלא <code>len(a)</code> תווים אחריו.`, `<code>s.find(b, start)</code> מחפש רק החל מ-start. כך מדלגים על b שהופיע לפני a.`, `בודקים <code>-1</code> אחרי <b>כל</b> חיפוש. ובסוף <code>strip()</code> לרווחים בקצוות.`],
solution: `def between(s, a, b):
    pos = s.find(a)
    if pos == -1:
        return ''
    start = pos + len(a)
    end = s.find(b, start)
    if end == -1:
        return ''
    return s[start:end].strip()
`}],
quiz: [
{q: `מה יודפס?`, code: `s = 'hello'
s.upper()
s.replace('l', 'L')
print(s)`, options: [`HELLO`, `heLLo`, `hello`, `HELLo`], answer: 2, explain: `שתי המתודות החזירו מחרוזות חדשות, ואף אחת לא נשמרה. s לא השתנתה.`},
{q: `מה יודפס?`, code: `s = 'abcdef'
print(s[1:3] + s[-2:])`, options: [`bcef`, `bcdef`, `abef`, `bcde`], answer: 0, explain: `<code>s[1:3]</code> הוא התווים 1 ו-2, <code>'bc'</code>. <code>s[-2:]</code> הוא שני האחרונים, <code>'ef'</code>.`},
{q: `מה יודפס?`, code: `s = 'banana'
print(s.find('an'), s.rfind('an'), s.find('x'))`, options: [`1 3 -1`, `1 3 None`, `2 4 -1`, `1 1 -1`], answer: 0, explain: `<code>'an'</code> מתחיל באינדקס 1 ובאינדקס 3. כשלא נמצא, find מחזירה <code>-1</code> ולא קורסת.`},
{q: `מה יודפס?`, code: `print('12a'.isdigit(), ''.isdigit(), '-5'.isdigit())`, options: [`False True True`, `False False False`, `True False True`, `False False True`], answer: 1, explain: `isdigit דורשת שכל התווים יהיו ספרות ושיהיה לפחות אחד. המינוס אינו ספרה, ולכן גם <code>'-5'</code> נותן False.`},
{q: `מה יודפס?`, code: `s = 'apple'
if s.find('a'):
    print('yes')
else:
    print('no')`, options: [`yes`, `no`, `שגיאה`, `0`], answer: 1, explain: `<code>'a'</code> נמצא באינדקס 0, ו-0 נחשב False. לכן בודקים עם <code>in</code>, או משווים ל-<code>-1</code>.`}]},

{id: `2.6`, week: 2, title: `מילים ושורות: split, strip, join`,
one: `כמעט כל שאלת טקסט היא אותו מסלול: <b>מפרקים</b> לרשימה עם <code>split</code>, <b>מטפלים</b> בכל חלק לבד, ו<b>מחברים</b> בחזרה עם <code>join</code>.`,
definition: `
<pre class='code'>'a  b c '.split()          # ['a', 'b', 'c']      any spaces, no ''
'a,b,,c'.split(',')        # ['a', 'b', '', 'c']  exact separator
'one\\ntwo'.split('\\n')     # ['one', 'two']       lines

'  hi! '.strip()           # 'hi!'     both ends only
'hi!?'.strip('!?.,')       # 'hi'      these characters, at the ends

' '.join(['a', 'b'])       # 'a b'     the separator calls join
', '.join(['x'])           # 'x'       no extra separator</pre>
<ul>
<li><b><code>split()</code> בלי כלום בסוגריים</b> חותכת לפי כל כמות של רווחים ומתעלמת מהקצוות. <b><code>split(' ')</code></b> חותכת בכל רווח בודד, ולכן רווח כפול יוצר <code>''</code> באמצע הרשימה. למילים כמעט תמיד רוצים את הראשונה.</li>
<li><b>התוצאה היא רשימה של מחרוזות</b> (3.1), גם אם הן נראות כמו מספרים. <code>'3 4'.split()</code> נותן <code>['3', '4']</code>, וכדי לחשב צריך <code>int</code>.</li>
<li><b><code>strip</code> נוגעת רק בקצוות.</b> להסרה מהאמצע משתמשים ב-<code>replace</code>. יש גם <code>lstrip</code> ו-<code>rstrip</code> לצד אחד.</li>
<li><b><code>join</code> נקראת על המפריד</b>, והרשימה בסוגריים. כל האיברים חייבים להיות מחרוזות: למספרים עושים קודם <code>str(x)</code>.</li>
<li><b>למה join ולא <code>+=</code>?</b> היא שמה מפריד רק <b>בין</b> האיברים, ולכן אין פסיק מיותר בסוף (הבעיה של 1.3).</li>
</ul>`,
visual: `<svg viewBox='0 0 640 270' class='viz' role='img' aria-label='פירוק משפט למילים, טיפול בכל מילה וחיבור בחזרה'><g direction='ltr'><text x='320' y='32' text-anchor='middle' class='mono' style='font-size:16px'>'Hello,  my   FRIEND!'</text><rect x='45' y='84' width='130' height='38' rx='6' class='b2'/><text x='110' y='108' text-anchor='middle' class='mono' style='font-size:14px'>'Hello,'</text><rect x='45' y='166' width='130' height='38' rx='6' class='b1'/><text x='110' y='190' text-anchor='middle' class='mono' style='font-size:14px'>'hello'</text><rect x='255' y='84' width='130' height='38' rx='6' class='b2'/><text x='320' y='108' text-anchor='middle' class='mono' style='font-size:14px'>'my'</text><rect x='255' y='166' width='130' height='38' rx='6' class='b1'/><text x='320' y='190' text-anchor='middle' class='mono' style='font-size:14px'>'my'</text><rect x='465' y='84' width='130' height='38' rx='6' class='b2'/><text x='530' y='108' text-anchor='middle' class='mono' style='font-size:14px'>'FRIEND!'</text><rect x='465' y='166' width='130' height='38' rx='6' class='b1'/><text x='530' y='190' text-anchor='middle' class='mono' style='font-size:14px'>'friend'</text><defs><marker id='arw26' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='var(--emd)'/></marker></defs><g fill='none' stroke='var(--emd)' stroke-width='2'><path d='M320,42 V78' marker-end='url(#arw26)'/><path d='M290,42 L130,78' marker-end='url(#arw26)'/><path d='M350,42 L510,78' marker-end='url(#arw26)'/><path d='M110,124 V160' marker-end='url(#arw26)'/><path d='M320,124 V160' marker-end='url(#arw26)'/><path d='M530,124 V160' marker-end='url(#arw26)'/><path d='M110,206 L290,236' marker-end='url(#arw26)'/><path d='M320,206 V236' marker-end='url(#arw26)'/><path d='M530,206 L350,236' marker-end='url(#arw26)'/></g><text x='615' y='66' text-anchor='end' class='mono' style='font-size:13px'>split()</text><text x='335' y='148' text-anchor='start' class='mono' style='font-size:13px'>strip(',!').lower()</text><text x='615' y='230' text-anchor='end' class='mono' style='font-size:13px'>' '.join()</text><text x='320' y='258' text-anchor='middle' class='mono' style='font-size:16px'>'hello my friend'</text></g></svg>
<p>המחרוזת מתפרקת לרשימה, כל מילה עוברת את אותו טיפול, והרשימה החדשה מתחברת בחזרה. כל הקושי של השאלה נמצא בשלב האמצעי, והוא תמיד עוסק ב<b>מילה אחת</b>.</p>`,
steps: [
`<b>לפי מה מפרקים?</b> מילים → <code>split()</code>. שורות → פיצול לפי מעבר שורה. אחר → לפי התו שבשאלה.`,
`<b>פתח רשימת תוצאה:</b> <code>result = []</code>, ולולאה על החלקים.`,
`<b>טפל בחלק אחד:</b> ניקוי עם <code>strip</code>, תנאי, שינוי. אם זה ארוך, כתוב פונקציית עזר למילה אחת.`,
`<b>מה מחזירים?</b> רשימה → <code>return result</code>. משפט → <code>return ' '.join(result)</code>.`,
`<b>בדוק:</b> מחרוזת ריקה (<code>''.split()</code> הוא <code>[]</code>), רווחים כפולים, ומילה אחת.`],
example: `
<p class='ex-q'>פונקציה שמקבלת משפט ומחזירה אותו כשכל מילה בת 5 אותיות ומעלה הפוכה, ועם רווח אחד בין המילים.</p>
<pre class='code'>def flip_long(text):
    result = []
    for w in text.split():
        if len(w) &gt;= 5:
            w = w[::-1]
        result.append(w)          # outside the if: every word enters
    return ' '.join(result)

print(flip_long('we  love python code'))   # we love nohtyp code
print(flip_long(''))                       # (empty line)</pre>
<p>הרווח הכפול נעלם מעצמו, כי <code>split()</code> בלעה אותו ו-<code>join</code> שמה אחד. ה-<code>append</code> מחוץ ל-if: גם מילים שלא השתנו צריכות להיכנס. טעות בהזחה כאן מוחקת את כל המילים הקצרות.</p>`,
mistake: `
<p><b>להפוך את הסדר ב-join:</b> <code>words.join(' ')</code> נותן AttributeError, כי לרשימה אין join. המפריד בא ראשון: <code>' '.join(words)</code>.</p>
<p><b>join על מספרים:</b></p>
<pre class='code'>', '.join([1, 2])          # TypeError: the items must be strings
', '.join(['1', '2'])      # '1, 2'</pre>
<p><b><code>split(' ')</code> עם רווחים כפולים:</b> <code>'a  b'.split(' ')</code> הוא <code>['a', '', 'b']</code>. אחר כך <code>w[0]</code> על המחרוזת הריקה קורס.</p>`,
patterns: `
<ul>
<li><b>מילה-מילה:</b> נרמול אותיות ורווחים (2024 Y), הסרת סיומות (2025 X). המסלול split, טיפול, join.</li>
<li><b>שורה-שורה:</b> עיבוד טקסט עם הזחות והערות (2025 Y). אותו מסלול, רק שהמפריד הוא מעבר שורה.</li>
<li><b>שים לב מה מחזירים:</b> ב-2025 X ביקשו <b>רשימה</b>, וב-2024 Y <b>מחרוזת</b>. join מיותר או חסר עולה בנקודות.</li>
</ul>`,
exercises: [
{id: `2.6.1`, level: 1, fn: true, exact: true, title: `ראשי תיבות`, statement: `<code>acronym(text)</code> מחזירה מחרוזת מהאות הראשונה של כל מילה, באותיות גדולות.`,
io: `acronym('world health  organization')  →  'WHO'`, starter: `def acronym(text):
    pass
`,
tests: [{c: `acronym('world health  organization')`, out: `'WHO'`}, {c: `acronym('python')`, out: `'P'`}, {c: `acronym('')`, out: `''`}, {c: `acronym('  as soon as possible ')`, out: `'ASAP'`}],
hints: [`<code>for w in text.split()</code>, והאות הראשונה היא <code>w[0]</code>.`, `אם קיבלת IndexError, השתמשת ב-<code>split(' ')</code> ויש ברשימה מילה ריקה.`],
solution: `def acronym(text):
    result = ''
    for w in text.split():
        result += w[0].upper()
    return result
`},
{id: `2.6.2`, level: 1, fn: true, exact: true, title: `היפוך סדר המילים`, statement: `<code>reverse_words(text)</code> מחזירה את המילים בסדר הפוך, עם רווח אחד ביניהן. המילים עצמן לא משתנות.`,
io: `reverse_words('one two  three')  →  'three two one'`, starter: `def reverse_words(text):
    pass
`,
tests: [{c: `reverse_words('one two  three')`, out: `'three two one'`}, {c: `reverse_words('solo')`, out: `'solo'`}, {c: `reverse_words('')`, out: `''`}, {c: `reverse_words(' a b ')`, out: `'b a'`}],
hints: [`אחרי <code>split()</code> יש לך רשימה, וחיתוך <code>[::-1]</code> עובד גם על רשימה.`],
solution: `def reverse_words(text):
    words = text.split()
    return ' '.join(words[::-1])
`},
{id: `2.6.3`, level: 2, fn: true, title: `כמה פעמים המילה מופיעה`, statement: `<code>count_word(text, word)</code> מחזירה כמה פעמים word מופיעה ב-text כ<b>מילה שלמה</b>, בלי הבדל בין גדולות לקטנות, ובהתעלם מהסימנים <code>.,!?</code> בקצות המילים.`,
io: `count_word('The cat saw the caterpillar. THE end!', 'the')  →  3
count_word('Cat, cat? category', 'cat')                     →  2`, starter: `def count_word(text, word):
    pass
`,
tests: [{c: `count_word('The cat saw the caterpillar. THE end!', 'the')`, out: `3`}, {c: `count_word('Cat, cat? category', 'cat')`, out: `2`}, {c: `count_word('', 'a')`, out: `0`}, {c: `count_word('end... The End!', 'END')`, out: `2`}],
hints: [`<code>text.count(word)</code> לא מתאים: הוא סופר גם את cat שבתוך category.`, `לכל מילה: <code>w.strip('.,!?').lower()</code>, והשוואה ל-<code>word.lower()</code>.`],
solution: `def count_word(text, word):
    count = 0
    for w in text.split():
        if w.strip('.,!?').lower() == word.lower():
            count += 1
    return count
`},
{id: `2.6.4`, level: 2, fn: true, exact: true, title: `המילה הארוכה`, statement: `<code>longest_word(text)</code> מחזירה את המילה הארוכה ביותר, בלי הסימנים <code>.,!?</code> שבקצוות שלה (והם גם לא נספרים באורך). בשוויון, הראשונה. אם אין מילים, <code>''</code>.`,
io: `longest_word('Stop!!! we love Python, really')  →  'Python'`, starter: `def longest_word(text):
    pass
`,
tests: [{c: `longest_word('Stop!!! we love Python, really')`, out: `'Python'`}, {c: `longest_word('Wow!!!!! yes sure')`, out: `'sure'`}, {c: `longest_word('')`, out: `''`}, {c: `longest_word('aa bb c')`, out: `'aa'`}],
hints: [`מקסימום לפי מדד (3.3), והמדד הוא האורך <b>אחרי</b> הניקוי.`, `כאן מותר להתחיל מ-<code>best = ''</code>: האורך שלו 0, וכל מילה אמיתית ארוכה ממנו. "הראשונה" → <code>&gt;</code>.`],
solution: `def longest_word(text):
    best = ''
    for w in text.split():
        w = w.strip('.,!?')
        if len(w) > len(best):
            best = w
    return best
`},
{id: `2.6.5`, level: 2, fn: true, exact: true, title: `מספרים עם פסיקים`, statement: `<code>join_evens(lst)</code> מקבלת רשימה של מספרים שלמים ומחזירה מחרוזת של הזוגיים שבה, לפי הסדר, מופרדים בפסיק ורווח. אם אין זוגיים, <code>''</code>.`,
io: `join_evens([4, 7, 10, 3, 0])  →  '4, 10, 0'`, starter: `def join_evens(lst):
    pass
`,
tests: [{c: `join_evens([4, 7, 10, 3, 0])`, out: `'4, 10, 0'`}, {c: `join_evens([1, 3])`, out: `''`}, {c: `join_evens([8])`, out: `'8'`}, {c: `join_evens([])`, out: `''`}],
hints: [`אוספים לרשימה של <b>מחרוזות</b>: <code>parts.append(str(x))</code>.`, `<code>return ', '.join(parts)</code>. גם הרשימה הריקה וגם הפסיק האחרון מטופלים מעצמם.`],
solution: `def join_evens(lst):
    parts = []
    for x in lst:
        if x % 2 == 0:
            parts.append(str(x))
    return ', '.join(parts)
`},
{id: `2.6.6`, level: 3, exam: true, fn: true, exact: true, title: `מספור שורות`, statement: `<code>number_lines(text)</code> מקבלת טקסט של כמה שורות ומחזירה <b>מחרוזת</b> חדשה: שורות ריקות (או שיש בהן רק רווחים) נמחקות, רווחים בסוף שורה מוסרים, רווחים בתחילת שורה <b>נשארים</b>, ולפני כל שורה שנשארה מופיע המספר שלה, נקודה ורווח. אין מעבר שורה בסוף. השתמשו בפונקציות המובנות.`,
io: `number_lines('milk  \\n\\n  eggs\\nbread')  →  '1. milk\\n2.   eggs\\n3. bread'

1. milk
2.   eggs
3. bread`, starter: `def number_lines(text):
    pass
`,
tests: [{c: `number_lines('milk  \\n\\n  eggs\\nbread')`, out: `'1. milk\\n2.   eggs\\n3. bread'`}, {c: `number_lines('')`, out: `''`}, {c: `number_lines('   \\n \\n')`, out: `''`}, {c: `number_lines('one')`, out: `'1. one'`}, {c: `number_lines('a\\n   \\nb \\n')`, out: `'1. a\\n2. b'`}],
hints: [`מפצלים לפי מעבר שורה. <code>rstrip()</code> מנקה רק את הסוף, ולכן ההזחה נשארת.`, `שורה של רווחים בלבד הופכת אחרי <code>rstrip()</code> ל-<code>''</code>. כך בדיקה אחת תופסת את שני המקרים.`, `המונה גדל רק כששורה נכנסת: הוא פשוט <code>len(result) + 1</code>. ובסוף join עם מעבר שורה.`],
solution: `def number_lines(text):
    result = []
    for line in text.split('\\n'):
        line = line.rstrip()
        if line != '':
            result.append(str(len(result) + 1) + '. ' + line)
    return '\\n'.join(result)
`}],
quiz: [
{q: `מה יודפס?`, code: `print(len('a  b'.split()), len('a  b'.split(' ')))`, options: [`2 2`, `2 3`, `3 3`, `2 4`], answer: 1, explain: `בין a ל-b יש שני רווחים. <code>split()</code> נותנת <code>['a', 'b']</code>, ו-<code>split(' ')</code> נותנת <code>['a', '', 'b']</code>.`},
{q: `מה יודפס?`, code: `s = '--a-b--'
print(s.strip('-'))`, options: [`ab`, `a-b`, `a-b--`, `--a-b--`], answer: 1, explain: `strip מסירה רק מהקצוות. המקף שבאמצע נשאר. להסרה של כולם: <code>replace('-', '')</code>.`},
{q: `מה יודפס?`, code: `nums = '3 4'.split()
print(nums[0] + nums[1])`, options: [`7`, `34`, `3 4`, `שגיאה`], answer: 1, explain: `split מחזירה מחרוזות, ו-<code>+</code> מדביק אותן. לחיבור מספרים צריך <code>int(nums[0]) + int(nums[1])</code>.`},
{q: `מה יקרה?`, code: `words = ['a', 'b']
print(words.join('-'))`, options: [`a-b`, `-a-b`, `שגיאה`, `['a-b']`], answer: 2, explain: `לרשימה אין join, ולכן AttributeError. נכון: <code>'-'.join(words)</code>.`},
{q: `מה יודפס?`, code: `res = []
for w in 'Dan IS here'.split():
    if w.isupper():
        w = w.lower()
        res.append(w)
print(' '.join(res))`, options: [`Dan is here`, `is`, `dan is here`, `Dan here`], answer: 1, explain: `ה-append מוזח בתוך ה-if, ולכן נכנסת רק המילה שהשתנתה. כדי לשמור את כולן הוא צריך להיות באותה הזחה של ה-if.`}]},

{id: `2.7`, week: 2, title: `פירוק פורמט ומופעים במחרוזת`,
one: `טקסט עם מבנה קבוע (שעה, תאריך, רשימת "שם:ערך") מפרקים <b>בשכבות</b>: קודם במפריד החיצוני, אחר כך בפנימי, וכשמגיעים לערך בודד בודקים אותו וממירים ל-int.`,
definition: `
<pre class='code'># layers: outer separator first, then the inner one
for part in 'dana:90;omer:85'.split(';'):
    name, grade = part.split(':')     # exactly 2 parts
    grade = int(grade)

# convert only what is really a number
value = value.strip()
if value.isdigit():
    total += int(value)

# time: to minutes, calculate, back to text
h, m = '09:30'.split(':')
minutes = int(h) * 60 + int(m)                 # 570
text = str(570 // 60).zfill(2) + ':' + str(570 % 60).zfill(2)

# all the places of sub, including overlapping ones
pos = s.find(sub)
while pos != -1:
    ...
    pos = s.find(sub, pos + 1)        # continue one step later</pre>
<ul>
<li><b><code>name, grade = part.split(':')</code></b> מקבל רשימה של שניים לשני משתנים. אם יצאו 1 או 3 חלקים, יש ValueError. כשהפורמט לא מובטח, שומרים לרשימה ובודקים <code>len</code> קודם.</li>
<li><b><code>int(' 7 ')</code> עובד</b>, רווחים לא מפריעים לו. אבל <code>' 7 '.isdigit()</code> הוא False. לכן <code>strip</code> לפני הבדיקה.</li>
<li><b><code>zfill(2)</code></b> משלימה אפסים משמאל: <code>'5'</code> הופך ל-<code>'05'</code>. היא מתודה של מחרוזת, ולכן קודם <code>str</code>.</li>
<li><b>מעבר חצות:</b> <code>(end - start) % 1440</code> נותן הפרש נכון גם כשהסיום אחרי חצות (0.2).</li>
<li><b>מופעים חופפים:</b> <code>'aaa'.count('aa')</code> הוא 1, כי count ממשיכה <b>אחרי</b> המופע. עם <code>pos + 1</code> מוצאים את שניהם.</li>
</ul>`,
visual: `<svg viewBox='0 0 640 292' class='viz' role='img' aria-label='פירוק בשכבות: קודם לפי נקודה פסיק, אחר כך לפי נקודתיים, ואז המרה למספר'><g direction='ltr'><rect x='170' y='8' width='300' height='38' rx='6' class='b2'/><text x='320' y='32' text-anchor='middle' class='mono' style='font-size:14px'>'dana:90;omer:85'</text><rect x='90' y='88' width='160' height='38' rx='6' class='b2'/><text x='170' y='112' text-anchor='middle' class='mono' style='font-size:14px'>'dana:90'</text><rect x='390' y='88' width='160' height='38' rx='6' class='b2'/><text x='470' y='112' text-anchor='middle' class='mono' style='font-size:14px'>'omer:85'</text><rect x='40' y='168' width='110' height='38' rx='6' class='b2'/><text x='95' y='192' text-anchor='middle' class='mono' style='font-size:14px'>'dana'</text><rect x='185' y='168' width='110' height='38' rx='6' class='b3'/><text x='240' y='192' text-anchor='middle' class='mono' style='font-size:14px'>'90'</text><rect x='340' y='168' width='110' height='38' rx='6' class='b2'/><text x='395' y='192' text-anchor='middle' class='mono' style='font-size:14px'>'omer'</text><rect x='485' y='168' width='110' height='38' rx='6' class='b3'/><text x='540' y='192' text-anchor='middle' class='mono' style='font-size:14px'>'85'</text><rect x='185' y='244' width='110' height='38' rx='6' class='b1'/><text x='240' y='268' text-anchor='middle' class='mono' style='font-size:14px'>90</text><rect x='485' y='244' width='110' height='38' rx='6' class='b1'/><text x='540' y='268' text-anchor='middle' class='mono' style='font-size:14px'>85</text><defs><marker id='arw27' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='var(--emd)'/></marker></defs><g fill='none' stroke='var(--emd)' stroke-width='2'><path d='M280,46 L180,84' marker-end='url(#arw27)'/><path d='M360,46 L460,84' marker-end='url(#arw27)'/><path d='M150,126 L100,164' marker-end='url(#arw27)'/><path d='M190,126 L235,164' marker-end='url(#arw27)'/><path d='M450,126 L400,164' marker-end='url(#arw27)'/><path d='M490,126 L535,164' marker-end='url(#arw27)'/><path d='M240,206 V240' marker-end='url(#arw27)'/><path d='M540,206 V240' marker-end='url(#arw27)'/></g><text x='320' y='72' text-anchor='middle' class='mono' style='font-size:13px'>split(';')</text><text x='320' y='152' text-anchor='middle' class='mono' style='font-size:13px'>split(':')</text><text x='390' y='232' text-anchor='middle' class='mono' style='font-size:13px'>int()</text></g></svg>
<p>כל שורה היא פיצול אחד. בסוף נשארים ערכים בודדים, ורק שם ממירים ל-int. אם מתבלבלים באמצע, מדפיסים את הרשימה אחרי כל פיצול ורואים באיזו שכבה נמצאים.</p>`,
steps: [
`<b>רשום את המבנה:</b> מה המפריד החיצוני ומה הפנימי? למשל <code>;</code> בין זוגות, <code>:</code> בתוך זוג.`,
`<b>פצל לפי החיצוני</b> ועבור בלולאה על החלקים.`,
`<b>פצל כל חלק לפי הפנימי</b>, ונקה עם <code>strip</code> אם יכולים להיות רווחים.`,
`<b>לפני <code>int</code>:</b> האם מובטח שזה מספר? אם לא, <code>isdigit</code>.`,
`<b>חשב במספרים, החזר בפורמט.</b> שעות → דקות → חישוב → בחזרה לטקסט.`,
`<b>בדוק:</b> מחרוזת ריקה. שים לב: <code>''.split(';')</code> הוא <code>['']</code>, לא רשימה ריקה.`],
example: `
<p class='ex-q'>פונקציה שמקבלת ציונים בפורמט <code>dana:90;omer:85</code> ומחזירה את שם התלמיד עם הציון הגבוה. בשוויון, הראשון. למחרוזת ריקה <code>''</code>.</p>
<pre class='code'>def top_student(text):
    best_name = ''
    best = -1
    if text == '':
        return ''
    for part in text.split(';'):
        name, grade = part.split(':')
        grade = int(grade)
        if grade &gt; best:
            best = grade
            best_name = name.strip()
    return best_name

print(top_student('dana:90; omer:100; gal:85'))   # omer</pre>
<p>מה קורה בלי <code>int(grade)</code>? <code>'90' &gt; '100'</code> הוא True, כי מחרוזות מושוות תו אחרי תו, ו-9 גדול מ-1. הקוד היה רץ ומחזיר dana.</p>`,
mistake: `
<p><b>להשוות מספרים כמחרוזות:</b> <code>'9' &gt; '10'</code> הוא True. אין שגיאה, רק תשובה שגויה. ממירים ל-int מיד אחרי הפיצול.</p>
<p><b>int בלי בדיקה:</b> <code>int('abc')</code> ו-<code>int('')</code> נותנים ValueError, וכל הפונקציה נופלת בגלל חלק אחד.</p>
<p><b>לולאת find בלי קידום:</b></p>
<pre class='code'>pos = s.find(sub)
while pos != -1:
    count += 1
    pos = s.find(sub)        # same place again → never ends</pre>`,
patterns: `
<ul>
<li><b>שתי שאלות 2 של 2026 הן פירוק פורמט:</b> שעות am/pm והפרש ביניהן (X), וזוגות key=value (Y). זו התבנית העדכנית ביותר.</li>
<li><b>מופעים חופפים</b> (2024 X): הלולאה עם <code>pos + 1</code>.</li>
<li><b>המקרה שלא מתאים לפורמט</b> הוא לרוב חלק מהשאלה: ערך שאינו מספר, רווחים מיותרים, חלק ריק. חפש את המשפט הזה בניסוח.</li>
</ul>`,
exercises: [
{id: `2.7.1`, level: 1, fn: true, title: `שעה לדקות`, statement: `<code>to_minutes(t)</code> מקבלת שעה בפורמט <code>HH:MM</code> ומחזירה כמה דקות עברו מחצות.`,
io: `to_minutes('09:30')  →  570`, starter: `def to_minutes(t):
    pass
`,
tests: [{c: `to_minutes('09:30')`, out: `570`}, {c: `to_minutes('00:00')`, out: `0`}, {c: `to_minutes('23:59')`, out: `1439`}, {c: `to_minutes('7:05')`, out: `425`}],
hints: [`<code>h, m = t.split(':')</code>. שניהם עדיין מחרוזות.`],
solution: `def to_minutes(t):
    h, m = t.split(':')
    return int(h) * 60 + int(m)
`},
{id: `2.7.2`, level: 1, fn: true, exact: true, title: `דקות לשעה`, statement: `<code>to_clock(minutes)</code> עושה את הכיוון ההפוך: מקבלת מספר דקות אי-שלילי ומחזירה שעה בפורמט <code>HH:MM</code>, תמיד שתי ספרות בכל צד. אחרי 23:59 חוזרים ל-00:00.`,
io: `to_clock(570)   →  '09:30'
to_clock(1445)  →  '00:05'`, starter: `def to_clock(minutes):
    pass
`,
tests: [{c: `to_clock(570)`, out: `'09:30'`}, {c: `to_clock(1445)`, out: `'00:05'`}, {c: `to_clock(0)`, out: `'00:00'`}, {c: `to_clock(1439)`, out: `'23:59'`}],
hints: [`קודם <code>minutes % 1440</code>, ואז <code>// 60</code> ו-<code>% 60</code>.`, `<code>str(h).zfill(2)</code> נותן תמיד שתי ספרות.`],
solution: `def to_clock(minutes):
    minutes = minutes % 1440
    h = str(minutes // 60).zfill(2)
    m = str(minutes % 60).zfill(2)
    return h + ':' + m
`},
{id: `2.7.3`, level: 2, fn: true, exact: true, title: `הערך של שדה`, statement: `הטקסט בנוי מזוגות <code>שדה:ערך</code> שמופרדים ב-<code>;</code>, אולי עם רווחים מסביב. <code>get_value(text, field)</code> מחזירה את הערך של השדה (כמחרוזת, בלי רווחים בקצוות), או <code>''</code> אם השדה לא קיים או שהטקסט ריק.`,
io: `get_value('name:dana; age: 20 ;city:haifa', 'age')  →  '20'
get_value('name:dana', 'city')                       →  ''`, starter: `def get_value(text, field):
    pass
`,
tests: [{c: `get_value('name:dana; age: 20 ;city:haifa', 'age')`, out: `'20'`}, {c: `get_value('name:dana', 'city')`, out: `''`}, {c: `get_value('', 'age')`, out: `''`}, {c: `get_value('nickname:dd;name:dana', 'name')`, out: `'dana'`}],
hints: [`שתי שכבות: <code>;</code> ואז <code>:</code>. ו-<code>strip</code> גם לשם השדה וגם לערך.`, `<code>text.find(field)</code> נכשל בבדיקה האחרונה: name נמצא גם בתוך nickname. משווים שדה שלם.`, `טקסט ריק: <code>''.split(';')</code> הוא <code>['']</code>, ואז הפיצול הפנימי לשני משתנים קורס. טפל בו קודם.`],
solution: `def get_value(text, field):
    if text == '':
        return ''
    for part in text.split(';'):
        key, value = part.split(':')
        if key.strip() == field:
            return value.strip()
    return ''
`},
{id: `2.7.4`, level: 2, fn: true, title: `כל המיקומים`, statement: `<code>find_all(s, sub)</code> מחזירה רשימה של כל האינדקסים שבהם sub מתחילה בתוך s, <b>כולל מופעים חופפים</b>. מניחים ש-sub לא ריקה.`,
io: `find_all('banana', 'ana')  →  [1, 3]
find_all('aaaa', 'aa')     →  [0, 1, 2]`, starter: `def find_all(s, sub):
    pass
`,
tests: [{c: `find_all('banana', 'ana')`, out: `[1, 3]`}, {c: `find_all('aaaa', 'aa')`, out: `[0, 1, 2]`}, {c: `find_all('abc', 'x')`, out: `[]`}, {c: `find_all('', 'a')`, out: `[]`}],
hints: [`<code>find</code> עם פרמטר שני מחפשת החל ממיקום נתון. מאיפה ממשיכים אחרי מופע ב-pos?`, `מ-<code>pos + 1</code>, לא מ-<code>pos + len(sub)</code>. השני מדלג על חופפים.`],
solution: `def find_all(s, sub):
    result = []
    pos = s.find(sub)
    while pos != -1:
        result.append(pos)
        pos = s.find(sub, pos + 1)
    return result
`},
{id: `2.7.5`, level: 2, fn: true, title: `תאריך תקין`, statement: `<code>is_date(s)</code> מחזירה <code>True</code> אם s בפורמט <code>DD/MM/YYYY</code>: שלושה חלקים שכולם ספרות, באורכים 2, 2 ו-4, חודש בין 1 ל-12 ויום בין 1 ל-31. (אין צורך לבדוק כמה ימים יש בכל חודש.) אסור שהפונקציה תקרוס על קלט כלשהו.`,
io: `is_date('17/12/2026')  →  True
is_date('1/12/2026')   →  False
is_date('hello')       →  False`, starter: `def is_date(s):
    pass
`,
tests: [{c: `is_date('17/12/2026')`, out: `True`}, {c: `is_date('1/12/2026')`, out: `False`}, {c: `is_date('hello')`, out: `False`}, {c: `is_date('17/13/2026')`, out: `False`}, {c: `is_date('00/10/2026')`, out: `False`}, {c: `is_date('aa/10/2026')`, out: `False`}, {c: `is_date('17/12/2026/1')`, out: `False`}, {c: `is_date('')`, out: `False`}],
hints: [`לא לפצל ישר לשלושה משתנים, כי אולי אין שלושה. <code>parts = s.split('/')</code> ובדיקה של <code>len(parts)</code>.`, `הסדר חשוב: קודם כמות, אחר כך <code>isdigit</code>, ורק אז <code>int</code>. כל בדיקה מגינה על הבאה.`],
solution: `def is_date(s):
    parts = s.split('/')
    if len(parts) != 3:
        return False
    for p in parts:
        if not p.isdigit():
            return False
    if len(parts[0]) != 2 or len(parts[1]) != 2 or len(parts[2]) != 4:
        return False
    return 1 <= int(parts[0]) <= 31 and 1 <= int(parts[1]) <= 12
`},
{id: `2.7.6`, level: 3, exam: true, fn: true, title: `יומן שיחות`, statement: `יומן שיחות הוא טקסט שבו כל שורה היא שם, רווח (אחד או יותר), ותחום שעות: <code>dana 23:50-00:20</code>. ייתכנו שורות ריקות ורווחים בקצוות. <code>call_minutes(log, name)</code> מחזירה את סך דקות השיחה של name, <b>בלי הבדל בין גדולות לקטנות</b>. שיחה יכולה לעבור את חצות, ואורכה תמיד פחות מ-24 שעות. אם אין שיחות, 0. השתמשו בפונקציות המובנות.`,
io: `log = 'dana 23:50-00:20\\nomer 10:00-10:05\\n\\n Dana  09:00-09:15 '
call_minutes(log, 'dana')  →  45     (30 + 15)
call_minutes(log, 'gal')   →  0`, starter: `def call_minutes(log, name):
    pass
`,
tests: [{c: `call_minutes('dana 23:50-00:20\\nomer 10:00-10:05\\n\\n Dana  09:00-09:15 ', 'dana')`, out: `45`}, {c: `call_minutes('dana 23:50-00:20\\nomer 10:00-10:05', 'OMER')`, out: `5`}, {c: `call_minutes('dana 10:00-11:00', 'gal')`, out: `0`}, {c: `call_minutes('', 'dana')`, out: `0`}, {c: `call_minutes('dan 10:00-11:00\\ndana 10:00-10:01', 'dan')`, out: `60`}],
hints: [`ארבע שכבות: שורות, אחר כך שם ותחום, אחר כך התחלה וסוף, ואז שעה ודקה. את האחרונה כבר כתבת: <code>to_minutes</code> מ-2.7.1.`, `<code>parts = line.split()</code> מטפל בכל הרווחים. בשורה ריקה הוא נותן <code>[]</code>, ועליה מדלגים.`, `אורך שיחה: <code>(end - start) % 1440</code>. בדוק ביד את 23:50 עד 00:20.`],
solution: `def to_minutes(t):
    h, m = t.split(':')
    return int(h) * 60 + int(m)


def call_minutes(log, name):
    total = 0
    for line in log.split('\\n'):
        parts = line.split()
        if len(parts) == 2 and parts[0].lower() == name.lower():
            start, end = parts[1].split('-')
            total += (to_minutes(end) - to_minutes(start)) % 1440
    return total
`}],
quiz: [
{q: `מה יודפס?`, code: `a, b = '9-10'.split('-')
print(a > b, int(a) > int(b))`, options: [`True False`, `False False`, `True True`, `False True`], answer: 0, explain: `כמחרוזות משווים את התו הראשון, <code>'9'</code> מול <code>'1'</code>, ולכן True. כמספרים 9 קטן מ-10.`},
{q: `מה יודפס?`, code: `print('aaaa'.count('aa'))`, options: [`1`, `2`, `3`, `4`], answer: 1, explain: `count ממשיכה אחרי סוף המופע, ולכן היא סופרת רק 2. עם חפיפות יש 3.`},
{q: `מה יקרה?`, code: `name, age = 'dana:20:haifa'.split(':')
print(age)`, options: [`20`, `20:haifa`, `שגיאה`, `haifa`], answer: 2, explain: `יצאו שלושה חלקים, ויש רק שני משתנים: ValueError.`},
{q: `מה יודפס?`, code: `total = 0
for p in '5, x,7'.split(','):
    if p.isdigit():
        total += int(p)
print(total)`, options: [`12`, `5`, `7`, `שגיאה`], answer: 0, explain: `החלקים הם <code>'5'</code>, <code>' x'</code> ו-<code>'7'</code>. אם היה רווח לפני ה-7, isdigit הייתה מחזירה False והוא היה נעלם. לכן עושים strip קודם.`},
{q: `מה יודפס?`, code: `print(len(''.split(',')), len(''.split()))`, options: [`0 0`, `1 0`, `1 1`, `0 1`], answer: 1, explain: `<code>''.split(',')</code> הוא <code>['']</code>: חלק אחד, ריק. <code>''.split()</code> היא רשימה ריקה. זה מקרה קצה שמפיל הרבה פתרונות.`}]}
);
DATA.glossary.push(
[`מתודה`, `method s.upper()`, `פונקציה שקוראים לה דרך ערך, עם נקודה. במחרוזת היא תמיד מחזירה ערך חדש ולא משנה את המקור.`, `2.5`],
[`חיתוך מחרוזת`, `slice s[a:b] reverse`, `<code>s[a:b]</code> מ-a עד b-1. <code>s[::-1]</code> הופך. לא נותן שגיאה מחוץ לגבולות.`, `2.5`],
[`find, rfind`, `find rfind index of`, `מיקום המופע הראשון / האחרון, או <code>-1</code>. <code>s.find(x, i)</code> מחפש מ-i והלאה.`, `2.5`],
[`replace`, `replace delete`, `<code>s.replace(a, b)</code> מחליף את כל המופעים. עם <code>''</code> מוחק.`, `2.5`],
[`isdigit, isalpha, isalnum`, `isdigit isalpha isalnum isupper islower isspace`, `בדיקות על כל התווים. על מחרוזת ריקה False. <code>'-5'.isdigit()</code> הוא False.`, `2.5`],
[`startswith, endswith`, `startswith endswith suffix prefix`, `האם מתחילה / נגמרת ב-x. להסרת סיומת באורך k: <code>w[:-k]</code>.`, `2.5`],
[`upper, lower, title`, `upper lower capitalize title case`, `שינוי אותיות. להשוואה בלי הבדל בין גדולות לקטנות: <code>lower()</code> לשני הצדדים.`, `2.5`],
[`split`, `split words lines`, `מפרקת לרשימת מחרוזות. <code>split()</code> לפי כל הרווחים, <code>split(',')</code> לפי המפריד בדיוק.`, `2.6`],
[`join`, `join separator`, `<code>', '.join(lst)</code>. המפריד קורא, והרשימה חייבת להיות של מחרוזות.`, `2.6`],
[`strip`, `strip lstrip rstrip`, `מסירה רווחים (או תווים שנבחרו) מהקצוות בלבד.`, `2.6`],
[`zfill`, `zfill leading zeros`, `<code>'5'.zfill(2)</code> נותן <code>'05'</code>. על מספר: <code>str(n).zfill(2)</code>.`, `2.7`],
[`פירוק פורמט`, `parse format key value`, `מפצלים במפריד החיצוני, אחר כך בפנימי, ואז strip, בדיקה ו-int.`, `2.7`],
[`מופעים חופפים`, `overlapping count find`, `count לא סופרת אותם. לולאה עם <code>s.find(sub, pos + 1)</code>.`, `2.7`]
);
DATA.cheat.push({week: 2, title: `פרק 2ב · מחרוזות`, html: `
<div class='cs-block'><h4>חיתוך ומתודות</h4>
<pre>s = s.upper()   methods return NEW str
s[a:b] a..b-1   s[:-k] cut k   s[::-1]
find/rfind → index or -1   find(x, i)
replace(a, '') deletes   count no overlap
startswith endswith isalpha isupper
isdigit: '' and '-5' → False</pre></div>
<div class='cs-block'><h4>split, strip, join</h4>
<pre>s.split() words   s.split(',') exact
split('\\n') lines   ''.split(',') → ['']
w.strip('.,!?')   ends only
res=[]; for w in s.split(): ...append
return ' '.join(res)   items must be str</pre></div>
<div class='cs-block'><h4>פירוק פורמט</h4>
<pre>k, v = part.split(':')   exactly 2
v = v.strip(); if v.isdigit(): int(v)
h*60+m    (end-start) % 1440
str(h).zfill(2) + ':' + str(m).zfill(2)
pos = s.find(x)
while pos != -1: ...; pos=s.find(x,pos+1)</pre></div>`});
