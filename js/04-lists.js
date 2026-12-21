/* ===== week 3: lists (matches course chapter 10, VPL assignment 7) ===== */
DATA.units.push(
{id: `3.1`, week: 3, title: `רשימה: אינדקס, מעבר וצבירה`,
one: `רשימה היא שורה של תאים ממוספרים מ-0. ניגשים לתא לפי המספר שלו (<code>lst[i]</code>), עוברים על כולם בלולאה, ואוספים תשובה כמו שעשינו עם ספרות, רק שעכשיו הנתונים כבר מחכים בתאים.`,
definition: `
<pre class='code'>lst = [7, 3, 9, 4, 6]
lst[0]          # 7    first
lst[-1]         # 6    last (negative = from the end)
len(lst)        # 5    last index is len - 1
lst[2] = 0      # cells can be changed: [7, 3, 0, 4, 6]
lst.append(8)   # adds at the end: [7, 3, 0, 4, 6, 8]
9 in lst        # False   (True/False: is it there?)
new = []        # empty list, ready to be built</pre>
<p><b>שתי דרכים לעבור על רשימה</b>, וחשוב לבחור נכון:</p>
<pre class='code'>for x in lst:              # x = the value. simple, but no position
    total += x

for i in range(len(lst)):  # i = the position, lst[i] = the value
    if lst[i] == target:
        return i</pre>
<ul>
<li><b><code>for x in lst</code></b> מתאים כשרק הערכים חשובים: סכום, ספירה, "האם קיים".</li>
<li><b><code>for i in range(len(lst))</code></b> חובה כשצריך את <b>המיקום</b>: להחזיר אינדקס, להסתכל על השכן (יחידה 3.2), או לשנות תא.</li>
<li><b>רשימה כמונה:</b> <code>counts = [0] * 10</code> נותן עשרה מונים. <code>counts[d] += 1</code> סופר את הספרה d. כך בונים היסטוגרמה בלי עשרה משתנים.</li>
<li><b>בניית רשימה חדשה:</b> מתחילים מ-<code>[]</code> ומוסיפים עם <code>append</code>, בדיוק כמו בניית מחרוזת ב-1.3.</li>
<li><code>sum</code>, <code>max</code>, <code>min</code>, <code>len</code> מותרים, אלא אם השאלה אוסרת. כדאי לדעת לכתוב כל אחד מהם בלולאה, כי במבחן לפעמים צריך גרסה עם תנאי ("סכום רק של הזוגיים").</li>
</ul>`,
visual: `
<svg viewBox='0 0 640 175' class='viz' role='img' aria-label='רשימה עם אינדקסים חיוביים ושליליים'><g direction='ltr'>
<text x='30' y='40' font-size='13' class='muted'>index</text>
<text x='30' y='92' font-size='13' class='muted'>lst</text>
<text x='30' y='144' font-size='13' class='muted'>negative</text>
<g class='mono' font-size='15' text-anchor='middle'>
<text x='165' y='40'>0</text><text x='255' y='40'>1</text><text x='345' y='40'>2</text><text x='435' y='40'>3</text><text x='525' y='40'>4</text>
<text x='165' y='144'>-5</text><text x='255' y='144'>-4</text><text x='345' y='144'>-3</text><text x='435' y='144'>-2</text><text x='525' y='144'>-1</text>
</g>
<g><rect x='125' y='56' width='80' height='56' rx='6' class='b2'/><rect x='215' y='56' width='80' height='56' rx='6' class='b2'/><rect x='305' y='56' width='80' height='56' rx='6' class='b2'/><rect x='395' y='56' width='80' height='56' rx='6' class='b2'/><rect x='485' y='56' width='80' height='56' rx='6' class='b2'/></g>
<g class='mono' font-size='24' text-anchor='middle'><text x='165' y='93'>7</text><text x='255' y='93'>3</text><text x='345' y='93'>9</text><text x='435' y='93'>4</text><text x='525' y='93'>6</text></g>
<text x='345' y='170' font-size='13' text-anchor='middle' class='mono'>len(lst) = 5   →   valid i: 0..4   →   lst[5] is IndexError</text>
</g></svg>
<p>לכל תא שני "שמות": מההתחלה (0 עד 4) ומהסוף (-1 עד -5). <code>lst[-1]</code> הוא תמיד האחרון, בלי לחשב <code>len(lst) - 1</code>. אבל <code>lst[5]</code> לא קיים, ופייתון זורק IndexError.</p>`,
steps: [
`<b>מה מחזירים?</b> מספר (ספירה, סכום), אינדקס, True/False, או רשימה חדשה. זה קובע את האתחול: <code>0</code>, <code>-1</code>, דגל, או <code>[]</code>.`,
`<b>צריך את המיקום?</b> אם כן, <code>for i in range(len(lst))</code> ועובדים עם <code>lst[i]</code>. אם לא, <code>for x in lst</code>.`,
`<b>בגוף הלולאה:</b> תנאי על הערך, ועדכון של המונה, הצובר או הרשימה (<code>new.append(...)</code>).`,
`<b>אחרי הלולאה:</b> <code>return</code>. "האם קיים" מחזיר True מתוך הלולאה, ו-False אחריה (2.1).`,
`<b>בדוק רשימה ריקה</b> <code>[]</code> ורשימה עם איבר אחד. מה קורה אז לחלוקה, ל-<code>lst[0]</code>, למקסימום?`],
example: `
<p class='ex-q'>פונקציה שמקבלת רשימת ציונים ומחזירה רשימה חדשה עם האינדקסים של מי שנכשל (מתחת ל-56).</p>
<pre class='code'>def failed_positions(grades):
    result = []
    for i in range(len(grades)):     # we need the position, so range(len)
        if grades[i] &lt; 56:
            result.append(i)
    return result

print(failed_positions([80, 40, 90, 55]))   # [1, 3]
print(failed_positions([]))                 # []</pre>
<p>שים לב למה שמוחזר: <b>מיקומים</b>, לא ציונים. לכן <code>append(i)</code> ולא <code>append(grades[i])</code>. ברשימה ריקה הלולאה לא רצה, ומוחזרת רשימה ריקה, וזה בדיוק מה שצריך.</p>`,
mistake: `
<p><b>לשנות את x ולחשוב שהרשימה השתנתה:</b></p>
<pre class='code'>for x in lst:
    x = x * 2          # changes only the copy in x, lst stays the same

for i in range(len(lst)):
    lst[i] = lst[i] * 2    # this one changes the list</pre>
<p><b>range(len(lst) + 1)</b> או <code>lst[len(lst)]</code>: האינדקס האחרון הוא <code>len(lst) - 1</code>. התאים נגמרים לפני len.</p>
<p><b>לבלבל ערך ומיקום:</b> ב-<code>for x in lst</code>, ה-x הוא ערך. <code>lst[x]</code> הוא לרוב באג (או IndexError).</p>`,
patterns: `
<ul>
<li><b>מטלה 7 בקורס</b> (היסטוגרמה, רשימת מראה) היא בדיוק היחידה הזו: רשימה כמונה, ושני אינדקסים מהקצוות.</li>
<li><b>כמעט כל שאלה 3 ו-4 במבחן</b> בנויה על מעבר ברשימה עם אינדקס: חלון סביב אינדקס (2024 X), מרחק מהקצוות (2024 Y), רשימת מילונים (2025–2026).</li>
<li><b>"החזירו רשימה" ו"רשימה ריקה אם אין"</b> מופיעים בכל שנה. מתחילים מ-<code>[]</code>, ואז המקרה הריק מטופל לבד.</li>
</ul>`,
exercises: [
{id: `3.1.1`, level: 1, fn: true, title: `כמה זוגיים`, statement: `<code>count_even(lst)</code> מחזירה כמה מספרים זוגיים יש ברשימה.`,
io: `count_even([4, 7, 10, 3, 0])  →  3
count_even([])                →  0`, starter: `def count_even(lst):
    pass
`,
tests: [{c: `count_even([4, 7, 10, 3, 0])`, out: `3`}, {c: `count_even([])`, out: `0`}, {c: `count_even([1, 3, 5])`, out: `0`}, {c: `count_even([-2, 2])`, out: `2`}],
hints: [`כאן המיקום לא חשוב: <code>for x in lst</code>.`, `מונה מ-0, ומוסיפים 1 כש-<code>x % 2 == 0</code>.`],
solution: `def count_even(lst):
    count = 0
    for x in lst:
        if x % 2 == 0:
            count += 1
    return count
`},
{id: `3.1.2`, level: 1, fn: true, title: `ממוצע`, statement: `<code>average(lst)</code> מחזירה את הממוצע של המספרים ברשימה. לרשימה ריקה מחזירה <code>0</code>.`,
io: `average([80, 90, 85])  →  85.0
average([])            →  0`, starter: `def average(lst):
    pass
`,
tests: [{c: `average([80, 90, 85])`, out: `85.0`}, {c: `average([])`, out: `0`}, {c: `average([1, 2])`, out: `1.5`}, {c: `average([-4])`, out: `-4.0`}],
hints: [`מותר <code>sum(lst)</code> ו-<code>len(lst)</code>.`, `מה קורה אם מחלקים ב-<code>len([])</code>? בדוק את הרשימה הריקה <b>לפני</b> החלוקה.`],
solution: `def average(lst):
    if len(lst) == 0:
        return 0
    return sum(lst) / len(lst)
`},
{id: `3.1.3`, level: 2, fn: true, title: `כל המיקומים`, statement: `<code>positions(lst, x)</code> מחזירה רשימה חדשה של כל האינדקסים שבהם x מופיע, לפי הסדר. אם x לא מופיע, מחזירה רשימה ריקה.`,
io: `positions([5, 2, 5, 5, 1], 5)  →  [0, 2, 3]
positions([1, 2], 9)           →  []`, starter: `def positions(lst, x):
    pass
`,
tests: [{c: `positions([5, 2, 5, 5, 1], 5)`, out: `[0, 2, 3]`}, {c: `positions([1, 2], 9)`, out: `[]`}, {c: `positions([], 1)`, out: `[]`}, {c: `positions([7], 7)`, out: `[0]`}],
hints: [`צריך מיקומים, אז <code>for i in range(len(lst))</code>.`, `<code>result = []</code> לפני הלולאה, ו-<code>result.append(i)</code> כש-<code>lst[i] == x</code>.`],
solution: `def positions(lst, x):
    result = []
    for i in range(len(lst)):
        if lst[i] == x:
            result.append(i)
    return result
`},
{id: `3.1.4`, level: 2, fn: true, title: `היסטוגרמה של ספרות`, statement: `<code>digit_counts(n)</code> מקבלת מספר שלם אי-שלילי ומחזירה רשימה באורך 10: בתא d נמצא כמה פעמים הספרה d מופיעה ב-n. ב-0 יש ספרה אחת (0). בלי מחרוזות.`,
io: `digit_counts(1223)  →  [0, 1, 2, 1, 0, 0, 0, 0, 0, 0]`, starter: `def digit_counts(n):
    pass
`,
tests: [{c: `digit_counts(1223)`, out: `[0, 1, 2, 1, 0, 0, 0, 0, 0, 0]`}, {c: `digit_counts(0)`, out: `[1, 0, 0, 0, 0, 0, 0, 0, 0, 0]`}, {c: `digit_counts(9090)`, out: `[2, 0, 0, 0, 0, 0, 0, 0, 0, 2]`}, {c: `digit_counts(7)`, out: `[0, 0, 0, 0, 0, 0, 0, 1, 0, 0]`}],
hints: [`<code>counts = [0] * 10</code> נותן עשרה מונים מאופסים.`, `פירוק ספרות כמו ב-1.1: <code>d = n % 10</code>, ואז <code>counts[d] += 1</code>. הספרה עצמה היא האינדקס.`, `ומה עם n = 0? הלולאה <code>while n &gt; 0</code> לא נכנסת.`],
solution: `def digit_counts(n):
    counts = [0] * 10
    if n == 0:
        counts[0] = 1
    while n > 0:
        counts[n % 10] += 1
        n //= 10
    return counts
`},
{id: `3.1.5`, level: 2, fn: true, title: `רשימת מראה`, statement: `<code>is_mirror(lst)</code> מחזירה <code>True</code> אם הרשימה נקראת אותו דבר מההתחלה ומהסוף (פלינדרום), ו-<code>False</code> אחרת. בלי slicing ובלי <code>reverse</code>: השוו תאים עם שני אינדקסים.`,
io: `is_mirror([1, 2, 3, 2, 1])  →  True
is_mirror([1, 2, 2, 3])     →  False`, starter: `def is_mirror(lst):
    pass
`,
tests: [{c: `is_mirror([1, 2, 3, 2, 1])`, out: `True`}, {c: `is_mirror([1, 2, 2, 3])`, out: `False`}, {c: `is_mirror([4, 4])`, out: `True`}, {c: `is_mirror([])`, out: `True`}, {c: `is_mirror([1, 2, 1, 1])`, out: `False`}],
hints: [`התא i צריך להיות שווה לתא שעומד מולו: <code>lst[len(lst) - 1 - i]</code>.`, `מספיק לבדוק עד האמצע: <code>range(len(lst) // 2)</code>.`, `"האם כולם": <code>return False</code> ברגע שזוג לא שווה, <code>return True</code> אחרי הלולאה.`],
solution: `def is_mirror(lst):
    n = len(lst)
    for i in range(n // 2):
        if lst[i] != lst[n - 1 - i]:
            return False
    return True
`},
{id: `3.1.6`, level: 3, exam: true, fn: true, title: `מובילים (שני סעיפים)`, statement: `<b>סעיף א':</b> <code>count_greater_after(lst, i)</code> מחזירה כמה איברים <b>אחרי</b> האינדקס i גדולים ממש מ-<code>lst[i]</code>. מניחים ש-i חוקי.<br><b>סעיף ב':</b> <code>leaders(lst)</code> מחזירה רשימה חדשה של כל הערכים שאין אחריהם אף ערך גדול מהם, לפי הסדר ברשימה. <b>סעיף ב' חייב לקרוא לסעיף א'</b>, כמו במבחן. האיבר האחרון הוא תמיד מוביל.`,
io: `count_greater_after([16, 17, 4, 3, 5, 2], 2)  →  1     (only 5)
leaders([16, 17, 4, 3, 5, 2])                 →  [17, 5, 2]
leaders([])                                   →  []`, starter: `def count_greater_after(lst, i):
    pass


def leaders(lst):
    pass
`,
tests: [{c: `count_greater_after([16, 17, 4, 3, 5, 2], 2)`, out: `1`}, {c: `count_greater_after([16, 17, 4, 3, 5, 2], 5)`, out: `0`}, {c: `count_greater_after([1, 5, 2, 7], 0)`, out: `3`}, {c: `leaders([16, 17, 4, 3, 5, 2])`, out: `[17, 5, 2]`}, {c: `leaders([])`, out: `[]`}, {c: `leaders([3, 3, 1])`, out: `[3, 3, 1]`}, {c: `leaders([1, 2, 3])`, out: `[3]`}],
hints: [`בסעיף א' הלולאה מתחילה <b>אחרי</b> i: <code>range(i + 1, len(lst))</code>.`, `בסעיף ב': לכל אינדקס i, הוא מוביל אם <code>count_greater_after(lst, i) == 0</code>. אל תכתוב שוב את הלולאה של סעיף א'.`, `<code>[3, 3, 1]</code>: "גדול ממש", ולכן 3 שווה ל-3 לא מבטל את הראשון.`],
solution: `def count_greater_after(lst, i):
    count = 0
    for j in range(i + 1, len(lst)):
        if lst[j] > lst[i]:
            count += 1
    return count


def leaders(lst):
    result = []
    for i in range(len(lst)):
        if count_greater_after(lst, i) == 0:
            result.append(lst[i])
    return result
`}],
quiz: [
{q: `מה יודפס?`, code: `lst = [10, 20, 30, 40]
print(lst[-1] + lst[1])`, options: [`50`, `60`, `70`, `IndexError`], answer: 1, explain: `<code>lst[-1]</code> הוא האחרון (40), ו-<code>lst[1]</code> הוא השני (20). ביחד 60.`},
{q: `מה יודפס?`, code: `lst = [1, 2, 3]
for x in lst:
    x = x * 10
print(lst)`, options: [`[10, 20, 30]`, `[1, 2, 3]`, `[]`, `שגיאה`], answer: 1, explain: `x מקבל עותק של כל ערך. השמה ל-x לא נוגעת ברשימה. כדי לשנות צריך <code>lst[i] = ...</code>.`},
{q: `מה יודפס?`, code: `lst = [4, 5]
lst.append(6)
lst.append(lst[0])
print(len(lst), lst[-1])`, options: [`3 6`, `4 4`, `4 6`, `3 4`], answer: 1, explain: `אחרי שני append הרשימה היא <code>[4, 5, 6, 4]</code>: ארבעה איברים, והאחרון הוא 4.`},
{q: `מה יקרה?`, code: `lst = [3, 6, 9]
for i in range(len(lst) + 1):
    print(lst[i])`, options: [`3 6 9`, `3 6 9 ואז IndexError`, `IndexError מיד`, `3 6 9 3`], answer: 1, explain: `<code>range(4)</code> נותן גם i = 3, ו-<code>lst[3]</code> לא קיים. שלושת הערכים מודפסים ואז השגיאה.`},
{q: `מה יודפס?`, code: `counts = [0] * 3
for x in [2, 0, 2, 2]:
    counts[x] += 1
print(counts)`, options: [`[1, 0, 3]`, `[3, 0, 1]`, `[2, 0, 2, 2]`, `[0, 0, 0]`], answer: 0, explain: `הערך הוא האינדקס של המונה: 0 מופיע פעם אחת, 1 אף פעם, ו-2 שלוש פעמים.`}]},

{id: `3.2`, week: 3, title: `שכנים, זוגות צמודים וחלונות`,
one: `הרבה שאלות רשימה הן על <b>יחסים בין תאים סמוכים</b>: האם עולה, האם שווה לשכן, מה הסכום סביב תא. הכול נשען על דבר אחד: לדעת בדיוק עד איפה מותר לאינדקס ללכת.`,
definition: `
<pre class='code'># pairs: i and i + 1  → stop one before the end
for i in range(len(lst) - 1):
    if lst[i + 1] &gt; lst[i]: ...

# both neighbours: i - 1 and i + 1 → skip both ends
for i in range(1, len(lst) - 1):
    if lst[i] &gt; lst[i - 1] and lst[i] &gt; lst[i + 1]: ...

# a window of k on each side of i, clipped to the list
start = max(0, i - k)
end = min(len(lst) - 1, i + k)
for j in range(start, end + 1): ...</pre>
<ul>
<li><b>הטווח נקבע לפי האינדקס הכי רחוק שנוגעים בו.</b> אם הגוף קורא ל-<code>lst[i + 1]</code>, ה-i האחרון חייב להיות <code>len - 2</code>, ולכן <code>range(len(lst) - 1)</code>.</li>
<li><b>מלכודת של פייתון:</b> <code>lst[i - 1]</code> כש-i הוא 0 <b>לא</b> נותן שגיאה. הוא נותן את <code>lst[-1]</code>, האיבר האחרון. הקוד רץ ומחזיר תשובה שגויה בשקט.</li>
<li><b>חלון:</b> קודם מחשבים את הגבולות, ואז רצים ביניהם. <code>max(0, ...)</code> ו-<code>min(len - 1, ...)</code> "חותכים" את החלון בקצוות.</li>
<li><b>slicing</b> חותך בלי שגיאות: <code>lst[a:b]</code> נותן את התאים a עד b-1, ואם b גדול מהאורך פשוט נעצר בסוף. <code>sum(lst[a:b])</code> הוא סכום של קטע.</li>
<li><b>רצף (run):</b> ספירה של כמה תאים צמודים ברציפות מקיימים משהו, עם <code>cur</code> ו-<code>best</code>, כמו ב-1.2.5, רק שהערך הקודם הוא <code>lst[i - 1]</code>.</li>
</ul>`,
visual: `
<svg viewBox='0 0 640 190' class='viz' role='img' aria-label='חלון ברוחב 2 סביב אינדקס 1 נחתך בקצה'><g direction='ltr'>
<g class='mono' font-size='14' text-anchor='middle'>
<text x='95' y='30'>0</text><text x='175' y='30'>1</text><text x='255' y='30'>2</text><text x='335' y='30'>3</text><text x='415' y='30'>4</text><text x='495' y='30'>5</text><text x='575' y='30'>6</text></g>
<rect x='55' y='40' width='240' height='70' rx='10' fill='var(--emk)' stroke='var(--em)' stroke-width='2'/>
<rect x='-25' y='44' width='70' height='62' rx='6' fill='none' stroke='var(--bad)' stroke-width='2' stroke-dasharray='5 4'/>
<g><rect x='60' y='48' width='70' height='54' rx='6' class='b2'/><rect x='140' y='48' width='70' height='54' rx='6' class='b2' stroke='var(--em)' stroke-width='3'/><rect x='220' y='48' width='70' height='54' rx='6' class='b2'/><rect x='300' y='48' width='70' height='54' rx='6' class='b2'/><rect x='380' y='48' width='70' height='54' rx='6' class='b2'/><rect x='460' y='48' width='70' height='54' rx='6' class='b2'/><rect x='540' y='48' width='70' height='54' rx='6' class='b2'/></g>
<g class='mono' font-size='22' text-anchor='middle'><text x='95' y='83'>5</text><text x='175' y='83'>8</text><text x='255' y='83'>2</text><text x='335' y='83'>9</text><text x='415' y='83'>1</text><text x='495' y='83'>4</text><text x='575' y='83'>7</text></g>
<text x='10' y='130' font-size='12' class='mono'>i-2 = -1</text>
<text x='175' y='130' font-size='13' text-anchor='middle' class='mono'>i = 1, k = 2</text>
<text x='320' y='160' font-size='14' text-anchor='middle' class='mono'>start = max(0, 1-2) = 0    end = min(6, 1+2) = 3</text>
<text x='320' y='182' font-size='14' text-anchor='middle' class='mono'>window = 5 + 8 + 2 + 9 = 24</text>
</g></svg>
<p>החלון של <code>k = 2</code> סביב i = 1 היה אמור להתחיל ב-<code>-1</code>, תא שלא קיים (המסגרת המקווקוות). <code>max(0, ...)</code> חותך אותו ל-0. בלי החיתוך, <code>lst[-1]</code> היה מכניס לסכום את ה-7 מהסוף, בלי שום הודעת שגיאה.</p>`,
steps: [
`<b>רשום אילו אינדקסים הגוף נוגע בהם:</b> רק <code>i</code>? גם <code>i + 1</code>? גם <code>i - 1</code>? גם <code>i ± k</code>?`,
`<b>גזור מזה את הטווח:</b> <code>i + 1</code> → עד <code>len - 1</code> (לא כולל). <code>i - 1</code> → מתחילים מ-1. חלון → חותכים עם <code>max</code> ו-<code>min</code>.`,
`<b>בדוק את הסיבוב הראשון והאחרון ביד:</b> הצב את ה-i הראשון ואת האחרון, ובדוק שכל אינדקס בגוף בין 0 ל-<code>len - 1</code>.`,
`<b>רשימה קצרה:</b> מה קורה כשיש 0 או 1 איברים? <code>range(len(lst) - 1)</code> נותן אז טווח ריק, וזה בדרך כלל בדיוק מה שצריך.`,
`<b>אם יש שני סעיפים:</b> סעיף א' מטפל בתא אחד (חלון סביב i), וסעיף ב' רץ על כל התאים וקורא לו.`],
example: `
<p class='ex-q'>פונקציה שמחזירה כמה פעמים ברשימה יש "שבירת כיוון": תא שגדול משני השכנים שלו, או קטן משניהם.</p>
<pre class='code'>def turns(lst):
    count = 0
    for i in range(1, len(lst) - 1):        # touches i - 1 and i + 1
        up = lst[i] &gt; lst[i - 1] and lst[i] &gt; lst[i + 1]
        down = lst[i] &lt; lst[i - 1] and lst[i] &lt; lst[i + 1]
        if up or down:
            count += 1
    return count

print(turns([1, 3, 2, 4, 4]))   # 2   (3 is a peak, 2 is a valley)
print(turns([5, 6]))            # 0   (no middle cells at all)</pre>
<p>הטווח <code>range(1, len(lst) - 1)</code> מדלג על שני הקצוות, כי לקצה יש רק שכן אחד. ב-<code>[5, 6]</code> הטווח הוא <code>range(1, 1)</code>, ריק, והתשובה 0 יוצאת לבד.</p>`,
mistake: `
<p><b>לשכוח את ה-<code>- 1</code> בזוגות:</b></p>
<pre class='code'>for i in range(len(lst)):
    if lst[i] == lst[i + 1]:    # last round: lst[len] → IndexError</pre>
<p><b>להתחיל מ-0 עם <code>lst[i - 1]</code>:</b> אין שגיאה, אבל ב-i = 0 משווים את הראשון לאחרון. הבאג הזה שקט, ולכן מסוכן במבחן: הקוד "עובד" על הדוגמה ונופל בבדיקות.</p>
<p><b>חלון בלי חיתוך:</b> <code>range(i - k, i + k + 1)</code> בלי <code>max</code> ו-<code>min</code> נותן אינדקסים שליליים (בלי שגיאה) או גדולים מדי (עם שגיאה).</p>`,
patterns: `
<ul>
<li><b>חלון סביב אינדקס</b> הוא שאלה 3 של 2024 X (30 נקודות): סעיף א' לתא אחד, וסעיף ב' לכל התאים. "קצוות הרשימה" הוא בדיוק החיתוך של היחידה הזו.</li>
<li><b>זוגות צמודים</b> הם שאלת הרקורסיה של 2024 X ו-2024 Y. כאן כותבים אותן בלולאה, ובפרק 6 נהפוך את אותה לולאה לרקורסיה עם אינדקס.</li>
<li><b>רצפים עוקבים</b> (2026 Y) ו<b>קטעים בין אפסים</b> (2025 Y) הם "רצף" על רשימה, שבפרק 4 עובר לסריקה של מטריצה.</li>
</ul>`,
exercises: [
{id: `3.2.1`, level: 1, fn: true, title: `כמה עליות`, statement: `<code>count_rises(lst)</code> מחזירה בכמה מקומות איבר גדול ממש מהאיבר שלפניו.`,
io: `count_rises([1, 3, 2, 5, 5, 6])  →  3`, starter: `def count_rises(lst):
    pass
`,
tests: [{c: `count_rises([1, 3, 2, 5, 5, 6])`, out: `3`}, {c: `count_rises([])`, out: `0`}, {c: `count_rises([4])`, out: `0`}, {c: `count_rises([3, 2, 1])`, out: `0`}, {c: `count_rises([1, 2, 3])`, out: `2`}],
hints: [`זוגות צמודים: <code>lst[i]</code> ו-<code>lst[i + 1]</code>. עד איפה i יכול להגיע?`, `<code>range(len(lst) - 1)</code>. ברשימה ריקה או עם איבר אחד הטווח ריק.`],
solution: `def count_rises(lst):
    count = 0
    for i in range(len(lst) - 1):
        if lst[i + 1] > lst[i]:
            count += 1
    return count
`},
{id: `3.2.2`, level: 1, fn: true, title: `רשימת הפרשים`, statement: `<code>diffs(lst)</code> מחזירה רשימה חדשה של ההפרשים בין כל איבר לאיבר שלפניו (<code>lst[i + 1] - lst[i]</code>). האורך שלה קטן באחד מהמקור. לרשימה עם פחות משני איברים מחזירה <code>[]</code>.`,
io: `diffs([3, 7, 7, 2])  →  [4, 0, -5]`, starter: `def diffs(lst):
    pass
`,
tests: [{c: `diffs([3, 7, 7, 2])`, out: `[4, 0, -5]`}, {c: `diffs([5])`, out: `[]`}, {c: `diffs([])`, out: `[]`}, {c: `diffs([0, 10])`, out: `[10]`}],
hints: [`אותו טווח כמו בתרגיל הקודם, ובמקום מונה: <code>result.append(...)</code>.`],
solution: `def diffs(lst):
    result = []
    for i in range(len(lst) - 1):
        result.append(lst[i + 1] - lst[i])
    return result
`},
{id: `3.2.3`, level: 2, fn: true, title: `פסגות`, statement: `<code>peaks(lst)</code> מחזירה רשימה של האינדקסים של כל ה"פסגות": תאים שאינם בקצה, וגדולים ממש משני השכנים שלהם.`,
io: `peaks([1, 4, 2, 6, 6, 3, 8, 1])  →  [1, 6]`, starter: `def peaks(lst):
    pass
`,
tests: [{c: `peaks([1, 4, 2, 6, 6, 3, 8, 1])`, out: `[1, 6]`}, {c: `peaks([9, 1, 9])`, out: `[]`}, {c: `peaks([1, 2])`, out: `[]`}, {c: `peaks([0, 5, 0, 5, 0])`, out: `[1, 3]`}],
hints: [`הגוף נוגע ב-<code>i - 1</code> וב-<code>i + 1</code>, ולכן <code>range(1, len(lst) - 1)</code>.`, `שים לב: 6, 6 הם לא פסגה, כי צריך "גדול ממש" מהשכן. ואת 9 בקצוות לא בודקים בכלל.`],
solution: `def peaks(lst):
    result = []
    for i in range(1, len(lst) - 1):
        if lst[i] > lst[i - 1] and lst[i] > lst[i + 1]:
            result.append(i)
    return result
`},
{id: `3.2.4`, level: 2, fn: true, title: `הרצף השווה הארוך`, statement: `<code>longest_same_run(lst)</code> מחזירה את האורך של הרצף הארוך ביותר של איברים צמודים <b>שווים</b>. לרשימה ריקה מחזירה 0.`,
io: `longest_same_run([4, 4, 1, 1, 1, 4])  →  3
longest_same_run([2, 3])              →  1`, starter: `def longest_same_run(lst):
    pass
`,
tests: [{c: `longest_same_run([4, 4, 1, 1, 1, 4])`, out: `3`}, {c: `longest_same_run([2, 3])`, out: `1`}, {c: `longest_same_run([])`, out: `0`}, {c: `longest_same_run([7, 7, 7])`, out: `3`}, {c: `longest_same_run([1, 2, 2])`, out: `2`}],
hints: [`זה תרגיל 1.2.5 על רשימה: <code>cur</code> לרצף הנוכחי ו-<code>best</code> לשיא. השכן הקודם הוא <code>lst[i - 1]</code>, ולכן מתחילים מ-1.`, `הרשימה הריקה מטופלת לפני הלולאה. אחרת <code>cur = best = 1</code>.`, `בדוק שבירת שיא אחרי <b>כל</b> עדכון, אחרת הרצף האחרון (<code>[1, 2, 2]</code>) לא נספר.`],
solution: `def longest_same_run(lst):
    if len(lst) == 0:
        return 0
    cur = 1
    best = 1
    for i in range(1, len(lst)):
        if lst[i] == lst[i - 1]:
            cur += 1
        else:
            cur = 1
        if cur > best:
            best = cur
    return best
`},
{id: `3.2.5`, level: 3, exam: true, fn: true, title: `החלון הכבד (שני סעיפים)`, statement: `<b>סעיף א':</b> <code>window_sum(lst, i, k)</code> מחזירה את סכום האיברים מ-<code>i - k</code> עד <code>i + k</code> (כולל), רק אלה שנמצאים בתוך הרשימה. מניחים ש-i חוקי ו-k אי-שלילי.<br><b>סעיף ב':</b> <code>heaviest_center(lst, k)</code> מחזירה את האינדקס שסכום החלון סביבו הוא הגדול ביותר. בשוויון מחזירים את האינדקס <b>הקטן</b>. לרשימה ריקה מחזירים <code>-1</code>. <b>חייב לקרוא לסעיף א'</b>.`,
io: `window_sum([5, 8, 2, 9, 1, 4, 7], 1, 2)  →  24
window_sum([5, 8, 2, 9, 1, 4, 7], 6, 1)  →  11
heaviest_center([5, 8, 2, 9, 1, 4, 7], 1) →  2     (8 + 2 + 9 = 19)`, starter: `def window_sum(lst, i, k):
    pass


def heaviest_center(lst, k):
    pass
`,
tests: [{c: `window_sum([5, 8, 2, 9, 1, 4, 7], 1, 2)`, out: `24`}, {c: `window_sum([5, 8, 2, 9, 1, 4, 7], 6, 1)`, out: `11`}, {c: `window_sum([5, 8, 2, 9, 1, 4, 7], 3, 0)`, out: `9`}, {c: `window_sum([1, 2, 3], 1, 10)`, out: `6`}, {c: `heaviest_center([5, 8, 2, 9, 1, 4, 7], 1)`, out: `2`}, {c: `heaviest_center([], 3)`, out: `-1`}, {c: `heaviest_center([1, 1, 1, 1], 1)`, out: `1`}, {c: `heaviest_center([4, 0, 0, 0, 4], 0)`, out: `0`}],
hints: [`סעיף א': <code>start = max(0, i - k)</code>, <code>end = min(len(lst) - 1, i + k)</code>, ואז לולאה עד <code>end + 1</code>.`, `סעיף ב' הוא "מקסימום לפי מדד" (יחידה 3.3): המדד של אינדקס i הוא <code>window_sum(lst, i, k)</code>. מאתחלים לפי אינדקס 0.`, `בשוויון שומרים את הקטן, ולכן מעדכנים רק ב-<code>&gt;</code>. בדוק <code>[1, 1, 1, 1]</code>: לאינדקסים 1 ו-2 יש חלון של 3, ולקצוות רק 2.`],
solution: `def window_sum(lst, i, k):
    start = max(0, i - k)
    end = min(len(lst) - 1, i + k)
    total = 0
    for j in range(start, end + 1):
        total += lst[j]
    return total


def heaviest_center(lst, k):
    if len(lst) == 0:
        return -1
    best_i = 0
    best = window_sum(lst, 0, k)
    for i in range(1, len(lst)):
        s = window_sum(lst, i, k)
        if s > best:
            best = s
            best_i = i
    return best_i
`}],
quiz: [
{q: `מה יקרה?`, code: `lst = [2, 2, 5]
count = 0
for i in range(len(lst)):
    if lst[i] == lst[i + 1]:
        count += 1
print(count)`, options: [`1`, `2`, `IndexError`, `0`], answer: 2, explain: `ב-i = 2 בודקים <code>lst[3]</code>, שלא קיים. (ה-count כבר היה 1, אבל ההדפסה לא מגיעה.) הטווח הנכון: <code>range(len(lst) - 1)</code>.`},
{q: `מה יודפס?`, code: `lst = [7, 1, 2, 3]
i = 0
print(lst[i - 1])`, options: [`IndexError`, `7`, `3`, `None`], answer: 2, explain: `<code>lst[-1]</code> הוא האחרון, 3. אין שגיאה, וזה בדיוק מה שהופך את הבאג הזה לשקט.`},
{q: `מה יודפס?`, code: `lst = [5, 8, 2, 9]
print(lst[1:3], lst[2:10])`, options: [`[8, 2] [2, 9]`, `[8, 2, 9] [2, 9]`, `[8, 2] IndexError`, `[5, 8, 2] [2, 9]`], answer: 0, explain: `<code>[1:3]</code> נותן את התאים 1 ו-2. slicing לא נותן שגיאה כשהסוף גדול מהאורך: הוא פשוט נעצר בסוף הרשימה.`},
{q: `כמה סיבובים רצה הלולאה, עבור lst = [4, 6]?`, code: `for i in range(1, len(lst) - 1):
    ...`, options: [`0`, `1`, `2`, `שגיאה`], answer: 0, explain: `<code>range(1, 1)</code> ריק. לרשימה בת שני איברים אין תא אמצעי, ולכן אין מה לבדוק.`},
{q: `מה יודפס?`, code: `lst = [3, 1, 4, 1, 5]
i, k = 4, 2
start = max(0, i - k)
end = min(len(lst) - 1, i + k)
print(start, end)`, options: [`2 6`, `2 4`, `0 4`, `2 5`], answer: 1, explain: `<code>i - k = 2</code>, ו-<code>i + k = 6</code> נחתך לאינדקס האחרון, 4.`}]},

{id: `3.3`, week: 3, title: `מקסימום, מינימום ושוויון לפי מדד`,
one: `"מצא את הכי..." היא אולי השאלה הנפוצה ביותר במבחן. האלגוריתם תמיד זהה: מחזיקים את <b>הטוב ביותר עד עכשיו</b> ואת המיקום שלו, ומעדכנים רק כשמוצאים משהו טוב יותר. כל הקושי הוא בפרטים: מה מחזירים, איך מאתחלים, ומה עושים בשוויון.`,
definition: `
<pre class='code'>def index_of_max(lst):
    if len(lst) == 0:
        return -1                # agreed answer for "none"
    best_i = 0                   # start from the first, not from 0 as a value
    for i in range(1, len(lst)):
        if lst[i] &gt; lst[best_i]:   # &gt; keeps the FIRST on a tie
            best_i = i           #  &gt;= would keep the LAST
    return best_i</pre>
<ul>
<li><b>מחזיקים אינדקס, לא רק ערך.</b> מהאינדקס תמיד אפשר להגיע לערך (<code>lst[best_i]</code>), ולא להפך. אם השאלה מבקשת ערך, מחזירים <code>lst[best_i]</code> בסוף.</li>
<li><b>מאתחלים לפי האיבר הראשון.</b> <code>best = 0</code> נכשל ברשימה של מספרים שליליים. לפני זה בודקים שהרשימה לא ריקה.</li>
<li><b>שוויון:</b> "הראשון" → <code>&gt;</code>. "האחרון" → <code>&gt;=</code>. "כולם" → קודם מוצאים את המקסימום, ואז מעבר שני שאוסף את כל מי ששווה לו.</li>
<li><b>מקסימום לפי מדד:</b> לפעמים משווים לא את הערך עצמו אלא משהו שמחושב ממנו: סכום ספרות, מרחק, סכום חלון. מחשבים את המדד בפונקציית עזר, ושומרים גם את המדד הטוב ביותר וגם את מי שהשיג אותו.</li>
<li><b>מובנות:</b> <code>max(lst)</code>, <code>min(lst)</code>, <code>lst.index(x)</code> (המיקום הראשון של x) ו-<code>lst.count(x)</code>. על רשימה ריקה <code>max</code> נותן ValueError, ו-<code>index</code> נותן ValueError אם x לא קיים.</li>
</ul>`,
visual: `
<p>מעקב אחרי <code>index_of_max([3, 7, 2, 7, 5])</code>, עם <code>&gt;</code> ועם <code>&gt;=</code>:</p>
<table class='tt'><thead><tr><th>i</th><th>lst[i]</th><th>best_i with &gt;</th><th>best_i with &gt;=</th></tr></thead><tbody>
<tr><td>start</td><td>3</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>7</td><td class='t'>1</td><td class='t'>1</td></tr>
<tr><td>2</td><td>2</td><td>1</td><td>1</td></tr>
<tr><td>3</td><td>7</td><td>1 (7 &gt; 7? no)</td><td class='t'>3 (7 &gt;= 7)</td></tr>
<tr><td>4</td><td>5</td><td>1</td><td>3</td></tr>
</tbody></table>
<p>אותו קוד, תו אחד שונה, ותשובה אחרת: 1 מול 3. לכן בכל שאלת מקסימום מחפשים במשפט את המילים "הראשון" או "האחרון", ואם אין, לא משנה מה בוחרים.</p>`,
steps: [
`<b>קרא מה מחזירים:</b> את הערך, את האינדקס, או רשימה של כולם? ומה מחזירים כשאין (<code>-1</code>, <code>None</code>, <code>[]</code>)?`,
`<b>מצא את חוק השוויון</b> בניסוח: "הראשון" → <code>&gt;</code>, "האחרון" → <code>&gt;=</code>, "כולם" → שני מעברים.`,
`<b>מה המדד?</b> אם משווים משהו מחושב, כתוב קודם פונקציה שמחשבת אותו לאיבר אחד (זה לרוב סעיף א').`,
`<b>אתחול:</b> טפל ברשימה ריקה, ואז <code>best_i = 0</code> ו-<code>best = measure(lst[0])</code>. הלולאה מתחילה מ-1.`,
`<b>בדוק</b> רשימה עם שוויון במקום הראשון, רשימה של שליליים, ואיבר אחד.`],
example: `
<p class='ex-q'>פונקציה שמחזירה את המספר ברשימה שסכום הספרות שלו הכי גדול. בשוויון, הראשון. לרשימה ריקה -1.</p>
<pre class='code'>def digit_sum(n):
    total = 0
    while n &gt; 0:
        total += n % 10
        n //= 10
    return total

def max_by_digit_sum(lst):
    if len(lst) == 0:
        return -1
    best_i = 0
    best = digit_sum(lst[0])
    for i in range(1, len(lst)):
        s = digit_sum(lst[i])
        if s &gt; best:            # strict: first one wins a tie
            best = s
            best_i = i
    return lst[best_i]          # the question asks for the value

print(max_by_digit_sum([91, 28, 59, 77]))   # 59   (sums: 10, 10, 14, 14)
print(max_by_digit_sum([]))                 # -1</pre>
<p>ל-59 ול-77 יש אותו סכום ספרות, 14. כשמגיעים ל-77, <code>14 &gt; 14</code> שקר, ולכן נשאר 59, הראשון. שים לב גם ש-<code>best</code> שומר את <b>המדד</b> (14), ו-<code>best_i</code> את <b>המיקום</b>. ההשוואה היא בין מדדים, אבל מה שמוחזר הוא הערך.</p>`,
mistake: `
<p><b>לאתחל ל-0:</b></p>
<pre class='code'>best = 0
for x in lst:
    if x &gt; best:
        best = x       # for [-5, -2, -9] returns 0, which is not even in the list</pre>
<p><b>להחזיר את הערך כשביקשו מיקום</b> (או להפך). בטבלת המעקב: אם שמרת רק ערך, כבר אין דרך לדעת מאיפה הוא בא.</p>
<p><b>"כולם" במעבר אחד בלי איפוס:</b> אם אוספים לרשימה את כל מי ששווה למקסימום הנוכחי, צריך לאפס אותה (<code>result = [i]</code>) כשנמצא מקסימום חדש. אחרת נשארים בה איברים מהמקסימום הישן.</p>`,
patterns: `
<ul>
<li><b>2024 Y שאלה 3:</b> סעיף א' מחשב מדד (מרחק מהקצוות) לערך אחד, וסעיף ב' מוצא את הערך עם המדד הקטן ביותר. בשוויון הראשון, ו-<code>-1</code> אם לא קיים. זה המבנה של תרגיל 3.3.5.</li>
<li><b>2025 Y שאלה 4:</b> המסעדה עם הממוצע הגבוה, בשוויון הראשונה. <b>2026 X שאלה 4:</b> הטיפולים הפופולריים, בשוויון <b>כולם</b> לפי הסדר. אותו אלגוריתם, על רשימת מילונים (פרק 5).</li>
<li><b>כמעט כל שאלה</b> מגדירה חוק שוויון וערך ל"לא קיים". מי שקורא אותם ראשונים חוסך את רוב הנקודות שהולכות לאיבוד.</li>
</ul>`,
exercises: [
{id: `3.3.1`, level: 1, fn: true, title: `מיקום המינימום`, statement: `<code>index_of_min(lst)</code> מחזירה את האינדקס של האיבר הקטן ביותר. בשוויון, הראשון. לרשימה ריקה <code>-1</code>. בלי <code>min</code> ובלי <code>index</code>.`,
io: `index_of_min([4, 1, 7, 1])  →  1
index_of_min([])            →  -1`, starter: `def index_of_min(lst):
    pass
`,
tests: [{c: `index_of_min([4, 1, 7, 1])`, out: `1`}, {c: `index_of_min([])`, out: `-1`}, {c: `index_of_min([-3, -8, -1])`, out: `1`}, {c: `index_of_min([5])`, out: `0`}, {c: `index_of_min([2, 2, 2])`, out: `0`}],
hints: [`<code>best_i = 0</code>, ובלולאה מ-1 משווים <code>lst[i] &lt; lst[best_i]</code>.`, `"הראשון" בשוויון → השוואה ממש (<code>&lt;</code>), לא <code>&lt;=</code>.`],
solution: `def index_of_min(lst):
    if len(lst) == 0:
        return -1
    best_i = 0
    for i in range(1, len(lst)):
        if lst[i] < lst[best_i]:
            best_i = i
    return best_i
`},
{id: `3.3.2`, level: 1, fn: true, title: `המקסימום האחרון`, statement: `<code>last_index_of_max(lst)</code> מחזירה את האינדקס של האיבר הגדול ביותר. אם הוא מופיע כמה פעמים, את המיקום <b>האחרון</b>. לרשימה ריקה <code>-1</code>.`,
io: `last_index_of_max([3, 7, 2, 7, 5])  →  3`, starter: `def last_index_of_max(lst):
    pass
`,
tests: [{c: `last_index_of_max([3, 7, 2, 7, 5])`, out: `3`}, {c: `last_index_of_max([])`, out: `-1`}, {c: `last_index_of_max([9, 1])`, out: `0`}, {c: `last_index_of_max([4, 4, 4])`, out: `2`}],
hints: [`זה הקוד של ההגדרה, עם תו אחד שונה. איזה?`],
solution: `def last_index_of_max(lst):
    if len(lst) == 0:
        return -1
    best_i = 0
    for i in range(1, len(lst)):
        if lst[i] >= lst[best_i]:
            best_i = i
    return best_i
`},
{id: `3.3.3`, level: 2, fn: true, title: `כל המקסימומים`, statement: `<code>all_max_positions(lst)</code> מחזירה רשימה של <b>כל</b> האינדקסים שבהם נמצא הערך הגדול ביותר, לפי הסדר. לרשימה ריקה <code>[]</code>.`,
io: `all_max_positions([3, 7, 2, 7, 5])  →  [1, 3]`, starter: `def all_max_positions(lst):
    pass
`,
tests: [{c: `all_max_positions([3, 7, 2, 7, 5])`, out: `[1, 3]`}, {c: `all_max_positions([])`, out: `[]`}, {c: `all_max_positions([-1, -1])`, out: `[0, 1]`}, {c: `all_max_positions([1, 5, 2])`, out: `[1]`}, {c: `all_max_positions([2, 2, 9])`, out: `[2]`}],
hints: [`הדרך הפשוטה: שני מעברים. קודם מוצאים את הערך הגדול (מותר <code>max</code>), ואז אוספים כל i ש-<code>lst[i]</code> שווה לו.`, `ברשימה ריקה <code>max</code> נותן שגיאה, אז בודקים לפני.`],
solution: `def all_max_positions(lst):
    if len(lst) == 0:
        return []
    biggest = max(lst)
    result = []
    for i in range(len(lst)):
        if lst[i] == biggest:
            result.append(i)
    return result
`},
{id: `3.3.4`, level: 2, fn: true, title: `השני בגודלו`, statement: `<code>second_largest(lst)</code> מקבלת רשימה של מספרים <b>אי-שליליים</b> ומחזירה את הערך הגדול ביותר שקטן ממש מהמקסימום. אם אין כזה (רשימה ריקה, או שכל הערכים שווים), מחזירה <code>-1</code>.`,
io: `second_largest([4, 9, 7, 9])  →  7
second_largest([5, 5])        →  -1`, starter: `def second_largest(lst):
    pass
`,
tests: [{c: `second_largest([4, 9, 7, 9])`, out: `7`}, {c: `second_largest([5, 5])`, out: `-1`}, {c: `second_largest([])`, out: `-1`}, {c: `second_largest([0, 3])`, out: `0`}, {c: `second_largest([1, 2, 3, 4])`, out: `3`}],
hints: [`מוצאים קודם את המקסימום.`, `אחר כך עוד מעבר: מקסימום רק מבין הערכים ש<b>שונים</b> ממנו. כי כל הערכים אי-שליליים, אפשר להתחיל את התוצאה מ-<code>-1</code>, וזה גם התשובה כשאין.`],
solution: `def second_largest(lst):
    if len(lst) == 0:
        return -1
    biggest = max(lst)
    second = -1
    for x in lst:
        if x != biggest and x > second:
            second = x
    return second
`},
{id: `3.3.5`, level: 3, exam: true, fn: true, title: `הערך הכי מפוזר (שני סעיפים)`, statement: `<b>סעיף א':</b> <code>spread(lst, x)</code> מחזירה את המרחק בין המופע <b>הראשון</b> למופע <b>האחרון</b> של x ברשימה (אינדקס אחרון פחות אינדקס ראשון). אם x מופיע פעם אחת המרחק 0. אם הוא לא מופיע, <code>-1</code>.<br><b>סעיף ב':</b> <code>most_spread(lst)</code> מחזירה את <b>הערך</b> עם ה-spread הגדול ביותר. בשוויון, הערך שמופיע ראשון ברשימה. לרשימה ריקה <code>-1</code>. <b>חייב לקרוא לסעיף א'</b>, ואסור לשנות את הרשימה.`,
io: `spread([4, 2, 4, 8, 2, 4], 4)  →  5
spread([4, 2, 4, 8, 2, 4], 8)  →  0
spread([4, 2, 4, 8, 2, 4], 7)  →  -1
most_spread([3, 1, 3, 1])      →  3`, starter: `def spread(lst, x):
    pass


def most_spread(lst):
    pass
`,
tests: [{c: `spread([4, 2, 4, 8, 2, 4], 4)`, out: `5`}, {c: `spread([4, 2, 4, 8, 2, 4], 8)`, out: `0`}, {c: `spread([4, 2, 4, 8, 2, 4], 7)`, out: `-1`}, {c: `spread([], 1)`, out: `-1`}, {c: `most_spread([4, 2, 4, 8, 2, 4])`, out: `4`}, {c: `most_spread([3, 1, 3, 1])`, out: `3`}, {c: `most_spread([5, 6, 7])`, out: `5`}, {c: `most_spread([])`, out: `-1`}, {c: `most_spread([1, 9, 2, 9, 1])`, out: `1`}],
hints: [`סעיף א': <code>first = -1</code>, ובלולאה: אם <code>lst[i] == x</code>, אז <code>last = i</code>, ו-first מתעדכן רק אם הוא עדיין -1.`, `סעיף ב': המדד של כל איבר הוא <code>spread(lst, lst[i])</code>. אתחול לפי אינדקס 0, ועדכון רק ב-<code>&gt;</code>, ואז הראשון מנצח בשוויון.`, `<code>[3, 1, 3, 1]</code>: ל-3 ול-1 יש spread של 2. 3 מופיע ראשון.`],
solution: `def spread(lst, x):
    first = -1
    last = -1
    for i in range(len(lst)):
        if lst[i] == x:
            if first == -1:
                first = i
            last = i
    if first == -1:
        return -1
    return last - first


def most_spread(lst):
    if len(lst) == 0:
        return -1
    best_i = 0
    best = spread(lst, lst[0])
    for i in range(1, len(lst)):
        s = spread(lst, lst[i])
        if s > best:
            best = s
            best_i = i
    return lst[best_i]
`}],
quiz: [
{q: `מה יודפס?`, code: `lst = [-4, -2, -7]
best = 0
for x in lst:
    if x > best:
        best = x
print(best)`, options: [`-2`, `0`, `-7`, `-4`], answer: 1, explain: `אף איבר לא גדול מ-0, ולכן best נשאר 0, ערך שבכלל לא ברשימה. מאתחלים לפי <code>lst[0]</code>.`},
{q: `מה יודפס?`, code: `lst = [5, 9, 9, 1]
b = 0
for i in range(1, len(lst)):
    if lst[i] >= lst[b]:
        b = i
print(b)`, options: [`1`, `2`, `9`, `3`], answer: 1, explain: `<code>&gt;=</code> מעדכן גם בשוויון, ולכן נשאר המיקום האחרון של 9, שהוא 2.`},
{q: `מה יודפס?`, code: `lst = [3, 8, 1, 8]
print(lst.index(max(lst)), lst.count(8))`, options: [`1 2`, `3 2`, `8 2`, `1 1`], answer: 0, explain: `<code>max</code> הוא 8, ו-<code>index</code> מחזיר את המיקום <b>הראשון</b> שלו, 1. <code>count</code> סופר שני מופעים.`},
{q: `מה יקרה?`, code: `lst = []
print(max(lst))`, options: [`0`, `None`, `ValueError`, `[]`], answer: 2, explain: `<code>max</code> של רשימה ריקה הוא שגיאה. לכן בודקים <code>len(lst) == 0</code> לפני, ומחזירים את הערך שהשאלה הגדירה.`},
{q: `השאלה: "החזירו את המספר הגדול ברשימה". מה הבעיה בקוד?`, code: `def f(lst):
    b = 0
    for i in range(1, len(lst)):
        if lst[i] > lst[b]:
            b = i
    return b`, options: [`אין בעיה`, `מחזיר אינדקס במקום ערך`, `לא מטפל בשוויון`, `לולאה אינסופית`], answer: 1, explain: `b הוא המיקום. התשובה צריכה להיות <code>lst[b]</code>. (וגם רשימה ריקה לא מטופלת.)`}]},

{id: `3.4`, week: 3, title: `רשימה חדשה מול שינוי במקום`,
one: `משתנה של רשימה הוא <b>חץ</b> לרשימה, לא הרשימה עצמה. לכן שני שמות יכולים להצביע לאותה רשימה, ופונקציה שמשנה את הרשימה שקיבלה משנה גם את זו של מי שקרא לה. צריך תמיד לדעת: אני בונה רשימה חדשה, או משנה את הקיימת?`,
definition: `
<pre class='code'>a = [1, 2, 3]
b = a            # NOT a copy: two names, one list
b.append(4)      # a is now [1, 2, 3, 4] too
c = a[:]         # a real copy (also list(a))
c.append(5)      # a does not change

def add_zero(lst):
    lst.append(0)        # changes the caller's list

def add_zero_new(lst):
    lst = lst + [0]      # + builds a NEW list; the caller sees nothing
    return lst</pre>
<ul>
<li><b>במספרים ובמחרוזות</b> (יחידה 2.4) זה לא קרה, כי אי אפשר לשנות אותם, רק להחליף. <b>רשימה אפשר לשנות</b>: <code>append</code>, <code>lst[i] = </code>, <code>remove</code>, <code>pop</code>, <code>sort</code>. כל אלה משנים את הרשימה המשותפת.</li>
<li><b>יוצרים רשימה חדשה:</b> <code>[]</code> ו-append, <code>lst[:]</code>, <code>lst + [x]</code>, <code>sorted(lst)</code>, ו-list comprehension <code>[x * 2 for x in lst]</code>.</li>
<li><b><code>lst.sort()</code></b> ממיינת במקום ומחזירה <code>None</code>. <b><code>sorted(lst)</code></b> מחזירה רשימה חדשה ממוינת ולא נוגעת במקור.</li>
<li><b>החלפת שני תאים במקום:</b> <code>lst[i], lst[j] = lst[j], lst[i]</code>.</li>
<li><b>במבחן כתוב במפורש</b> "החזירו רשימה חדשה ואל תשנו את המקור" (2026 X) או "שנו במקום, בלי רשימות עזר" (2024 Y). זו דרישה שמורידה נקודות אם לא מקיימים אותה, גם כשהתוצאה נכונה.</li>
</ul>`,
visual: `
<svg viewBox='0 0 640 200' class='viz' role='img' aria-label='שני שמות לאותה רשימה מול העתק'><g direction='ltr'>
<defs><marker id='arw34' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='var(--emd)'/></marker></defs>
<text x='160' y='22' font-size='13' text-anchor='middle' class='muted'>b = a</text>
<text x='480' y='22' font-size='13' text-anchor='middle' class='muted'>c = a[:]</text>
<line x1='320' y1='10' x2='320' y2='190' stroke='var(--line)' stroke-width='1.5'/>
<g class='mono' font-size='18'><text x='30' y='68'>a</text><text x='30' y='148'>b</text></g>
<rect x='150' y='80' width='150' height='46' rx='8' class='b2'/>
<text x='225' y='110' font-size='17' text-anchor='middle' class='mono'>[1, 2, 3, 4]</text>
<g fill='none' stroke='var(--emd)' stroke-width='2'><path d='M48,62 C100,62 120,80 150,96' marker-end='url(#arw34)'/><path d='M48,144 C100,144 120,124 150,110' marker-end='url(#arw34)'/></g>
<text x='160' y='180' font-size='13' text-anchor='middle' class='mono'>b.append(4) → a sees it</text>
<g class='mono' font-size='18'><text x='345' y='68'>a</text><text x='345' y='148'>c</text></g>
<rect x='440' y='40' width='130' height='42' rx='8' class='b2'/><text x='505' y='67' font-size='16' text-anchor='middle' class='mono'>[1, 2, 3]</text>
<rect x='440' y='120' width='170' height='42' rx='8' class='b2' stroke='var(--em)' stroke-width='2'/><text x='525' y='147' font-size='16' text-anchor='middle' class='mono'>[1, 2, 3, 5]</text>
<g fill='none' stroke='var(--emd)' stroke-width='2'><path d='M363,62 L440,62' marker-end='url(#arw34)'/><path d='M363,144 L440,142' marker-end='url(#arw34)'/></g>
<text x='480' y='190' font-size='13' text-anchor='middle' class='mono'>c.append(5) → a unchanged</text>
</g></svg>
<p><code>b = a</code> מעתיק רק את החץ, ולכן יש רשימה אחת עם שני שמות. <code>a[:]</code> בונה קופסה חדשה עם אותם ערכים, ומשם כל אחת חיה לבד.</p>`,
steps: [
`<b>קרא מה השאלה דורשת:</b> "מחזירה רשימה חדשה" / "אסור לשנות" → בונים מ-<code>[]</code>. "משנה את הרשימה" / "בלי רשימות עזר" → עובדים עם <code>lst[i] = </code> והחלפות, ולרוב לא מחזירים כלום.`,
`<b>רשימה חדשה:</b> <code>result = []</code>, לולאה, <code>append</code> של מה שצריך להיכנס, <code>return result</code>. זו הדרך הבטוחה גם כשצריך "למחוק" איברים.`,
`<b>שינוי במקום:</b> לולאה על <b>אינדקסים</b>, ושינוי עם השמה לתא או החלפה. לא מוחקים מרשימה תוך כדי <code>for</code> עליה.`,
`<b>בבדיקה:</b> הדפס גם את מה שהפונקציה החזירה וגם את הרשימה המקורית אחרי הקריאה. כך רואים אם היא השתנתה כשלא הייתה אמורה.`,
`<b>מוזגים שתי רשימות ממוינות?</b> שני אינדקסים, <code>i</code> ו-<code>j</code>, ו-<code>while</code> שמתקדם בכל פעם ברשימה שהאיבר שלה קטן יותר.`],
example: `
<p class='ex-q'>שתי פונקציות שמכפילות כל איבר: אחת מחזירה רשימה חדשה, ואחת משנה במקום.</p>
<pre class='code'>def doubled(lst):              # new list, lst untouched
    result = []
    for x in lst:
        result.append(x * 2)
    return result              # or: return [x * 2 for x in lst]

def double_in_place(lst):      # changes lst, returns nothing
    for i in range(len(lst)):
        lst[i] = lst[i] * 2

a = [1, 2, 3]
b = doubled(a)
print(a, b)        # [1, 2, 3] [2, 4, 6]
double_in_place(a)
print(a)           # [2, 4, 6]</pre>
<p>ב-<code>doubled</code> אפשר <code>for x in lst</code>, כי רק קוראים. ב-<code>double_in_place</code> חייבים אינדקס, כי משנים תאים (הטעות הראשונה של 3.1).</p>`,
mistake: `
<p><b>למחוק מרשימה תוך כדי מעבר עליה:</b></p>
<pre class='code'>lst = [2, 2, 3]
for x in lst:
    if x == 2:
        lst.remove(x)
print(lst)        # [2, 3]  ← one 2 survived</pre>
<p>אחרי שהראשון נמחק, כל האיברים זזים שמאלה, והלולאה (שכבר באינדקס 1) מדלגת על ה-2 השני. הפתרון: לבנות רשימה חדשה של מה ש<b>נשאר</b>.</p>
<p><b><code>lst = lst.sort()</code></b> הופך את lst ל-None. <b><code>b = a</code></b> כשהתכוונת להעתק, ואז "פתאום" גם a משתנה.</p>`,
patterns: `
<ul>
<li><b>2026 X שאלה 3 (35 נק'):</b> הוספה לרשימה ממוינת של תחומים, עם מיזוג, ובדרישה מפורשת לרשימה חדשה. התרגיל של מיזוג רשימות ממוינות כאן הוא הבסיס שלה.</li>
<li><b>2024 Y שאלה 2:</b> סיבוב מטריצה <b>במקום</b>, בלי רשימות עזר. ההחלפה <code>a, b = b, a</code> והיפוך במקום של היחידה הזו הם אבני הבניין.</li>
<li><b>2025 X שאלה 3:</b> "אסור לשנות את הרשימות". מי שממיין או מוחק כדי להקל על עצמו מאבד נקודות.</li>
<li><b>במבחנים הקצרים</b> אוהבים לשאול "מה יודפס" על aliasing ו-<code>sort</code> שמחזיר None.</li>
</ul>`,
exercises: [
{id: `3.4.1`, level: 1, fn: true, title: `בלי x`, statement: `<code>without(lst, x)</code> מחזירה רשימה <b>חדשה</b> עם כל האיברים חוץ מ-x, לפי הסדר. הרשימה המקורית לא משתנה. (הבדיקה מחזירה זוג: התוצאה שלך, והרשימה המקורית אחרי הקריאה.)`,
io: `a = [1, 2, 1, 3]
without(a, 1)   →  [2, 3]      and a is still [1, 2, 1, 3]`, starter: `def without(lst, x):
    pass
`,
tests: [{pre: `a = [1, 2, 1, 3]`, c: `(without(a, 1), a)`, out: `([2, 3], [1, 2, 1, 3])`}, {pre: `a = [5, 5]`, c: `(without(a, 5), a)`, out: `([], [5, 5])`}, {pre: `a = [4, 6]`, c: `(without(a, 9), a)`, out: `([4, 6], [4, 6])`}],
hints: [`<code>result = []</code>, ו-append לכל איבר ש-<code>!= x</code>.`, `אל תשתמש ב-<code>remove</code> על lst: הוא משנה את המקור.`],
solution: `def without(lst, x):
    result = []
    for y in lst:
        if y != x:
            result.append(y)
    return result
`},
{id: `3.4.2`, level: 1, fn: true, title: `היפוך במקום`, statement: `<code>reverse_in_place(lst)</code> הופכת את סדר האיברים <b>בתוך הרשימה עצמה</b> ולא מחזירה כלום. בלי slicing, בלי <code>reverse</code> ובלי רשימה חדשה: החלפות בין תאים.`,
io: `a = [1, 2, 3, 4]
reverse_in_place(a)   →  None       and a is now [4, 3, 2, 1]`, starter: `def reverse_in_place(lst):
    pass
`,
tests: [{pre: `a = [1, 2, 3, 4]`, c: `(reverse_in_place(a), a)`, out: `(None, [4, 3, 2, 1])`}, {pre: `a = [7, 8, 9]`, c: `(reverse_in_place(a), a)`, out: `(None, [9, 8, 7])`}, {pre: `a = []`, c: `(reverse_in_place(a), a)`, out: `(None, [])`}, {pre: `a = [5]`, c: `(reverse_in_place(a), a)`, out: `(None, [5])`}],
hints: [`זה "רשימת מראה" (3.1.5), רק שבמקום להשוות מחליפים: <code>lst[i], lst[n - 1 - i] = lst[n - 1 - i], lst[i]</code>.`, `עד האמצע בלבד. מה יקרה אם תמשיך עד הסוף?`],
solution: `def reverse_in_place(lst):
    n = len(lst)
    for i in range(n // 2):
        lst[i], lst[n - 1 - i] = lst[n - 1 - i], lst[i]
`},
{id: `3.4.3`, level: 2, fn: true, title: `סיבוב ימינה במקום`, statement: `<code>rotate_right(lst)</code> מזיזה כל איבר מקום אחד ימינה, והאחרון עובר להתחלה. השינוי <b>במקום</b>, בלי רשימה חדשה, בלי slicing ובלי <code>insert</code> או <code>pop</code>.`,
io: `a = [1, 2, 3, 4]
rotate_right(a)   →  a is now [4, 1, 2, 3]`, starter: `def rotate_right(lst):
    pass
`,
tests: [{pre: `a = [1, 2, 3, 4]`, c: `(rotate_right(a), a)`, out: `(None, [4, 1, 2, 3])`}, {pre: `a = [9]`, c: `(rotate_right(a), a)`, out: `(None, [9])`}, {pre: `a = []`, c: `(rotate_right(a), a)`, out: `(None, [])`}, {pre: `a = [5, 6]`, c: `(rotate_right(a), a)`, out: `(None, [6, 5])`}],
hints: [`שמור קודם את האחרון במשתנה, כי הוא יידרס.`, `ההזזה חייבת לרוץ <b>מהסוף להתחלה</b>: <code>lst[i] = lst[i - 1]</code> עבור i מ-<code>len - 1</code> עד 1. אם תרוץ מההתחלה, כל הרשימה תתמלא באיבר הראשון.`, `ורשימה ריקה? אין "אחרון" לשמור.`],
solution: `def rotate_right(lst):
    if len(lst) == 0:
        return
    last = lst[-1]
    for i in range(len(lst) - 1, 0, -1):
        lst[i] = lst[i - 1]
    lst[0] = last
`},
{id: `3.4.4`, level: 2, fn: true, title: `מיזוג רשימות ממוינות`, statement: `<code>merge(a, b)</code> מקבלת שתי רשימות ממוינות מהקטן לגדול, ומחזירה רשימה <b>חדשה</b> ממוינת עם כל האיברים של שתיהן. בלי <code>sort</code> ובלי <code>sorted</code>: שני אינדקסים.`,
io: `merge([1, 4, 9], [2, 4, 5, 12])  →  [1, 2, 4, 4, 5, 9, 12]`, starter: `def merge(a, b):
    pass
`,
tests: [{c: `merge([1, 4, 9], [2, 4, 5, 12])`, out: `[1, 2, 4, 4, 5, 9, 12]`}, {c: `merge([], [3, 5])`, out: `[3, 5]`}, {c: `merge([1, 2], [])`, out: `[1, 2]`}, {c: `merge([5, 6], [1, 2])`, out: `[1, 2, 5, 6]`}, {c: `merge([], [])`, out: `[]`}],
hints: [`<code>i = j = 0</code>. כל עוד יש איברים בשתיהן (<code>while i &lt; len(a) and j &lt; len(b)</code>): מוסיפים את הקטן מבין <code>a[i]</code> ו-<code>b[j]</code>, ומקדמים רק את האינדקס שלו.`, `כשהלולאה נגמרת, באחת הרשימות נשארה "זנב". מוסיפים אותו כולו: <code>result += a[i:]</code> ו-<code>result += b[j:]</code> (אחד מהם ריק).`],
solution: `def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result += a[i:]
    result += b[j:]
    return result
`},
{id: `3.4.5`, level: 3, exam: true, fn: true, title: `דחיסת רצפים (שני סעיפים)`, statement: `<b>סעיף א':</b> <code>compress(lst)</code> מחזירה רשימה <b>חדשה</b> של זוגות <code>[ערך, כמה פעמים ברצף]</code>, אחד לכל רצף של איברים צמודים שווים, לפי הסדר. אסור לשנות את lst.<br><b>סעיף ב':</b> <code>longest_run_value(lst)</code> מחזירה את הערך של הרצף הארוך ביותר. בשוויון, הרצף שמופיע ראשון. לרשימה ריקה <code>-1</code>. <b>חייב לקרוא לסעיף א'</b>.`,
io: `compress([5, 5, 2, 2, 2, 5])        →  [[5, 2], [2, 3], [5, 1]]
longest_run_value([5, 5, 2, 2, 2, 5])  →  2
longest_run_value([1, 1, 3, 3])        →  1`, starter: `def compress(lst):
    pass


def longest_run_value(lst):
    pass
`,
tests: [{c: `compress([5, 5, 2, 2, 2, 5])`, out: `[[5, 2], [2, 3], [5, 1]]`}, {c: `compress([])`, out: `[]`}, {c: `compress([7])`, out: `[[7, 1]]`}, {pre: `a = [3, 3, 4]`, c: `(compress(a), a)`, out: `([[3, 2], [4, 1]], [3, 3, 4])`}, {c: `longest_run_value([5, 5, 2, 2, 2, 5])`, out: `2`}, {c: `longest_run_value([1, 1, 3, 3])`, out: `1`}, {c: `longest_run_value([])`, out: `-1`}, {c: `longest_run_value([4, 9, 9])`, out: `9`}],
hints: [`סעיף א': אם הרשימה לא ריקה, מתחילים עם <code>result = [[lst[0], 1]]</code>. לכל i מ-1: אם <code>lst[i]</code> שווה לערך של הזוג האחרון (<code>result[-1][0]</code>), מגדילים את המונה שלו (<code>result[-1][1] += 1</code>). אחרת מוסיפים זוג חדש <code>[lst[i], 1]</code>.`, `סעיף ב': <code>pairs = compress(lst)</code>, ואז מקסימום לפי מדד (3.3) על <code>pairs[k][1]</code>, עם <code>&gt;</code> כדי שהראשון ינצח.`, `לרשימה ריקה <code>compress</code> מחזירה <code>[]</code>. טפל בזה בסעיף ב' לפני שאתה ניגש ל-<code>pairs[0]</code>.`],
solution: `def compress(lst):
    result = []
    for x in lst:
        if len(result) > 0 and result[-1][0] == x:
            result[-1][1] += 1
        else:
            result.append([x, 1])
    return result


def longest_run_value(lst):
    pairs = compress(lst)
    if len(pairs) == 0:
        return -1
    best = 0
    for k in range(1, len(pairs)):
        if pairs[k][1] > pairs[best][1]:
            best = k
    return pairs[best][0]
`}],
quiz: [
{q: `מה יודפס?`, code: `a = [1, 2]
b = a
b.append(3)
print(a)`, options: [`[1, 2]`, `[1, 2, 3]`, `[3]`, `שגיאה`], answer: 1, explain: `<code>b = a</code> לא מעתיק. יש רשימה אחת עם שני שמות, ולכן גם a רואה את ה-3.`},
{q: `מה יודפס?`, code: `def f(lst):
    lst.append(0)

def g(lst):
    lst = lst + [9]

x = [1]
f(x)
g(x)
print(x)`, options: [`[1]`, `[1, 0]`, `[1, 0, 9]`, `[1, 9]`], answer: 1, explain: `<code>append</code> משנה את הרשימה המשותפת. <code>lst + [9]</code> בונה רשימה חדשה, ו-<code>lst =</code> מחליף רק את החץ המקומי של g.`},
{q: `מה יודפס?`, code: `lst = [3, 1, 2]
lst = lst.sort()
print(lst)`, options: [`[1, 2, 3]`, `[3, 1, 2]`, `None`, `שגיאה`], answer: 2, explain: `<code>sort</code> ממיינת במקום ומחזירה None, וההשמה שמה את ה-None ב-lst. נכון: <code>lst.sort()</code> לבד, או <code>lst = sorted(lst)</code>.`},
{q: `מה יודפס?`, code: `lst = [2, 2, 3]
for x in lst:
    if x == 2:
        lst.remove(x)
print(lst)`, options: [`[3]`, `[2, 3]`, `[2, 2, 3]`, `שגיאה`], answer: 1, explain: `אחרי המחיקה הראשונה האיברים זזים, והלולאה מדלגת על ה-2 השני. לא מוחקים תוך כדי מעבר: בונים רשימה חדשה.`},
{q: `מה יודפס?`, code: `a = [4, 5]
c = a[:]
c[0] = 0
print(a, c)`, options: [`[0, 5] [0, 5]`, `[4, 5] [0, 5]`, `[4, 5] [4, 5]`, `[0, 5] [4, 5]`], answer: 1, explain: `<code>a[:]</code> הוא העתק אמיתי, ולכן שינוי ב-c לא נוגע ב-a.`}]}
);
DATA.glossary.push(
[`רשימה`, `list []`, `שורה של תאים ממוספרים מ-0. <code>lst[i]</code> קורא תא, <code>lst[i] = x</code> משנה אותו.`, `3.1`],
[`אינדקס`, `index`, `המיקום של תא. מ-0 עד <code>len - 1</code>. אינדקס שלילי סופר מהסוף: <code>lst[-1]</code> הוא האחרון.`, `3.1`],
[`IndexError`, `IndexError out of range`, `גישה לתא שלא קיים, למשל <code>lst[len(lst)]</code>.`, `3.1`],
[`append`, `append`, `<code>lst.append(x)</code> מוסיף את x בסוף הרשימה. משנה אותה במקום.`, `3.1`],
[`רשימה כמונה`, `counts histogram [0] * 10`, `<code>counts = [0] * 10</code>, ו-<code>counts[d] += 1</code>: הערך הוא האינדקס של המונה.`, `3.1`],
[`in`, `in membership`, `<code>x in lst</code> → True/False: האם x נמצא ברשימה.`, `3.1`],
[`זוגות צמודים`, `adjacent pairs`, `<code>lst[i]</code> ו-<code>lst[i + 1]</code>, עם <code>range(len(lst) - 1)</code>.`, `3.2`],
[`שכנים`, `neighbors`, `<code>i - 1</code> ו-<code>i + 1</code>. מדלגים על הקצוות: <code>range(1, len(lst) - 1)</code>.`, `3.2`],
[`חלון`, `window clip max min`, `התאים מ-<code>i - k</code> עד <code>i + k</code>, נחתכים עם <code>max(0, ...)</code> ו-<code>min(len - 1, ...)</code>.`, `3.2`],
[`slicing`, `slice lst[a:b]`, `<code>lst[a:b]</code> = רשימה חדשה של התאים a עד b-1. לא נותן שגיאה מחוץ לגבולות.`, `3.2`],
[`רצף`, `run streak`, `תאים צמודים ברציפות שמקיימים תנאי. <code>cur</code> לרצף הנוכחי ו-<code>best</code> לשיא.`, `3.2`],
[`מקסימום לפי מדד`, `argmax measure`, `שומרים את המדד הטוב ואת האינדקס שהשיג אותו. המדד מחושב בפונקציית עזר.`, `3.3`],
[`שוויון`, `tie first last`, `<code>&gt;</code> שומר את הראשון, <code>&gt;=</code> את האחרון. "כולם" → שני מעברים.`, `3.3`],
[`max, min, index, count`, `max min index count`, `מובנות. <code>max([])</code> ו-<code>lst.index(x)</code> כש-x חסר נותנים ValueError.`, `3.3`],
[`aliasing`, `alias b = a reference`, `<code>b = a</code> לא מעתיק: שני שמות לאותה רשימה.`, `3.4`],
[`העתק`, `copy a[:] list(a)`, `<code>a[:]</code> או <code>list(a)</code> בונים רשימה חדשה עם אותם ערכים.`, `3.4`],
[`שינוי במקום`, `in place mutate`, `שינוי של הרשימה עצמה (<code>lst[i] =</code>, append, remove, sort). גם מי שקרא לפונקציה רואה אותו.`, `3.4`],
[`sort מול sorted`, `sort sorted None`, `<code>lst.sort()</code> ממיינת במקום ומחזירה None. <code>sorted(lst)</code> מחזירה רשימה חדשה.`, `3.4`],
[`החלפה`, `swap`, `<code>lst[i], lst[j] = lst[j], lst[i]</code>.`, `3.4`],
[`מיזוג`, `merge two pointers`, `שתי רשימות ממוינות, שני אינדקסים: מוסיפים את הקטן ומקדמים רק אותו, ובסוף את הזנב.`, `3.4`],
[`list comprehension`, `comprehension`, `<code>[x * 2 for x in lst if x &gt; 0]</code> בונה רשימה חדשה בשורה אחת.`, `3.4`]
);
DATA.cheat.push({week: 3, title: `פרק 3 · רשימות`, html: `
<div class='cs-block'><h4>גישה ומעבר</h4>
<pre>lst[0] lst[-1] len(lst)   last i = len-1
for x in lst     values only
for i in range(len(lst))  need position
counts = [0]*10; counts[d] += 1
new = []; new.append(x); return new</pre></div>
<div class='cs-block'><h4>שכנים וחלון</h4>
<pre>i, i+1    range(len(lst) - 1)
i-1, i+1  range(1, len(lst) - 1)
lst[i-1] at i=0 → lst[-1] silently!
s = max(0, i-k); e = min(len-1, i+k)
lst[a:b] = a..b-1, never IndexError</pre></div>
<div class='cs-block'><h4>מקסימום ושוויון</h4>
<pre>if empty: return -1;  best_i = 0
for i in range(1, len): if m(i) &gt; best
&gt; keeps first   &gt;= keeps last
all: max first, then collect ==
max([]) / lst.index(missing) → ValueError</pre></div>
<div class='cs-block'><h4>חדש או במקום</h4>
<pre>b = a  same list!   c = a[:] copy
lst.sort() → None   sorted(lst) new
f(lst): append/lst[i]= changes caller
lst = lst + [x] → new, caller unchanged
swap: a[i], a[j] = a[j], a[i]
no remove inside for → build new list
merge: while i&lt;len(a) and j&lt;len(b)</pre></div>`});
