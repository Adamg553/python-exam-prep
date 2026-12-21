/* ===== week 2: functions (matches course chapter 7) ===== */
DATA.units.push(
{id: `2.1`, week: 2, title: `פונקציה: def, פרמטרים ו-return`,
one: `פונקציה היא מכונה עם שם: מכניסים לה ערכים (פרמטרים), היא מחשבת, ו-<code>return</code> מוסר את התוצאה למי שקרא לה. בלי <code>return</code> היא מחזירה <code>None</code>.`,
definition: `
<pre class='code'>def digit_sum(n):           # def + name + parameters
    total = 0
    while n &gt; 0:
        total += n % 10
        n //= 10
    return total            # hand the result back, and stop

s = digit_sum(472)          # call: n gets 472, s gets 13
print(s + 1)                # 14</pre>
<ul>
<li><b>הגדרה לא מריצה כלום.</b> שורת ה-<code>def</code> רק מלמדת את פייתון שם חדש. הגוף רץ רק כשקוראים לפונקציה, ובכל קריאה מחדש, עם הערכים של אותה קריאה.</li>
<li><b>פרמטר</b> הוא משתנה של הפונקציה שמקבל את הערך שנשלח בקריאה. במקום <code>n = int(input())</code>, הערך פשוט כבר נמצא ב-n.</li>
<li><b><code>return</code> עוצר את הפונקציה מיד</b>, גם באמצע לולאה, ושולח ערך חזרה למקום של הקריאה. מבחינת הקוד שקרא, <code>digit_sum(472)</code> פשוט <b>שווה</b> 13.</li>
<li><b>בלי return</b> (או עם <code>return</code> לבד) הפונקציה מחזירה <code>None</code>, כלומר "כלום".</li>
<li><b>print מול return:</b> <code>print</code> מראה ערך על המסך, ו-<code>return</code> מוסר ערך לקוד. רק ערך מוחזר אפשר לשמור במשתנה, לחבר, להשוות או להעביר לפונקציה אחרת.</li>
</ul>
<p><b>return מוקדם:</b> בשאלות "האם קיים" לא צריך דגל ו-break. מחזירים <code>True</code> ברגע שמצאנו, ו-<code>False</code> רק אחרי שהלולאה נגמרה בלי למצוא.</p>`,
visual: `
<svg viewBox='0 0 640 190' class='viz' role='img' aria-label='קריאה לפונקציה והחזרת ערך'><g direction='ltr'>
<defs><marker id='arw21' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='var(--emd)'/></marker></defs>
<rect x='10' y='20' width='270' height='150' rx='10' class='b2'/>
<text x='26' y='46' font-size='13' class='muted'>main</text>
<text x='26' y='86' class='mono'>s = digit_sum(472)</text>
<text x='26' y='146' class='mono'>print(s + 1)   # 14</text>
<rect x='360' y='20' width='270' height='150' rx='10' class='b2'/>
<text x='376' y='46' font-size='13' class='muted'>digit_sum</text>
<text x='376' y='86' class='mono'>n = 472</text>
<text x='376' y='112' class='mono'>total: 2 → 9 → 13</text>
<text x='376' y='146' class='mono'>return total</text>
<g fill='none' stroke='var(--emd)' stroke-width='2'><path d='M190,72 C260,36 300,36 360,74' marker-end='url(#arw21)'/><path d='M360,140 C290,178 210,150 150,98' marker-end='url(#arw21)'/></g>
<text x='278' y='36' text-anchor='middle' class='mono'>472</text>
<text x='262' y='176' text-anchor='middle' class='mono'>13</text>
</g></svg>
<p>התוכנית קופצת לפונקציה, n מקבל 472, הגוף רץ, ו-<code>return</code> חוזר עם 13 בדיוק למקום שממנו קראו. כשהפונקציה מסתיימת, n ו-total שלה נעלמים (יחידה 2.4).</p>`,
steps: [
`<b>מה נכנס?</b> אלה הפרמטרים, לפי החתימה בשאלה: אותו שם, אותו מספר, אותו סדר. לא קולטים <code>input</code> בתוך הפונקציה.`,
`<b>מה יוצא?</b> מספר, מחרוזת או True/False. זה מה שכותבים אחרי <code>return</code>.`,
`<b>הגוף</b> הוא אותו אלגוריתם מהלולאות, רק עם הפרמטר במקום הקלט.`,
`<b>"האם קיים":</b> <code>return True</code> ברגע שמצאת, <code>return False</code> אחרי הלולאה. <b>"האם כולם":</b> <code>return False</code> ברגע שמשהו נכשל, <code>return True</code> אחרי הלולאה.`,
`<b>בודקים בקריאה:</b> <code>print(f(...))</code> מחוץ לפונקציה, עם הדוגמאות מהשאלה ועם מקרה קצה (0, מחרוזת ריקה).`],
example: `
<p class='ex-q'>פונקציה שמקבלת מספר שלם ומחזירה האם הוא ראשוני.</p>
<pre class='code'>def is_prime(n):
    if n &lt; 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False      # found a divisor: the answer is known
    return True               # after the loop: no divisor at all

print(is_prime(13), is_prime(9), is_prime(1))   # True False False</pre>
<p>אין דגל ואין break: <code>return False</code> עוצר הכול ברגע שנמצא מחלק. שים לב ל-<code>return True</code>: הוא מוזח כמו ה-<code>for</code>, ולכן מגיעים אליו רק אחרי שכל המחלקים נבדקו.</p>`,
mistake: `
<p><b>else: return True בתוך הלולאה.</b> הטעות הכי נפוצה בפונקציות של "האם":</p>
<pre class='code'>for d in range(2, n):
    if n % d == 0:
        return False
    else:
        return True       # decides after checking only d = 2!</pre>
<p>עבור 9: הבדיקה הראשונה היא d = 2. המספר 9 לא מתחלק ב-2, והפונקציה כבר מחזירה True. את ה-True מחזירים רק <b>אחרי</b> הלולאה.</p>
<p><b>print במקום return:</b> <code>def area(r): print(r * r)</code> מדפיסה, אבל <code>x = area(3)</code> מקבל <code>None</code>, ו-<code>x + 1</code> נותן שגיאה.</p>
<p><b>input בתוך הפונקציה:</b> הערכים כבר הגיעו בפרמטרים. <code>n = int(input())</code> בפנים דורס אותם.</p>`,
patterns: `
<ul>
<li><b>כל שאלה במבחן היא פונקציה עם חתימה נתונה:</b> שם, מספר וסדר הפרמטרים כמו בשאלה, והתוצאה יוצאת ב-<code>return</code>. לכן גם התרגילים כאן נבדקים בקריאה ישירה לפונקציה.</li>
<li><b>מוסכמות החזרה:</b> לא נמצא → <code>-1</code>, ריק → <code>0</code>, פעולה נכשלה → <code>False</code>. כמעט כל שאלה מגדירה אחת מהן.</li>
<li><b>return מוקדם</b> הוא הדרך הטבעית לשאלות True/False, כמו "האם הרצף קיים מתא נתון" (2024 X שאלה 2).</li>
<li><b>לבוחן:</b> כדאי לדעת לעקוב בעל פה אחרי קוד עם פונקציות: מה מודפס, מה מוחזר, ומתי יוצא None. המבחנים הקצרים של הפרק בנויים על זה.</li>
</ul>`,
exercises: [
{id: `2.1.1`, level: 1, fn: true, title: `הגדול מבין שלושה`, statement: `כתבו פונקציה <code>max3(a, b, c)</code> שמחזירה את הגדול מבין שלושה מספרים. בלי <code>max</code>.`,
io: `max3(4, 9, 2)     →  9
max3(-1, -5, -3)  →  -1`, starter: `def max3(a, b, c):
    pass
`,
tests: [{c: `max3(4, 9, 2)`, out: `9`}, {c: `max3(-1, -5, -3)`, out: `-1`}, {c: `max3(7, 7, 1)`, out: `7`}, {c: `max3(1, 2, 3)`, out: `3`}],
hints: [`מניחים שהראשון הוא הגדול (<code>biggest = a</code>), ומחליפים אם b או c גדולים ממנו.`, `בסוף <code>return biggest</code>, לא print.`],
solution: `def max3(a, b, c):
    biggest = a
    if b > biggest:
        biggest = b
    if c > biggest:
        biggest = c
    return biggest
`},
{id: `2.1.2`, level: 1, fn: true, exact: true, title: `ציון לאות`, statement: `<code>grade_letter(score)</code> מחזירה מחרוזת: <code>'A'</code> לציון 90 ומעלה, <code>'B'</code> ל-80 ומעלה, <code>'C'</code> ל-70 ומעלה, ו-<code>'F'</code> לכל השאר.`,
io: `grade_letter(95)  →  'A'
grade_letter(70)  →  'C'`, starter: `def grade_letter(score):
    pass
`,
tests: [{c: `grade_letter(95)`, out: `'A'`}, {c: `grade_letter(90)`, out: `'A'`}, {c: `grade_letter(85)`, out: `'B'`}, {c: `grade_letter(70)`, out: `'C'`}, {c: `grade_letter(69)`, out: `'F'`}],
hints: [`שרשרת תנאים מהגבוה לנמוך, ובכל ענף <code>return</code> מיד.`, `אחרי return אין צורך ב-else: אם הגענו לשורה הבאה, התנאים הקודמים כבר נכשלו.`],
solution: `def grade_letter(score):
    if score >= 90:
        return 'A'
    if score >= 80:
        return 'B'
    if score >= 70:
        return 'C'
    return 'F'
`},
{id: `2.1.3`, level: 2, fn: true, title: `כמה ספרות`, statement: `<code>count_digits(n)</code> מקבלת מספר שלם אי-שלילי ומחזירה כמה ספרות יש בו. ב-0 יש ספרה אחת.`,
io: `count_digits(1234)  →  4
count_digits(0)     →  1`, starter: `def count_digits(n):
    pass
`,
tests: [{c: `count_digits(1234)`, out: `4`}, {c: `count_digits(0)`, out: `1`}, {c: `count_digits(7)`, out: `1`}, {c: `count_digits(1000000)`, out: `7`}],
hints: [`זה תרגיל 1.1.1, רק בתוך פונקציה: הפרמטר n במקום input, ו-return במקום print.`, `טפל ב-0 לפני הלולאה: <code>if n == 0: return 1</code>.`],
solution: `def count_digits(n):
    if n == 0:
        return 1
    count = 0
    while n > 0:
        count += 1
        n //= 10
    return count
`},
{id: `2.1.4`, level: 2, fn: true, title: `האם הספרה מופיעה`, statement: `<code>has_digit(n, d)</code> מחזירה <code>True</code> אם הספרה d מופיעה במספר n (n אי-שלילי), ו-<code>False</code> אחרת. בלי מחרוזות.`,
io: `has_digit(4827, 8)  →  True
has_digit(4827, 5)  →  False`, starter: `def has_digit(n, d):
    pass
`,
tests: [{c: `has_digit(4827, 8)`, out: `True`}, {c: `has_digit(4827, 5)`, out: `False`}, {c: `has_digit(100, 0)`, out: `True`}, {c: `has_digit(0, 0)`, out: `True`}, {c: `has_digit(5, 0)`, out: `False`}],
hints: [`"האם קיים": <code>return True</code> ברגע שמצאת ספרה ששווה ל-d, ו-<code>return False</code> אחרי הלולאה.`, `מה קורה כש-n = 0? הלולאה לא רצה בכלל. איזו ספרה יש במספר 0?`],
solution: `def has_digit(n, d):
    if n == 0:
        return d == 0
    while n > 0:
        if n % 10 == d:
            return True
        n //= 10
    return False
`},
{id: `2.1.5`, level: 2, fn: true, title: `מיקום ראשון של תו`, statement: `<code>first_index(s, ch)</code> מחזירה את האינדקס של המופע הראשון של התו ch במחרוזת s, או <code>-1</code> אם הוא לא מופיע. בלי <code>find</code> ובלי <code>index</code>.`,
io: `first_index('banana', 'n')  →  2
first_index('banana', 'z')  →  -1`, starter: `def first_index(s, ch):
    pass
`,
tests: [{c: `first_index('banana', 'n')`, out: `2`}, {c: `first_index('banana', 'z')`, out: `-1`}, {c: `first_index('abc', 'a')`, out: `0`}, {c: `first_index('aaa', 'a')`, out: `0`}, {c: `first_index('', 'a')`, out: `-1`}],
hints: [`<code>for i in range(len(s))</code>, ובכל סיבוב בודקים <code>s[i] == ch</code>.`, `מצאת? <code>return i</code> מיד, כי זה הראשון. אחרי הלולאה: <code>return -1</code>.`],
solution: `def first_index(s, ch):
    for i in range(len(s)):
        if s[i] == ch:
            return i
    return -1
`},
{id: `2.1.6`, level: 3, fn: true, title: `סכום ספרות חוזר`, statement: `<code>digital_root(n)</code>: מחברים את הספרות של n. אם התוצאה עדיין בת יותר מספרה אחת, מחברים שוב את הספרות שלה, עד שנשארת ספרה אחת, ומחזירים אותה. (זו שאלה 1 ב-2026 X, רק בלי רקורסיה.)`,
io: `digital_root(9875)  →  2      (29 → 11 → 2)`, starter: `def digital_root(n):
    pass
`,
tests: [{c: `digital_root(9875)`, out: `2`}, {c: `digital_root(5)`, out: `5`}, {c: `digital_root(0)`, out: `0`}, {c: `digital_root(99)`, out: `9`}, {c: `digital_root(38)`, out: `2`}],
hints: [`כתבו קודם פונקציית עזר <code>digit_sum(n)</code> שמחזירה סכום ספרות.`, `ואז: <code>while n &gt; 9: n = digit_sum(n)</code>, ובסוף <code>return n</code>.`],
solution: `def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total

def digital_root(n):
    while n > 9:
        n = digit_sum(n)
    return n
`}],
quiz: [
{q: `מה יודפס?`, code: `def f(x):
    x = x * 2
    print(x)

y = f(5)
print(y)`, options: [`10 ואז 10`, `10 ואז None`, `None ואז 10`, `שגיאה`], answer: 1, explain: `f מדפיסה 10 אבל לא מחזירה כלום, ולכן y הוא None.`},
{q: `מה יודפס?`, code: `def g(n):
    for i in range(n):
        if i == 3:
            return i * 10
    return -1

print(g(5), g(2))`, options: [`30 -1`, `30 30`, `3 -1`, `-1 -1`], answer: 0, explain: `ב-g(5) מגיעים ל-i = 3 ומחזירים 30 מיד. ב-g(2) הלולאה עוברת רק על 0 ו-1, ואחריה מחזירים -1.`},
{q: `כמה פעמים תודפס המילה hi?`, code: `def h():
    print('hi')
    return 1
    print('hi')

h()
h()`, options: [`1`, `2`, `4`, `0`], answer: 1, explain: `return עוצר את הפונקציה, ולכן ה-print השני אף פעם לא רץ. שתי קריאות, הדפסה אחת בכל אחת.`},
{q: `מה יודפס?`, code: `def add(a, b):
    return a + b

print(add('3', '4'), add(3, 4))`, options: [`7 7`, `34 7`, `34 34`, `שגיאה`], answer: 1, explain: `הפונקציה עושה + על מה שקיבלה: שתי מחרוזות מודבקות ל-'34', ושני מספרים מתחברים ל-7.`},
{q: `מה יודפס?`, code: `def is_prime(n):
    for d in range(2, n):
        if n % d == 0:
            return False
        else:
            return True
    return True

print(is_prime(9))`, options: [`True`, `False`, `None`, `שגיאה`], answer: 0, explain: `ב-d = 2 המספר 9 לא מתחלק, וה-else מחזיר True כבר בסיבוב הראשון. זו בדיוק הטעות הנפוצה של היחידה.`}]},

{id: `2.2`, week: 2, title: `פירוק לפונקציות: עזר, סעיף ב' ו-main`,
one: `פותרים בעיה גדולה מחלקים קטנים: כל חלק הוא פונקציה שנבדקה לבד, והפונקציה הגדולה קוראת להן. במבחן זה חובה: סעיף ב' קורא לפונקציה של סעיף א', והבדיקות כתובות ב-<code>main</code>.`,
definition: `
<pre class='code'>def divisors_sum(n):               # part a: one small job
    total = 0
    for d in range(1, n):
        if n % d == 0:
            total += d
    return total

def are_friends(a, b):             # part b: uses part a twice
    return divisors_sum(a) == b and divisors_sum(b) == a

def main():                        # all the tests live here
    print(divisors_sum(220))       # 284
    print(are_friends(220, 284))   # True

main()</pre>
<ul>
<li><b>פונקציית עזר</b> היא פונקציה קטנה עם תפקיד אחד ושם שמתאר אותו. קוראים לה כמו ל-<code>len</code>: בתוך ביטוי, בתוך תנאי, בתוך פונקציה אחרת.</li>
<li>זה עובד רק כי העזר <b>מחזירה</b>. אם היא הייתה מדפיסה, <code>divisors_sum(a) == b</code> היה משווה <code>None</code> ל-b.</li>
<li><b>כמה ערכים מוחזרים:</b> <code>return a, b</code>, ומקבלים <code>x, y = f(...)</code> באותו סדר. משתנה אחד מקבל את שניהם יחד, כזוג אחד: <code>(a, b)</code>.</li>
<li><b>main</b> היא פונקציה שכל התפקיד שלה הוא לקרוא לפונקציות האחרות עם דוגמאות ולהדפיס. במבחן אסור קוד מחוץ לפונקציות, חוץ מהשורה שמפעילה את main (<code>main()</code>, או <code>if __name__ == '__main__':</code> ואחריה <code>main()</code>).</li>
</ul>`,
visual: `
<svg viewBox='0 0 640 230' class='viz' role='img' aria-label='עץ הקריאות של are_friends'><g direction='ltr'>
<g fill='none' stroke='var(--emd)' stroke-width='2'><path d='M320,52 V88'/><path d='M280,130 L160,172'/><path d='M360,130 L480,172'/></g>
<rect x='245' y='12' width='150' height='40' rx='8' class='b1'/><text x='320' y='37' text-anchor='middle' class='mono'>main()</text>
<rect x='190' y='88' width='260' height='42' rx='8' class='b2'/><text x='320' y='114' text-anchor='middle' class='mono'>are_friends(220, 284)</text>
<rect x='20' y='172' width='280' height='42' rx='8' class='b2'/><text x='160' y='198' text-anchor='middle' class='mono'>divisors_sum(220) → 284</text>
<rect x='340' y='172' width='280' height='42' rx='8' class='b2'/><text x='480' y='198' text-anchor='middle' class='mono'>divisors_sum(284) → 220</text>
<text x='332' y='76' class='mono'>↑ True</text>
</g></svg>
<p>כל קו הוא קריאה, וכל ערך חוזר לאורך אותו קו. <code>divisors_sum</code> נכתבה פעם אחת ורצה פעמיים, עם ערך אחר בכל פעם.</p>`,
steps: [
`<b>קרא את כל הסעיפים לפני שמתחילים.</b> כמעט תמיד סעיף א' הוא הכלי שסעיף ב' צריך.`,
`<b>כתוב את א' ובדוק אותו לבד</b> ב-main, לפני שממשיכים.`,
`<b>בסעיף ב', בכל פעם שאתה עומד לכתוב קוד שכבר כתבת</b>, קרא לפונקציה במקום. מותר להניח שא' עובדת, גם אם לא הצלחת לפתור אותה.`,
`<b>צריך להחזיר שני דברים?</b> <code>return a, b</code>, ומקבלים <code>x, y = f(...)</code> באותו סדר.`,
`<b>ב-main:</b> קריאה לכל דוגמה מהשאלה ולמקרה קצה אחד, עם הערך הצפוי בהערה.`],
example: `
<p class='ex-q'>סעיף א': פונקציה שמחזירה את הספרה הקטנה ואת הגדולה של מספר. סעיף ב': פונקציה שמחזירה את ההפרש ביניהן.</p>
<pre class='code'>def min_max_digit(n):
    smallest = n % 10
    largest = n % 10
    while n &gt; 0:
        d = n % 10
        if d &lt; smallest:
            smallest = d
        if d &gt; largest:
            largest = d
        n //= 10
    return smallest, largest

def digit_range(n):
    lo, hi = min_max_digit(n)      # part b calls part a
    return hi - lo

def main():
    print(min_max_digit(4827))     # (2, 8)
    print(digit_range(4827))       # 6

main()</pre>
<p>סעיף ב' הוא שתי שורות, כי כל העבודה כבר נעשתה בא'. אם היינו מעתיקים את הלולאה לתוך digit_range, במבחן הסעיף היה מקבל 0, גם אם הוא עובד.</p>`,
mistake: `
<p><b>להעתיק במקום לקרוא.</b> סעיף ב' ששכפל את הקוד של א' מקבל 0 במבחן, גם אם הוא עובד.</p>
<p><b>לקבל שני ערכים במשתנה אחד:</b> <code>res = min_max_digit(4827)</code> נותן זוג אחד <code>(2, 8)</code>, לא שני מספרים. צריך <code>lo, hi = ...</code>.</p>
<p><b>לקרוא ולזרוק את התוצאה:</b></p>
<pre class='code'>min_max_digit(n)            # the result is lost
lo, hi = min_max_digit(n)   # kept</pre>
<p><b>עזר שמדפיסה במקום להחזיר:</b> אי אפשר להשתמש בתוצאה שלה בחישוב.</p>`,
patterns: `
<ul>
<li><b>"סעיף ב' חייב לקרוא לסעיף א'"</b> מופיע בכל אחד מ-6 המבחנים (למשל 2024 X שאלות 2 ו-3, 2025 Y שאלה 3). קריאה לא נכונה, או שכפול הקוד, = 0 לסעיף.</li>
<li><b>פונקציית עזר לחיפוש מזהה</b> היא חלק מהפתרון הצפוי בשאלה 4 (2026 Y).</li>
<li><b>החזרת כמה ערכים:</b> "החזירו tuple של שמות וסכום" (2026 X שאלה 4).</li>
<li><b>מטלות הקורס:</b> שעון חול = משולש הפוך + משולש, מספרים ידידים = סכום מחלקים פעמיים. אותו רעיון בדיוק.</li>
</ul>`,
exercises: [
{id: `2.2.1`, level: 1, fn: true, title: `סכום וכמות ספרות`, statement: `<code>sum_and_count(n)</code> מקבלת מספר שלם חיובי ומחזירה <b>שני ערכים</b>: סכום הספרות ומספר הספרות, בסדר הזה.`,
io: `sum_and_count(472)  →  (13, 3)`, starter: `def sum_and_count(n):
    pass
`,
tests: [{c: `sum_and_count(472)`, out: `(13, 3)`}, {c: `sum_and_count(5)`, out: `(5, 1)`}, {c: `sum_and_count(1000)`, out: `(1, 4)`}],
hints: [`שני צוברים באותה לולאה: סכום ומונה.`, `<code>return total, count</code>, עם פסיק בין הערכים.`],
solution: `def sum_and_count(n):
    total = 0
    count = 0
    while n > 0:
        total += n % 10
        count += 1
        n //= 10
    return total, count
`},
{id: `2.2.2`, level: 1, fn: true, title: `ממוצע ספרות`, statement: `<code>digits_avg(n)</code> מחזירה את ממוצע הספרות של n. <b>חובה לקרוא ל-<code>sum_and_count</code></b> מהתרגיל הקודם (העתיקו אותה לכאן), בלי לולאה בתוך digits_avg.`,
io: `digits_avg(472)   →  4.333333333333333
digits_avg(1000)  →  0.25`, starter: `def sum_and_count(n):
    pass

def digits_avg(n):
    pass
`,
tests: [{c: `digits_avg(472)`, out: `4.333333333333333`}, {c: `digits_avg(1000)`, out: `0.25`}, {c: `digits_avg(9)`, out: `9.0`}],
hints: [`<code>total, count = sum_and_count(n)</code>`, `<code>return total / count</code>`],
solution: `def sum_and_count(n):
    total = 0
    count = 0
    while n > 0:
        total += n % 10
        count += 1
        n //= 10
    return total, count

def digits_avg(n):
    total, count = sum_and_count(n)
    return total / count
`},
{id: `2.2.3`, level: 2, fn: true, title: `הראשוני הבא`, statement: `כתבו <code>is_prime(n)</code> (כמו בדוגמה של 2.1), ואז <code>next_prime(n)</code> שמחזירה את הראשוני הקטן ביותר שגדול ממש מ-n, בעזרת is_prime.`,
io: `next_prime(13)  →  17
next_prime(1)   →  2`, starter: `def is_prime(n):
    pass

def next_prime(n):
    pass
`,
tests: [{c: `next_prime(13)`, out: `17`}, {c: `next_prime(1)`, out: `2`}, {c: `next_prime(0)`, out: `2`}, {c: `next_prime(20)`, out: `23`}, {c: `next_prime(89)`, out: `97`}],
hints: [`מתחילים מ-<code>n + 1</code> ועולים כל עוד המספר לא ראשוני: <code>while not is_prime(k)</code>.`, `ב-next_prime אין שום בדיקת מחלקים. כל הבדיקה נמצאת בתוך is_prime.`],
solution: `def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

def next_prime(n):
    k = n + 1
    while not is_prime(k):
        k += 1
    return k
`},
{id: `2.2.4`, level: 2, fn: true, title: `מספרים ידידים`, statement: `a ו-b ידידים אם סכום המחלקים של a (בלי a עצמו) שווה ל-b, וסכום המחלקים של b שווה ל-a. כתבו <code>divisors_sum(n)</code>, ואז <code>are_friends(a, b)</code> שקוראת לה.`,
io: `divisors_sum(220)        →  284
are_friends(220, 284)    →  True`, starter: `def divisors_sum(n):
    pass

def are_friends(a, b):
    pass
`,
tests: [{c: `divisors_sum(220)`, out: `284`}, {c: `are_friends(220, 284)`, out: `True`}, {c: `are_friends(284, 220)`, out: `True`}, {c: `are_friends(1184, 1210)`, out: `True`}, {c: `are_friends(220, 285)`, out: `False`}, {c: `are_friends(10, 8)`, out: `False`}],
hints: [`divisors_sum זה תרגיל 1.2.3, כפונקציה.`, `are_friends היא שורה אחת: שני תנאים עם and. שים לב ל-10 ו-8: התנאי הראשון מתקיים, והשני לא.`],
solution: `def divisors_sum(n):
    total = 0
    for d in range(1, n):
        if n % d == 0:
            total += d
    return total

def are_friends(a, b):
    return divisors_sum(a) == b and divisors_sum(b) == a
`},
{id: `2.2.5`, level: 3, fn: true, title: `ראשוניים תאומים`, statement: `ראשוניים תאומים הם שני ראשוניים שההפרש ביניהם 2, כמו 11 ו-13. כתבו <code>twin_count(a, b)</code> שמחזירה כמה זוגות <code>(p, p + 2)</code> של ראשוניים תאומים יש כך ש-<code>a &lt;= p</code> ו-<code>p + 2 &lt;= b</code>. השתמשו ב-is_prime.`,
io: `twin_count(1, 20)  →  4      (3,5) (5,7) (11,13) (17,19)`, starter: `def is_prime(n):
    pass

def twin_count(a, b):
    pass
`,
tests: [{c: `twin_count(1, 20)`, out: `4`}, {c: `twin_count(1, 4)`, out: `0`}, {c: `twin_count(3, 5)`, out: `1`}, {c: `twin_count(1, 100)`, out: `8`}],
hints: [`עוברים על p מ-a עד <code>b - 2</code> כולל: <code>range(a, b - 1)</code>.`, `זוג נספר כש-<code>is_prime(p) and is_prime(p + 2)</code>.`],
solution: `def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

def twin_count(a, b):
    count = 0
    for p in range(a, b - 1):
        if is_prime(p) and is_prime(p + 2):
            count += 1
    return count
`}],
quiz: [
{q: `מה יודפס?`, code: `def f(n):
    return n + 1, n * 2

a, b = f(5)
print(b, a)`, options: [`6 10`, `10 6`, `(6, 10)`, `שגיאה`], answer: 1, explain: `a מקבל 6 ו-b מקבל 10, לפי הסדר ב-return. ההדפסה היא b ואז a.`},
{q: `מה יודפס?`, code: `def f(n):
    return n + 1, n * 2

x = f(3)
print(x)`, options: [`4`, `4 6`, `(4, 6)`, `שגיאה`], answer: 2, explain: `משתנה אחד מקבל את שני הערכים יחד, כזוג אחד בסוגריים.`},
{q: `מה יודפס?`, code: `def double(x):
    return x * 2

def quad(x):
    return double(double(x))

print(quad(3))`, options: [`6`, `9`, `12`, `81`], answer: 2, explain: `קודם double(3) = 6, ואז double(6) = 12.`},
{q: `במבחן, סעיף ב' צריך את מה שסעיף א' מחשב. מה עושים?`, code: ``, options: [`מעתיקים את הקוד של א'`, `קוראים לפונקציה של א'`, `כותבים את שניהם ב-main`, `פותרים בלי א'`], answer: 1, explain: `קוראים לפונקציה של סעיף א'. שכפול הקוד מקבל 0, גם אם הוא עובד. ומותר להניח שא' עובדת.`},
{q: `מה יקרה?`, code: `def sq(x):
    print(x * x)

def total(a, b):
    return sq(a) + sq(b)

print(total(2, 3))`, options: [`יודפס 13`, `4, 9, ואז 13`, `4, 9, ואז שגיאה`, `שגיאה לפני כל הדפסה`], answer: 2, explain: `sq מדפיסה 4 ואז 9, אבל מחזירה None. החיבור None + None נותן TypeError.`}]},

{id: `2.3`, week: 2, title: `פרמטרים: מיקום, שם וברירת מחדל`,
one: `פרמטר הוא השם בהגדרה, וארגומנט הוא הערך ששולחים בקריאה. פייתון משייך ארגומנטים לפרמטרים לפי הסדר או לפי השם, ופרמטר עם ברירת מחדל מותר לא לשלוח בכלל.`,
definition: `
<pre class='code'>def power(base, exp=2):           # exp has a default value
    res = 1
    for i in range(exp):
        res *= base
    return res

power(3)                 # 9    exp missing: takes the default 2
power(2, 5)              # 32   by position: base=2, exp=5
power(2, exp=3)          # 8    position, then name
power(exp=3, base=2)     # 8    all by name: order doesn't matter</pre>
<ul>
<li><b>לפי מיקום:</b> הארגומנט הראשון הולך לפרמטר הראשון, השני לשני.</li>
<li><b>לפי שם:</b> <code>exp=3</code>. כך הסדר לא משנה, ואפשר לדלג על פרמטר באמצע שיש לו ברירת מחדל.</li>
<li><b>ברירת מחדל:</b> <code>exp=2</code> בהגדרה. אם לא שולחים ערך, הפונקציה לוקחת אותה.</li>
<li><b>כלל 1 (בהגדרה):</b> פרמטרים עם ברירת מחדל באים אחרי כל אלה שבלעדיה. <code>def f(a, b=1)</code> תקין, <code>def f(a=1, b)</code> שגיאה.</li>
<li><b>כלל 2 (בקריאה):</b> ארגומנטים לפי מיקום באים לפני אלה שלפי שם. <code>f(1, b=2)</code> תקין, <code>f(b=2, 1)</code> שגיאה.</li>
</ul>`,
visual: `
<p>מי מקבל מה, עבור <code>def f(a, b=2, c=3)</code>:</p>
<table class='tt'><thead><tr><th>call</th><th>a</th><th>b</th><th>c</th></tr></thead><tbody>
<tr><td>f(1)</td><td>1</td><td>2</td><td>3</td></tr>
<tr><td>f(1, 5)</td><td>1</td><td class='t'>5</td><td>3</td></tr>
<tr><td>f(1, c=9)</td><td>1</td><td>2</td><td class='t'>9</td></tr>
<tr><td>f(c=0, a=4)</td><td class='t'>4</td><td>2</td><td class='t'>0</td></tr>
<tr><td>f(b=1)</td><td colspan='3'>TypeError: a is missing</td></tr>
<tr><td>f(a=1, 5)</td><td colspan='3'>SyntaxError: position after name</td></tr>
</tbody></table>
<p>בשורה השלישית: לפי מיקום אי אפשר "לדלג" על b כדי להגיע ל-c, אבל לפי שם אפשר.</p>`,
steps: [
`<b>ארגומנטים לפי מיקום</b> משייכים משמאל לימין לפרמטרים הראשונים.`,
`<b>ארגומנטים לפי שם</b>: כל אחד הולך לפרמטר עם אותו שם.`,
`<b>מה שנשאר בלי ערך</b> לוקח את ברירת המחדל.`,
`<b>נשאר פרמטר בלי ערך ובלי ברירת מחדל?</b> זו שגיאה.`,
`<b>כשאתה כותב פונקציה:</b> ערך שכמעט תמיד זהה מקבל ברירת מחדל, ושמים אותו בסוף.`],
example: `
<p class='ex-q'>פונקציה שמחזירה ברכה. ברירות המחדל: 'Hello' ו-'!'.</p>
<pre class='code'>def greet(name, greeting='Hello', end='!'):
    return f'{greeting}, {name}{end}'

print(greet('Dana'))                  # Hello, Dana!
print(greet('Dana', 'Hi'))            # Hi, Dana!
print(greet('Dana', end='?'))         # Hello, Dana?
print(greet(end='.', name='Avi'))     # Hello, Avi.</pre>
<p>בשורה השלישית רוצים לשנות רק את end. לפי מיקום היינו חייבים לשלוח גם greeting, ולפי שם פשוט מדלגים עליו.</p>`,
mistake: `
<p><b>ברירת מחדל לפני פרמטר רגיל:</b> <code>def f(a=1, b)</code> היא שגיאה. מעבירים את כל מי שיש לו ברירת מחדל לסוף: <code>def f(b, a=1)</code>.</p>
<p><b>מיקום אחרי שם:</b> <code>power(base=2, 3)</code> היא שגיאה. קודם אלה שלפי מיקום: <code>power(2, exp=3)</code>.</p>
<p><b>סדר הפוך לפי מיקום:</b> <code>power(3, 2)</code> הוא 9 ו-<code>power(2, 3)</code> הוא 8. במיקום, הסדר הוא המשמעות. כשלא בטוחים, שולחים לפי שם.</p>
<p><b>שם פרמטר שלא קיים:</b> <code>power(2, e=3)</code> נותן TypeError. השם בקריאה חייב להיות בדיוק השם מההגדרה.</p>`,
patterns: `
<ul>
<li><b>לבוחן:</b> "מה יודפס" עם ברירות מחדל ושמות נפתר בדיוק כמו בטבלה שלמעלה: מי מקבל מה, ומתי זו שגיאה.</li>
<li><b>במבחן החתימה נתונה.</b> אם יש בה ברירת מחדל, הבודק עשוי לקרוא לפונקציה גם בלי הפרמטר הזה, ולכן אסור לשנות או למחוק אותה.</li>
<li>הבדיקות כאן קוראות לפונקציות גם לפי שם (<code>power(exp=3, base=2)</code>), ולכן שמות הפרמטרים חייבים להיות בדיוק כמו בשאלה.</li>
</ul>`,
exercises: [
{id: `2.3.1`, level: 1, fn: true, title: `חזקה עם ברירת מחדל`, statement: `<code>power(base, exp=2)</code> מחזירה את base בחזקת exp. אם לא שולחים exp, מעלים בריבוע. בלי <code>**</code>, עם לולאה.`,
io: `power(3)              →  9
power(2, 5)           →  32
power(exp=3, base=2)  →  8`, starter: `def power(base, exp=2):
    pass
`,
tests: [{c: `power(3)`, out: `9`}, {c: `power(2, 5)`, out: `32`}, {c: `power(exp=3, base=2)`, out: `8`}, {c: `power(7, 0)`, out: `1`}],
hints: [`צובר מכפלה שמתחיל מ-1, ולולאה של exp סיבובים.`, `ברירת המחדל כתובה כבר בחתימה. לא צריך לבדוק אם exp נשלח.`],
solution: `def power(base, exp=2):
    res = 1
    for i in range(exp):
        res *= base
    return res
`},
{id: `2.3.2`, level: 1, fn: true, exact: true, title: `שורה של תווים`, statement: `<code>make_line(n, ch='*')</code> מחזירה מחרוזת של n פעמים התו ch.`,
io: `make_line(3)       →  '***'
make_line(4, '#')  →  '####'`, starter: `def make_line(n, ch='*'):
    pass
`,
tests: [{c: `make_line(3)`, out: `'***'`}, {c: `make_line(4, '#')`, out: `'####'`}, {c: `make_line(0)`, out: `''`}, {c: `make_line(ch='-', n=2)`, out: `'--'`}],
hints: [`כפל מחרוזת במספר (יחידה 1.4).`],
solution: `def make_line(n, ch='*'):
    return ch * n
`},
{id: `2.3.3`, level: 2, fn: true, title: `כמה פעמים מופיעה ספרה`, statement: `<code>count_digit(n, d=0)</code> מחזירה כמה פעמים הספרה d מופיעה ב-n (n אי-שלילי). בלי d, סופרים אפסים. במספר 0 יש אפס אחד.`,
io: `count_digit(1002003)     →  4
count_digit(1002003, 2)  →  1`, starter: `def count_digit(n, d=0):
    pass
`,
tests: [{c: `count_digit(1002003)`, out: `4`}, {c: `count_digit(1002003, 2)`, out: `1`}, {c: `count_digit(777, 7)`, out: `3`}, {c: `count_digit(0)`, out: `1`}, {c: `count_digit(5)`, out: `0`}],
hints: [`מונה + פירוק ספרות. סופרים כש-<code>n % 10 == d</code>.`, `n = 0 הוא מקרה מיוחד: הלולאה לא רצה. החזר 1 אם d הוא 0, אחרת 0.`],
solution: `def count_digit(n, d=0):
    if n == 0:
        if d == 0:
            return 1
        return 0
    count = 0
    while n > 0:
        if n % 10 == d:
            count += 1
        n //= 10
    return count
`},
{id: `2.3.4`, level: 2, fn: true, title: `סכום כפולות`, statement: `<code>sum_divisible(n, k=3)</code> מחזירה את סכום המספרים בין 1 ל-n (כולל) שמתחלקים ב-k.`,
io: `sum_divisible(10)     →  18     (3 + 6 + 9)
sum_divisible(10, 5)  →  15`, starter: `def sum_divisible(n, k=3):
    pass
`,
tests: [{c: `sum_divisible(10)`, out: `18`}, {c: `sum_divisible(10, 5)`, out: `15`}, {c: `sum_divisible(k=2, n=6)`, out: `12`}, {c: `sum_divisible(2)`, out: `0`}],
hints: [`אפשר לבדוק כל מספר עם <code>%</code>, או לקפוץ ישר בכפולות: <code>range(k, n + 1, k)</code>.`],
solution: `def sum_divisible(n, k=3):
    total = 0
    for i in range(k, n + 1, k):
        total += i
    return total
`},
{id: `2.3.5`, level: 3, fn: true, exact: true, title: `שעון`, statement: `<code>clock(minutes, h24=True)</code> מקבלת מספר דקות מחצות (0 עד 1439) ומחזירה מחרוזת שעה. אם h24 אמת: <code>'HH:MM'</code> עם אפס מוביל בשעות ובדקות. אחרת: <code>'h:MM am'</code> או <code>'h:MM pm'</code>, כש-0 בלילה הוא 12 am ו-12 בצהריים הוא 12 pm. (זה הצד ההפוך של שאלה 2 ב-2026 X.)`,
io: `clock(75)          →  '01:15'
clock(810, False)  →  '1:30 pm'
clock(30, h24=False)  →  '12:30 am'`, starter: `def clock(minutes, h24=True):
    pass
`,
tests: [{c: `clock(75)`, out: `'01:15'`}, {c: `clock(1439)`, out: `'23:59'`}, {c: `clock(0)`, out: `'00:00'`}, {c: `clock(810, False)`, out: `'1:30 pm'`}, {c: `clock(30, h24=False)`, out: `'12:30 am'`}, {c: `clock(720, False)`, out: `'12:00 pm'`}],
hints: [`<code>h = minutes // 60</code>, <code>m = minutes % 60</code>.`, `אפס מוביל: אם <code>m &lt; 10</code>, הדקות הן <code>'0' + str(m)</code>. אותו דבר לשעות במצב 24.`, `במצב am/pm: לפני 12 זה am, אחרת pm. השעה היא <code>h % 12</code>, ואם יצא 0 כותבים 12.`],
solution: `def clock(minutes, h24=True):
    h = minutes // 60
    m = minutes % 60
    if m < 10:
        mm = '0' + str(m)
    else:
        mm = str(m)
    if h24:
        if h < 10:
            return '0' + str(h) + ':' + mm
        return str(h) + ':' + mm
    if h < 12:
        part = 'am'
    else:
        part = 'pm'
    h = h % 12
    if h == 0:
        h = 12
    return f'{h}:{mm} {part}'
`}],
quiz: [
{q: `מה יודפס?`, code: `def f(a, b=2, c=3):
    return a + b * c

print(f(1), f(1, c=10))`, options: [`7 21`, `9 13`, `7 13`, `שגיאה`], answer: 0, explain: `f(1) = 1 + 2*3 = 7. ב-f(1, c=10) רק c משתנה: 1 + 2*10 = 21.`},
{q: `עבור <code>def f(a, b=2)</code>, איזו קריאה היא שגיאה?`, code: ``, options: [`f(1)`, `f(b=5, a=1)`, `f(a=1, 5)`, `f(1, 5)`], answer: 2, explain: `ארגומנט לפי מיקום (5) לא יכול לבוא אחרי ארגומנט לפי שם.`},
{q: `איזו הגדרה תקינה?`, code: ``, options: [`def f(a=1, b):`, `def f(a, b=1, c):`, `def f(a, b=1, c=2):`, `def f(a=1, b, c=2):`], answer: 2, explain: `כל הפרמטרים עם ברירת מחדל חייבים לבוא אחרי כל אלה שבלעדיה.`},
{q: `מה יודפס?`, code: `def show(x, y=0):
    return x - y

print(show(y=3, x=10))`, options: [`-7`, `7`, `10`, `שגיאה`], answer: 1, explain: `לפי שם הסדר לא משנה: x = 10, y = 3, ולכן 10 - 3 = 7.`},
{q: `מה יודפס?`, code: `def g(n, times=2):
    return str(n) * times

print(g(5), g(5, 3))`, options: [`10 15`, `55 555`, `5 5`, `55 15`], answer: 1, explain: `str(5) היא המחרוזת '5', וכפל מחרוזת חוזר עליה: '55' ו-'555'.`}]},

{id: `2.4`, week: 2, title: `משתנה מקומי וגלובלי, ומעקב אחרי קוד`,
one: `משתנה שנוצר בתוך פונקציה (כולל הפרמטרים) קיים רק בתוכה, ורק בזמן שהיא רצה. השמה בתוך פונקציה לא משנה משתנה שבחוץ. רוצים שערך יצא החוצה? <code>return</code>.`,
definition: `
<pre class='code'>message = 'Hello'           # global: created outside any function
num = 5

def show():
    num = 8                 # a NEW local num; the global stays 5
    print(message, num)     # reading a global is fine

show()                      # Hello 8
print(num)                  # 5</pre>
<ul>
<li><b>מקומי (local):</b> כל משתנה שמקבל ערך בתוך הפונקציה, וגם הפרמטרים שלה. הוא נוצר בקריאה ונעלם כשהיא מסתיימת. מחוץ לפונקציה השם שלו לא קיים (NameError).</li>
<li><b>גלובלי (global):</b> נוצר מחוץ לכל פונקציה. פונקציה יכולה <b>לקרוא</b> אותו, אבל השמה לאותו שם בתוך הפונקציה יוצרת משתנה מקומי חדש, והגלובלי לא משתנה.</li>
<li><b><code>global num</code></b> בתחילת הפונקציה אומר שההשמה משנה את הגלובלי. כמעט אף פעם לא צריך את זה: הדרך הרגילה היא <code>return</code> והשמה בחוץ (<code>num = f()</code>).</li>
<li><b>פרמטר מקבל עותק של הערך.</b> <code>n //= 10</code> בתוך הפונקציה לא משנה את המשתנה ששלחו בקריאה.</li>
</ul>`,
visual: `
<p>מעקב אחרי קוד עם פונקציה. כל עמודה היא משתנה, ומשתנים של הפונקציה מסומנים בנפרד, כי הם חיים רק בזמן הקריאה:</p>
<pre class='code'>x = 5
def change(x):
    x = x + 1
    return x
y = change(x)
print(x, y)</pre>
<table class='tt'><thead><tr><th>step</th><th>x (global)</th><th>y (global)</th><th>x (in change)</th></tr></thead><tbody>
<tr><td>x = 5</td><td>5</td><td>–</td><td>–</td></tr>
<tr><td>call change(5)</td><td>5</td><td>–</td><td>5</td></tr>
<tr><td>x = x + 1</td><td>5</td><td>–</td><td class='t'>6</td></tr>
<tr><td>return 6</td><td>5</td><td class='t'>6</td><td>(gone)</td></tr>
<tr><td>print</td><td colspan='3'>5 6</td></tr></tbody></table>
<p>שני משתנים בשם x, בשתי "קופסאות" נפרדות. השינוי קרה רק בקופסה של הפונקציה.</p>`,
steps: [
`<b>מתחילים מהשורה הראשונה מחוץ לפונקציות.</b> קוד בתוך הגדרה לא רץ עד שקוראים לו.`,
`<b>בכל קריאה</b> פותחים עמודה חדשה למשתנים של הפונקציה, ומציבים בפרמטרים את הערכים שנשלחו.`,
`<b>בכל השמה בתוך פונקציה</b> שואלים: יש <code>global</code> לשם הזה? אם אין, המשתנה מקומי והגלובלי לא זז.`,
`<b>ב-return</b> חוזרים לשורה של הקריאה עם הערך. אם הערך לא נשמר במשתנה (<code>f(x)</code> לבד), הוא הולך לאיבוד. בלי return, הערך הוא None.`,
`<b>הדפסות מתוך פונקציה</b> קורות בזמן הקריאה, ולכן לפני ההדפסה של השורה שקראה לה.`],
example: `
<p class='ex-q'>מה יודפס?</p>
<pre class='code'>count = 0

def add_one(count):
    count += 1
    return count

def main():
    total = 10
    add_one(total)
    print(total)             # 10
    total = add_one(total)
    print(total)             # 11
    print(count)             # 0

main()</pre>
<p>הקריאה הראשונה חישבה 11 וזרקה אותו, כי התוצאה לא נשמרה. הקריאה השנייה שמרה אותו. ה-count הגלובלי לא השתנה אף פעם: בתוך add_one, count הוא הפרמטר, משתנה מקומי שרק במקרה יש לו אותו שם.</p>`,
mistake: `
<p><b>להשתמש בחוץ במשתנה שנוצר בפנים:</b> <code>print(total)</code> אחרי הפונקציה נותן NameError. מחזירים ושומרים: <code>total = f(...)</code>.</p>
<p><b>לחשוב שהפונקציה שינתה את המשתנה של מי שקרא:</b> <code>n //= 10</code> בפנים משנה רק את העותק.</p>
<p><b>להגדיל משתנה גלובלי מתוך פונקציה:</b></p>
<pre class='code'>count = 0
def inc():
    count += 1      # UnboundLocalError</pre>
<p>ההשמה הופכת את count למקומי בכל הפונקציה, ולכן <code>count + 1</code> מנסה לקרוא משתנה מקומי שעוד אין לו ערך. הפתרון: פרמטר ו-return, כלומר <code>count = inc(count)</code>.</p>`,
patterns: `
<ul>
<li><b>לבוחן:</b> שאלות מעקב בנויות בדיוק על זה: פונקציה שמשנה פרמטר, תוצאה שלא נשמרה, משתנה באותו שם בפנים ובחוץ. המבחן הקצר למטה עובר על כל המקרים.</li>
<li><b>במבחן לא משתמשים ב-global.</b> כל מה שהפונקציה מחשבת יוצא ב-<code>return</code>, וכל מה שהיא צריכה נכנס בפרמטרים.</li>
<li><b>"אסור לשנות את הרשימה"</b> (2025 X שאלה 3) קשור לנושא, אבל ברשימות זה עובד אחרת: הן לא מועתקות. נגיע לזה בפרק 3.</li>
</ul>`,
exercises: [
{id: `2.4.1`, level: 1, fn: true, title: `תקנו: סכום ספרות`, statement: `הקוד בעורך אמור להגדיר <code>add_digits(n)</code> שמחזירה את סכום הספרות, אבל יש בו שתי בעיות. לחצו "בדיקה", קראו את השגיאה ותקנו. בלי <code>global</code>.`,
io: `add_digits(472)  →  13`, starter: `total = 0

def add_digits(n):
    while n > 0:
        total = total + n % 10
        n //= 10
`,
tests: [{c: `add_digits(472)`, out: `13`}, {c: `add_digits(5)`, out: `5`}, {c: `add_digits(1000)`, out: `1`}],
hints: [`UnboundLocalError: ההשמה ל-total בתוך הפונקציה הופכת אותו למקומי, ואז <code>total + ...</code> קורא אותו לפני שיש לו ערך. אתחל אותו <b>בתוך</b> הפונקציה.`, `הבעיה השנייה: אין return, ולכן הפונקציה מחזירה None.`],
solution: `def add_digits(n):
    total = 0
    while n > 0:
        total = total + n % 10
        n //= 10
    return total
`},
{id: `2.4.2`, level: 2, fn: true, title: `תקנו: ספרות זוגיות`, statement: `<code>count_even(n)</code> אמורה להחזיר כמה ספרות זוגיות יש במספר חיובי n, אבל היא מחזירה תשובות שגויות. עקבו ביד על 2468 לפני שמשנים משהו, ומצאו את שתי הבעיות.`,
io: `count_even(2468)  →  4
count_even(1234)  →  2`, starter: `def count_even(n):
    while n > 0:
        count = 0
        if n % 10 % 2 == 0:
            count += 1
        n //= 10
        return count
`,
tests: [{c: `count_even(2468)`, out: `4`}, {c: `count_even(135)`, out: `0`}, {c: `count_even(1234)`, out: `2`}, {c: `count_even(8)`, out: `1`}],
hints: [`מה קורה ל-count בתחילת כל סיבוב? איפה צריך לאפס אותו?`, `באיזה סיבוב מגיעים ל-return? בדוק את ההזחה שלו.`],
solution: `def count_even(n):
    count = 0
    while n > 0:
        if n % 10 % 2 == 0:
            count += 1
        n //= 10
    return count
`},
{id: `2.4.3`, level: 2, fn: true, title: `מספר פלינדרום`, statement: `כתבו <code>reverse_num(n)</code> שמחזירה את המספר ההפוך (1200 → 21), ואז <code>is_palindrome_num(n)</code> שמחזירה האם n זהה להפוך שלו, בעזרת reverse_num. בלי מחרוזות.`,
io: `reverse_num(1200)         →  21
is_palindrome_num(12321)  →  True`, starter: `def reverse_num(n):
    pass

def is_palindrome_num(n):
    pass
`,
tests: [{c: `reverse_num(1200)`, out: `21`}, {c: `is_palindrome_num(12321)`, out: `True`}, {c: `is_palindrome_num(1231)`, out: `False`}, {c: `is_palindrome_num(7)`, out: `True`}, {c: `is_palindrome_num(10)`, out: `False`}],
hints: [`reverse_num זה תרגיל 1.3.1, כפונקציה.`, `is_palindrome_num היא שורה אחת: <code>return reverse_num(n) == n</code>. ה-n בתוך reverse_num משתנה, אבל ה-n של is_palindrome_num לא, כי הפרמטר הוא עותק.`],
solution: `def reverse_num(n):
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    return rev

def is_palindrome_num(n):
    return reverse_num(n) == n
`}],
quiz: [
{q: `מה יודפס?`, code: `x = 1
def f():
    x = 2
    return x

print(f(), x)`, options: [`2 1`, `2 2`, `1 1`, `1 2`], answer: 0, explain: `בתוך f נוצר x מקומי עם 2, והוא מוחזר. ה-x הגלובלי נשאר 1.`},
{q: `מה יודפס?`, code: `x = 1
def f():
    global x
    x = 2

f()
print(x)`, options: [`1`, `2`, `None`, `שגיאה`], answer: 1, explain: `עם global, ההשמה משנה את המשתנה הגלובלי.`},
{q: `מה יודפס?`, code: `def f(n):
    n = n * 3
    return n

n = 4
f(n)
print(n)`, options: [`4`, `12`, `None`, `שגיאה`], answer: 0, explain: `הפונקציה שינתה את העותק שלה. התוצאה 12 הוחזרה אבל לא נשמרה, ולכן n בחוץ נשאר 4.`},
{q: `מה יקרה?`, code: `def f():
    y = 7

f()
print(y)`, options: [`יודפס 7`, `יודפס None`, `יודפס 0`, `NameError`], answer: 3, explain: `y מקומי ל-f, והוא נעלם כשהפונקציה מסתיימת. בחוץ השם y לא קיים.`},
{q: `מה יודפס?`, code: `a = 10
def f(b):
    return a + b

print(f(5))`, options: [`5`, `15`, `NameError`, `None`], answer: 1, explain: `קריאה של משתנה גלובלי מתוך פונקציה מותרת. רק השמה אליו יוצרת משתנה מקומי.`},
{q: `מה יודפס?`, code: `def f(s):
    s += '!'
    return s

word = 'hi'
new = f(word)
print(word, new)`, options: [`hi! hi!`, `hi hi!`, `hi hi`, `hi! hi`], answer: 1, explain: `s הוא עותק מקומי. word לא משתנה, ו-new מקבל את מה שהוחזר.`}]}
);
DATA.glossary.push(
[`פונקציה`, `function def`, `בלוק קוד עם שם שמקבל ערכים ומחזיר תוצאה. מוגדרת עם <code>def</code>, ורצה רק כשקוראים לה.`, `2.1`],
[`return`, `return ערך מוחזר`, `שולח ערך חזרה למקום הקריאה ועוצר את הפונקציה מיד, גם באמצע לולאה.`, `2.1`],
[`None`, `None`, `מה שפונקציה בלי return מחזירה. <code>x = print(5)</code> נותן x שהוא None.`, `2.1`],
[`print מול return`, `print return`, `print מראה למסך, return מוסר לקוד. רק ערך מוחזר אפשר לשמור ולחשב איתו.`, `2.1`],
[`return מוקדם`, `early return`, `"האם קיים": return True כשנמצא, return False אחרי הלולאה. בלי דגל ובלי break.`, `2.1`],
[`פונקציית עזר`, `helper`, `פונקציה קטנה עם תפקיד אחד, שפונקציה אחרת קוראת לה.`, `2.2`],
[`סעיף ב' קורא לא'`, `part b calls part a`, `במבחן: שכפול הקוד במקום קריאה = 0 לסעיף. מותר להניח שא' עובדת.`, `2.2`],
[`החזרת כמה ערכים`, `tuple return a, b`, `<code>return a, b</code> ומקבלים <code>x, y = f()</code>. משתנה אחד מקבל זוג <code>(a, b)</code>.`, `2.2`],
[`פרמטר`, `parameter`, `השם בסוגריים של ההגדרה. משתנה מקומי שמקבל את הערך מהקריאה.`, `2.3`],
[`ארגומנט`, `argument`, `הערך ששולחים בקריאה.`, `2.3`],
[`ארגומנט לפי שם`, `keyword argument`, `<code>f(exp=3)</code>. הסדר לא משנה. בא אחרי ארגומנטים לפי מיקום.`, `2.3`],
[`ברירת מחדל`, `default value`, `<code>def f(a, b=1)</code>: אם לא שולחים b, הוא 1. בא אחרי פרמטרים בלי ברירת מחדל.`, `2.3`],
[`משתנה מקומי`, `local scope`, `נוצר בתוך פונקציה ונעלם בסופה. בחוץ: NameError.`, `2.4`],
[`משתנה גלובלי`, `global`, `נוצר מחוץ לפונקציות. מותר לקרוא אותו בפנים. לשנות אותו אפשר רק עם <code>global</code>, ובמבחן לא עושים את זה.`, `2.4`],
[`UnboundLocalError`, `UnboundLocalError`, `<code>count += 1</code> בתוך פונקציה על משתנה גלובלי: ההשמה הופכת אותו למקומי שעוד אין לו ערך.`, `2.4`]
);
DATA.cheat.push({week: 2, title: `פרק 2א · פונקציות`, html: `
<div class='cs-block'><h4>פונקציות</h4>
<pre>def f(a, b=1):    defaults last
    return x      stops f at once
no return → None  print ≠ return
lo, hi = f(n)     return lo, hi
f(1, b=2) ok      f(b=2, 1) error</pre></div>
<div class='cs-block'><h4>מבנה ומעקב</h4>
<pre>exists: return True in loop, False after
part b calls part a (copy = 0)
tests only in main()
assign in f → new local (global x)
param = copy; f(x) alone loses result</pre></div>`});
